# Hola-Plate Architecture & Code Structure

> **Status:** Active.

Read this before building any feature. Coding rules are in `ENGINEERING_RULES.md`.

---

## 1. System Overview

Hola-Plate is a multi-tenant SaaS with two products sold to restaurants:

| Product                   | Users                                               | Main surfaces                                                      |
| ------------------------- | --------------------------------------------------- | ------------------------------------------------------------------ |
| **RMS** (restaurant ops)  | owner, manager, receptionist, chef, waiter, cashier | reception, tables, menu management, kitchen display, analytics, QR |
| **AIB** (AI Menu Builder) | owner, manager                                      | AI menu generation, 3D/AR dish assets, QR manager                  |
| **Public**                | guests / customers                                  | public menu `/menu/:slug`, AR viewer, customer ordering            |
| **Platform admin**        | platform admins                                     | restaurants, plans, staff overview                                 |

```
Browser (Vite React SPA) ──HTTPS──► Go API ──► Neon Postgres
        │                              (later: cache, job queue, object storage, AI provider)
        └──WebSocket (later, for kitchen and reception)
```

---

## 2. Repositories

| Repository       | Contents                                                    |
| ---------------- | ----------------------------------------------------------- |
| `Hola-Plate`     | This web app, `packages/shared` (web schemas), product docs |
| `Hola-Plate-API` | Go API, SQL migrations and queries, backend rules           |

The two talk over HTTP only. In development, Vite forwards `/api` to `http://localhost:8080`.

---

## 3. Backend

```
handler → service → repository → sqlc → Postgres
```

chi router, pgx, sqlc, goose migrations, argon2id passwords, short-lived JWT access tokens and a
rotating refresh cookie. Folder layout, rules and endpoints are documented in `Hola-Plate-API`.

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

Zod schemas, types and constants used by the web app. The Go API repeats the field limits in
`internal/platform/validate` and the permission matrix in `internal/access`.

---

## 6. Security Model

- **Auth:** 15-minute JWT access token held in memory; rotating refresh token in an httpOnly cookie.
  Passwords hashed with argon2id.
- **Authorization:** every API route needs a token unless allowlisted. UI guards are for the user
  experience only.
- **Tenancy:** `restaurantId` from the token; cross-tenant access returns 404.
- **Input:** validated on the client (Zod) and again by the API.

## 7. Performance Model

- Route-level code splitting; lazy 3D and charts.
- TanStack Query cache tiers (realtime 0–30 s, default 5 min, stable 60 min).
- Table, order, kitchen, bill and guest order screens refresh every 5 seconds while the tab is
  visible, until WebSockets replace this. An open screen keeps the database awake; no other screen
  queries on a timer.

## 8. Testing Strategy

| Layer                | Tool                             | Location         |
| -------------------- | -------------------------------- | ---------------- |
| Unit/component (web) | Vitest + Testing Library + jsdom | `*.test.ts(x)`   |
| E2E                  | Playwright                       | `e2e/`           |
| API                  | `go test` + disposable Postgres  | `Hola-Plate-API` |

## 9. Current State

- Built: landing page, sign-in portals, restaurant registration, password reset, saved sessions,
  menu management, public menu with custom look, QR codes, owner detail edits and resubmission,
  restaurant suspension, admin approval screen, owner status screen, tables with ordering codes,
  guest ordering, orders, kitchen board, bills and payment records, diner visits and favourites,
  analytics.
- API built: everything above (endpoints are listed in the `Hola-Plate-API` README).
- 3D dish models are generated from a photo (Tripo) and stored in Postgres, not yet object storage.
  The uploaded photo is the dish picture on the public menu.
- Not built: plans, staff invites, separate dish photo uploads, AI menu generation, online payment,
  email delivery.
- `tsconfig` has `strict: false`; the landing components use relative imports.
