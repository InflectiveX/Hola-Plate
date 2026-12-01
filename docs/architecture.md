# Hola-Plate Architecture & Code Structure

> **Status:** Active.

Read this before building any feature. Coding rules are in `ENGINEERING_RULES.md`.

---

## 1. System Overview

Hola-Plate is a multi-tenant SaaS with two products sold to restaurants:

| Product                  | Users                                  | Main surfaces                                                |
| ------------------------ | -------------------------------------- | ------------------------------------------------------------ |
| **RMS** (restaurant ops) | owner, manager, receptionist, chef, waiter, cashier | reception, tables, menu management, kitchen display, analytics, QR |
| **AIB** (AI Menu Builder) | owner, manager                        | AI menu generation, 3D/AR dish assets, QR manager            |
| **Public**               | guests / customers                     | public menu `/menu/:slug`, AR viewer, customer ordering      |
| **Platform admin**       | platform admins                        | restaurants, plans, staff overview                           |

```
Browser (Vite React SPA) ──HTTPS──► NestJS API ──► PostgreSQL (Prisma)
        │                              │ ├──► Redis (cache, BullMQ, socket adapter)
        └──WebSocket (Socket.IO)───────┘ ├──► Object storage (GLB / USDZ / images)
                                          └──► AI provider (menu generation)
```

---

## 2. Repository Layout (pnpm monorepo)

```
hola-plate/
├── CLAUDE.md  ENGINEERING_RULES.md
├── docs/                      # architecture, design patterns
├── apps/
│   ├── web/                   # Vite + React 18 SPA (current src/ moves here)
│   └── api/                   # NestJS 11 API
├── packages/
│   └── shared/                # Zod schemas, DTO types, constants (no runtime deps besides zod)
├── pnpm-workspace.yaml
└── package.json               # root scripts: lint, typecheck, check:cycles, format, test
```

**Dependency direction:** `apps/web → packages/shared ← apps/api`. Apps never import each other. `packages/shared` imports nothing from the apps.

---

## 3. Backend — `apps/api`

### 3.1 Layers

```
┌───────────────────────────────────────────────┐
│ Controller / Gateway   (HTTP / WebSocket edge) │  guards, ZodValidationPipe, return DTO
├───────────────────────────────────────────────┤
│ Service                (business logic)        │  rules, transactions, domain events
├───────────────────────────────────────────────┤
│ Repository             (data access)           │  the only layer that touches Prisma
├───────────────────────────────────────────────┤
│ PrismaService → PostgreSQL                     │
└───────────────────────────────────────────────┘
          Integrations (adapters) are called only by services.
```

### 3.2 Folder structure

```
apps/api/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── src/
│   ├── main.ts                       # bootstrap: Fastify, CORS, helmet, Swagger, versioning
│   ├── app.module.ts
│   ├── config/
│   │   └── env.ts                    # Zod-validated env — the ONLY reader of process.env
│   ├── common/
│   │   ├── guards/                   # jwt-auth.guard, roles.guard, permissions.guard
│   │   ├── decorators/               # @Public, @Roles, @Can, @CurrentUser, @TenantId
│   │   ├── pipes/zod-validation.pipe.ts
│   │   ├── filters/domain-exception.filter.ts   # domain error → HTTP status
│   │   ├── interceptors/             # logging, request-id
│   │   ├── errors/                   # NotFoundError, ConflictError, ForbiddenError, ...
│   │   └── constants/public-routes.ts
│   ├── database/
│   │   ├── prisma.service.ts         # singleton client
│   │   └── transaction.ts            # runInTransaction (CLS-backed unit of work)
│   ├── access/
│   │   └── can.ts                    # permission check over the shared registry
│   ├── events/
│   │   ├── types.ts                  # DomainEvent union
│   │   └── handlers/                 # analytics, notifications, realtime fan-out
│   ├── integrations/
│   │   ├── types.ts                  # StorageAdapter, AiMenuAdapter, PaymentAdapter, NotifierAdapter
│   │   ├── registry.ts               # getStorageAdapter(env.STORAGE_ADAPTER) ...
│   │   ├── storage/{r2,s3,local}/    # client.ts, mapper.ts, types.ts
│   │   ├── ai/{anthropic,disabled}/
│   │   └── payments/{<vendor>,disabled}/
│   ├── jobs/                         # BullMQ processors (AI generation, rollups)
│   └── modules/
│       ├── auth/
│       ├── restaurants/   branches/   staff/
│       ├── menu/          (categories + menu items, incl. AI drafts)
│       ├── assets/        (presigned uploads for GLB/USDZ/images)
│       ├── tables/        qr/
│       ├── orders/        (+ orders.gateway.ts for kitchen/reception realtime)
│       ├── public/        (public menu, QR scan — @Public, rate limited, cached)
│       ├── analytics/     billing/
│       └── <feature>/
│           ├── <feature>.module.ts
│           ├── <feature>.controller.ts
│           ├── <feature>.service.ts
│           ├── <feature>.repository.ts
│           ├── <feature>.mapper.ts       # Prisma record → DTO
│           ├── <feature>.gateway.ts      # only if realtime
│           └── <feature>.service.spec.ts
└── test/                                  # Supertest API e2e (*.e2e-spec.ts)
```

### 3.3 Request chain

```
JwtAuthGuard (global) → RolesGuard / PermissionsGuard → ZodValidationPipe → Controller → Service
```

Fail early: 401 unauthenticated, 403 unauthorized, 400 invalid input.

### 3.4 Multi-tenancy

- One database. Every tenant-owned table has `restaurantId` (and `branchId` where relevant), indexed.
- `@TenantId()` reads the restaurant from the JWT. Repositories take `restaurantId` as a required first argument.
- A record from another tenant is reported as **404**, never 403, so ids do not leak.
- Platform admins use separate `admin/*` controllers; they never reuse tenant endpoints with a spoofed id.

### 3.5 Realtime

- Gateways authenticate the socket handshake with the same JWT.
- Rooms: `restaurant:{id}:kitchen`, `restaurant:{id}:reception`, `table:{id}`.
- Event names and payload schemas live in `packages/shared/src/constants/socket-events.ts` and `validations/`.
- Services emit domain events; the realtime handler fans them out. Services never import a gateway.

---

## 4. Frontend — `apps/web`

### 4.1 Layers

```
page (route) → organism → hook (useQuery/useMutation) → client fetcher → apiClient → API
```

### 4.2 Folder structure

```
apps/web/src/
├── main.tsx
├── app/
│   ├── router.tsx               # route tree; React.lazy pages; loaders call ensureQueryData
│   ├── providers.tsx            # QueryClient, Auth, Theme, Toaster
│   └── guards/                  # <RequireAuth>, <RequireRole> route elements (UX only)
├── layouts/                     # AIBLayout, RMSLayout, CustomerLayout, AdminLayout
├── pages/
│   └── <portal>/<Name>Page.tsx  # thin: compose organisms, no logic
├── components/
│   ├── ui/                      # vendored shadcn primitives (do not edit casually)
│   ├── atoms/                   # pure UI: Button, Badge, Kicker, PillButton
│   ├── molecules/<feature>/     # atoms combined: MenuItemCard, OrderTicket
│   ├── organisms/<feature>/     # feature components with state
│   │                            #   <Feature>ListContainer / ListView / ActionsIsland / FiltersIsland
│   ├── shared/                  # ErrorBoundary, PageErrorState, ConfirmDialog, Pagination
│   └── providers/
├── lib/
│   ├── config/env.ts            # Zod over import.meta.env — the ONLY reader of it
│   ├── http/
│   │   ├── apiClient.ts         # the ONLY file that calls fetch; auth header, refresh, throws on non-OK
│   │   ├── client/<feature>.ts  # getMenuItems, createOrder ... parse with shared Zod schemas
│   │   ├── queryKeys.ts         # every query key
│   │   └── socket.ts            # the ONLY socket.io-client instance
│   ├── hooks/                   # reusable hooks
│   ├── <feature>/               # use<Feature>Mutations.ts, feature logic
│   ├── access/can.ts            # UI permission checks over the shared registry
│   ├── constants/               # routes.ts, timing.ts, query.ts (staleTime tiers)
│   └── utils/
├── types/                       # web-only view-model types
└── styles/
apps/web/e2e/                    # Playwright specs + page objects
```

### 4.3 Data loading (replaces Next.js SSR)

- Each route declares a `loader` that calls `queryClient.ensureQueryData(...)` for its primary data, so loading starts before the page renders and no second request fires.
- Each route has a `Suspense` skeleton and an `errorElement` / ErrorBoundary.
- Pages and heavy organisms are `React.lazy` imports.

### 4.4 3D / AR assets

- GLB/USDZ files live in object storage, referenced by `MenuItemAsset` URLs from the API, not bundled in `public/`.
- `@google/model-viewer` and `three` are loaded only inside lazy AR/3D organisms.
- USDZ responses must be served as `model/vnd.usdz+zip` (iOS Quick Look AR).

---

## 5. Shared — `packages/shared`

```
packages/shared/src/
├── validations/<feature>.ts   # Zod schemas (request, response, params, socket payloads)
├── types/<feature>.ts         # z.infer exports only
├── constants/
│   ├── roles.ts               # ROLES as const
│   ├── permissions.ts         # permission registry: role → permission keys
│   ├── order-status.ts  table-status.ts  plans.ts
│   └── socket-events.ts
└── index.ts
```

Rule: if both apps need a shape, it is defined here once.

---

## 6. Security Model

- **Auth:** short-lived JWT access token + rotating refresh token in an httpOnly, secure, SameSite cookie. Passwords hashed with Argon2.
- **Authorization:** global guard + `@Roles` / `@Can` with shared permission keys. UI guards are UX only.
- **Tenancy:** `restaurantId` from the token; cross-tenant access returns 404 and is tested.
- **Input:** Zod on client and server; uploads via presigned URLs with content-type and size limits.
- **Secrets:** server env only; `VITE_*` is public.
- **Edge:** helmet headers, strict CORS allowlist, rate limiting (stricter on `public/*` and `auth/*`).

## 7. Performance Model

- Route-level code splitting; lazy 3D/charts; bundle budget per feature.
- TanStack Query cache tiers (realtime 0–30 s, default 5 min, stable 60 min).
- Redis cache for public menus, invalidated by `menu.published` events.
- Indexed tenant columns; paginated lists; BullMQ for slow work (AI generation, rollups).

## 8. Testing Strategy

| Layer          | Tool                              | Location                           |
| -------------- | --------------------------------- | ---------------------------------- |
| Unit (api)     | Vitest + Nest testing module      | `*.spec.ts` next to the file       |
| API e2e        | Vitest + Supertest + test DB      | `apps/api/test/*.e2e-spec.ts`      |
| Unit/component (web) | Vitest + Testing Library + jsdom | `*.test.ts(x)` next to the file |
| E2E            | Playwright                        | `apps/web/e2e/`                    |
| Performance    | Lighthouse CI, k6                 | `performance/`                     |
| Security       | `pnpm audit`, Snyk (optional)     | CI                                 |

## 9. Current State & Migration

The frontend was generated from Figma Make and predates these rules. The portals, auth screens and mock
data were removed on branch `refactor/rebuild-foundation`; they are rebuilt from
[user-stories.md](user-stories.md) and [roles-and-permissions.md](roles-and-permissions.md). Still there:

- Single-package Vite app in `src/`; no `apps/` or `packages/` yet; no backend.
- Only the landing page (`src/app/pages/LandingPage.tsx`, `src/app/components/landing/`) and the shadcn
  kit (`src/app/components/ui/`) remain. Landing links all point back to `/` until their pages exist.
- `tsconfig` has `strict: false`; the landing components use relative imports.
- No lint, typecheck, format or test scripts; formatting differs from `.prettierrc`.
- 3D models are bundled in `public/`.

**Migration order:** (1) monorepo + tooling + one isolated format commit, (2) NestJS foundation (auth, tenancy, guards), (3) feature by feature: move the page into the new structure, replace mock data with fetchers + TanStack Query, split oversized files.