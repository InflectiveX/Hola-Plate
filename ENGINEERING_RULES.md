# Engineering Rules (Frontend + Backend + Shared)

Mandatory standards for Hola-Plate: Vite + React 18 + TanStack Query (`apps/web`), NestJS 11 + Prisma + PostgreSQL (`apps/api`), Zod (`packages/shared`). Rules marked **[ESLint]** are enforced by lint once the ESLint config is added; the rest are enforced in review.

If a change violates a rule, flag it and use the compliant approach.

**Before opening a PR, run:** `pnpm lint` · `pnpm typecheck` · `pnpm check:cycles` · `pnpm format:check` · `pnpm test`

---

## Core Rules (read these first)

1. **Max 3 `if / else if` branches.** More than 3 means `switch` or a lookup map (`Record<Key, Value>`).
2. **Never use the array index as a `key`** in `.map()`. Use a stable id.
3. **No direct fetching in components, hooks or pages.** Only `lib/http/apiClient.ts` calls `fetch`; features go through `lib/http/client/<feature>.ts`.
4. **Always TanStack Query on the client** (`useQuery` / `useMutation`), keys from `lib/http/queryKeys.ts`.
5. **Validate everything with Zod**, schemas in `packages/shared/src/validations/`. Types come from `z.infer`.
6. **Guard everything.** Every endpoint is behind the global auth guard; `@Public()` only for allowlisted routes; role/permission checks via `@Roles` / `@Can`.
7. **Tenant isolation.** Every tenant-scoped query filters by `restaurantId` from the token.
8. **No `any`**, **no relative imports** (`@/...` and `@hola/shared` only), **no business logic in components or controllers**.

---

## Part 1: Frontend (`apps/web`)

### 1.1 Routing and data loading

- Routes are declared in `src/app/router.tsx`. Every page is a `React.lazy` import.
- Every route with primary data has a `loader` that calls `queryClient.ensureQueryData(...)` with the same key/fetcher the page's `useQuery` uses. No second request on load.
- Loaders never throw for a slow or failing API on non-critical data: wrap secondary prefetches with `.catch(() => undefined)`. Independent prefetches run with `Promise.allSettled`.
- Every route has a skeleton (`Suspense` fallback) and an `errorElement` that renders `PageErrorState`.
- Route guards (`<RequireAuth>`, `<RequireRole>`) are UX only; the API guard is the real check.
- Never fetch on mount with `useEffect`.

### 1.2 Atomic Design

```
src/components/
  ui/           vendored shadcn primitives
  atoms/        pure UI (no project imports except ui/)
  molecules/    atoms combined, grouped by feature
  organisms/    feature components with state, grouped by feature
  shared/       ErrorBoundary, PageErrorState, ConfirmDialog, Pagination
  providers/    Auth / Query / Theme providers
```

- **Dependency direction only goes down:** atoms → molecules → organisms → pages. Never upward.
- No business logic in atoms or molecules.
- Pages are thin: compose organisms, no inline logic.
- Organism naming: `[Feature]ListContainer.tsx`, `[Feature]ListView.tsx`, `[Feature]ActionsIsland.tsx`, `[Feature]FiltersIsland.tsx`, `[Feature]PaginationIsland.tsx`.
- Barrel `index.ts` per folder. Wrap feature organisms in an Error Boundary.
- Use atoms/ui (`<Button>`, `<Input>`) instead of raw HTML controls.

### 1.3 Where code lives

| What                         | Where                                         |
| ---------------------------- | --------------------------------------------- |
| JSX and prop wiring only     | `src/components/**`, `src/pages/**`           |
| Hooks and feature logic      | `src/lib/hooks/`, `src/lib/<feature>/`        |
| The single `fetch` call      | `src/lib/http/apiClient.ts`                   |
| Client fetchers              | `src/lib/http/client/<feature>.ts`            |
| Socket client                | `src/lib/http/socket.ts`                      |
| Query keys                   | `src/lib/http/queryKeys.ts` only              |
| Zod schemas / API types      | `packages/shared` (`@hola/shared`)            |
| Web-only view types          | `src/types/<feature>.ts`                      |
| Constants                    | `src/lib/constants/<feature>.ts`              |
| Env access                   | `src/lib/config/env.ts`                       |

- Components contain no complex calculations or `useEffect` logic; extract a hook.
- No magic strings/numbers; `as const` objects. Route paths in `lib/constants/routes.ts`; never build URLs inline.
- Never read `import.meta.env` outside `lib/config/env.ts`.

### 1.4 Imports and files

- **Absolute imports only** (`@/...`, `@hola/shared`). No `./` or `../`. **[ESLint]**
- Import order auto-sorted by `simple-import-sort`. **[ESLint]**
- Import specific icons (`import { QrCode } from 'lucide-react'`).
- **Max 500 lines per file** (excluding blanks/comments); `components/ui/*` and tests exempt. **[ESLint]**
- Only a component's own `...Props` interface may live in a `.tsx` file. **[ESLint]**
- No `any`; `react-hooks/exhaustive-deps` is an error; no unused vars; `jsx-a11y/recommended` on. **[ESLint]**

### 1.5 HTTP layer

- `apiClient` adds the auth header, handles one refresh-and-retry on 401, and **throws an `ApiError` on non-OK** — never returns `null` silently.
- Every client fetcher parses the response with the shared Zod schema before returning.
- Route and search params are parsed with a Zod schema before use.
- Socket events are subscribed through hooks (`useKitchenOrdersSocket`) that write into the TanStack Query cache; components never touch the socket.

### 1.6 TanStack Query

- Keys come only from `queryKeys.ts` (`menuItemKeys.list(filters)`).
- `staleTime` set on every query from `lib/constants/query.ts`: realtime (orders, tables) 0–30 s, default 5 min, stable (categories, plans) 60 min.
- Every `useMutation` has `onSuccess` (`invalidateQueries` with the relevant key) and `onError` (human-readable toast).
- Mutations live in `use[Feature]Mutations.ts`, not inline.
- Optimistic updates for toggles, status changes and deletes (e.g. order status on the kitchen display).
- Server-side pagination for datasets over 50 items.

### 1.7 Forms

- React Hook Form + `zodResolver(schema)` for every form; same schema validated on the server.
- **Name/Title max 50**, **Description max 150** (Zod `max` + input `maxLength`). Any exception must be agreed and noted in the PR.
- Every input has a `<label>` linked by `htmlFor`/`id`; placeholder is not a label.
- Error messages use `role="alert"`.

### 1.8 Performance

- Lazy-load 3D/AR viewers (`model-viewer`, `three`), charts, modals and exports.
- `useMemo` for heavy transforms; `useCallback` for handlers passed to memoized children.
- Never create objects/arrays inline in render; hoist or memoize.
- Virtualize lists over 100 rows (`@tanstack/react-virtual`).
- Images: explicit width/height, `loading="lazy"` below the fold, served from object storage/CDN.

### 1.9 Coding standards

- Ternary for a single if/else; max 3 branches, else `switch`/map.
- Props: declare every prop in `[ComponentName]Props`; no `{...props}` onto native elements; defaults in destructuring; `className` prop on atoms only.
- Async: no floating promises; `useEffect` callbacks are never `async`.
- No empty `catch`; re-throw or show feedback, or comment why.
- Accessibility: no `div`/`span` as buttons; icon-only buttons have `aria-label`; icons inside buttons `aria-hidden="true"`; visible focus styles; colour never the only signal (order/table status uses text + colour).

### 1.10 Naming

| Thing             | Convention                             | Example                  |
| ----------------- | -------------------------------------- | ------------------------ |
| Components        | PascalCase                             | `KitchenOrderBoard`      |
| Hooks             | `use` prefix                           | `useTableStatus`         |
| Client fetchers   | `get` / `create` / `update` / `delete` | `updateOrderStatus`      |
| Zod schemas       | `Schema` suffix                        | `createMenuItemSchema`   |
| Query key objects | `Keys` suffix                          | `orderKeys`              |
| Booleans          | `is` / `has` / `can` / `should`        | `hasArModel`             |
| Event handlers    | `handle` prefix                        | `handleSendToKitchen`    |
| Abbreviations     | none beyond `id`, `url`, `api`, `qr`, `ar`, `ai` | not `rest`, `cat`, `qty` |

### 1.11 Formatting (Prettier)

2 spaces, no semicolons, single quotes (`jsxSingleQuote` too), print width 100, no trailing commas, `arrowParens: avoid`, LF line endings (`.prettierrc`). CI runs `format:check`.

---

## Part 2: Backend (`apps/api`)

### 2.1 Layers

- **Controller** (`*.controller.ts`): decorators for route, guard metadata and validation; calls exactly one service method; returns a DTO. No business logic, no Prisma.
- **Service** (`*.service.ts`): one use case per method; business rules; `runInTransaction` for multi-step writes; emits domain events; returns DTOs via the mapper. No HTTP concerns (no `HttpException`, no status codes, no `Request`).
- **Repository** (`*.repository.ts`): the **only** class that injects `PrismaService`. Intent-named methods (`findPublishedItemsByRestaurant`). Takes `restaurantId` as the first argument for tenant data. Never leaks `Prisma.*` types outside.
- **Mapper** (`*.mapper.ts`): Prisma record → DTO. Never return raw records.
- **Gateway** (`*.gateway.ts`): socket edge only; authenticates the handshake, joins rooms, emits. No business logic.
- Modules export only services. Another module never injects a foreign repository.
- **Enforced by:** `no-restricted-imports` rules (`@prisma/client` and `PrismaService` only in `*.repository.ts` and `database/`). **[ESLint]**

### 2.2 Validation

- `ZodValidationPipe` with the shared schema on every `@Body()`, `@Query()` and `@Param()`.
- Same limits as the client (Name/Title 50, Description 150).
- Socket payloads are parsed with Zod in the gateway.
- `env.ts` parses `process.env` with Zod at boot and fails fast. `process.env` is read nowhere else.

### 2.3 DTO pattern (Zod)

Every entity's schemas follow this hierarchy in `packages/shared/src/validations/<entity>.ts`:

| Schema                     | Contents                                              | Used for                             |
| -------------------------- | ----------------------------------------------------- | ------------------------------------ |
| `lite<Name>Schema`         | Small subset. **Optional**, only when needed.         | Nested refs inside detailed DTOs     |
| `base<Name>Schema`         | All scalar fields **except** `id` and FK ids          | Extended by every other schema       |
| `<name>Schema`             | `base` + `id`                                         | List / filter responses              |
| `flat<Name>Schema`         | `base` + FK ids (no `id`)                             | Create (POST) / update (PUT) bodies  |
| `detailed<Name>Schema`     | `base` + `id` + nested `lite` schemas                 | Get-by-id responses                  |

- `base` never contains `id` or FK ids. `flat` never contains the entity's own `id` (server assigns it).
- `detailed` nests only `lite` schemas — never `detailed` (no deep nesting).
- Partial updates use `flat<Name>Schema.partial()`.
- Types: `export type MenuItemDto = z.infer<typeof menuItemSchema>`.

```ts
export const liteCategorySchema = z.object({ id: z.string().uuid(), name: z.string().max(50) })

export const baseMenuItemSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(150).optional(),
  price: z.number().nonnegative(),
  status: z.enum(MENU_ITEM_STATUSES),
  hasArModel: z.boolean()
})
export const menuItemSchema = baseMenuItemSchema.extend({ id: z.string().uuid() })
export const flatMenuItemSchema = baseMenuItemSchema.extend({ categoryId: z.string().uuid() })
export const detailedMenuItemSchema = menuItemSchema.extend({ category: liteCategorySchema })
```

### 2.4 Errors

- Services throw domain errors from `common/errors` (`NotFoundError`, `ConflictError`, `ForbiddenError`, `ValidationError`, `IntegrationError`).
- `DomainExceptionFilter` maps them: 400, 401, 403, 404, 409, 422, 500. Unknown errors → 500 with a request id; details are logged, never returned.
- Response shape: `{ statusCode, error, message, details?, requestId }`.

### 2.5 Database

- Prisma migrations only (`pnpm --filter api migrate:new <name>`). No ad hoc SQL for schema changes.
- UUID primary keys; `createdAt`/`updatedAt` on every table; `restaurantId` + index on every tenant table.
- Money as integer minor units (`priceCents`) or `Decimal`, never float.
- Soft-delete only where history matters (orders are never hard-deleted).

### 2.6 Background work and realtime

- Slow work (AI generation, image processing, analytics rollups) goes to BullMQ jobs in `src/jobs/`; the endpoint returns 202 + job id.
- Realtime fan-out happens in an event handler, not in the service.

---

## Part 3: Shared

### 3.1 Guards (authentication and authorization)

- `JwtAuthGuard` is registered as a global `APP_GUARD`. Every route is authenticated by default.
- `@Public()` is allowed only on handlers listed in `common/constants/public-routes.ts`. `public-routes.policy.spec.ts` scans controllers and fails if a `@Public()` handler is not listed.
- Role guard: `@Roles(ROLES.MANAGER, ...)`. Permission guard: `@Can(PERMISSIONS.MENU_PUBLISH)` using the registry in `@hola/shared`. Never compare role strings inline.
- Order: authenticate → authorize → validate → service. Fail early with 401 / 403 / 400.
- UI guards hide things; the server guard is the real check.

### 3.2 Security

- Rate limiting (`@nestjs/throttler`), stricter on `auth/*` and `public/*`.
- helmet headers; CORS allowlist from env; no wildcard origins with credentials.
- Uploads: presigned URLs only, with content-type allowlist (`model/gltf-binary`, `model/vnd.usdz+zip`, `image/*`) and max size.
- `pnpm audit` in CI; Snyk scan on new code when available.
- Never commit secrets; never put secrets in `VITE_*`.

### 3.3 Git and workflow

- Branches: `feature/short-description`, `fix/...`, `refactor/...`, `chore/...`.
- Commits: `<type>(<scope>): <description>` (Conventional Commits), one logical change each.
- PRs target `dev` (then `dev` → `main`) with a summary, test plan and screenshots for UI changes.
- Lint, typecheck, format and tests must pass before merge.

---

## Part 4: Config and Tooling

### 4.1 Environment variables

- Only `.env.example` files (placeholders) are committed, one per app.
- Adding a variable = update the app's `env.ts` Zod schema **and** its `.env.example`.
- Per-environment values differ (separate buckets/databases for dev and prod).

### 4.2 Testing

- Web: Vitest, default `node`; component tests start with `// @vitest-environment jsdom`.
- API: Vitest + `@nestjs/testing`; repositories mocked in service tests; API e2e against a disposable Postgres (Docker / Testcontainers).
- Tests never call real external services or use real secrets; adapters are replaced by fakes.

### 4.3 Repository hygiene

- LF line endings. Do not commit `dist/`, `coverage/`, `*.tsbuildinfo`, `.env*` (except `.env.example`), temp scripts (`test-*`, `debug-*`, `scratch-*`).
- Remove `console.log` before committing (use the Nest `Logger` in the API).
- Docs go in `docs/`, not the repo root.

---

## Quick PR Checklist

- [ ] Controller → service → repository respected; Prisma only in repositories
- [ ] Every endpoint guarded; `@Public` only if allowlisted; tenant filter by `restaurantId` from token
- [ ] Zod schemas in `@hola/shared`; DTO hierarchy followed; no hand-written duplicate types
- [ ] Frontend: lazy route + loader prefetch + skeleton + error element
- [ ] No direct `fetch`; query keys from `queryKeys.ts`; `staleTime` set; mutations have `onSuccess` + `onError`
- [ ] Forms: RHF + Zod; limits 50/150; labels linked
- [ ] Atomic direction respected; no logic in atoms/molecules/pages
- [ ] No `any`, no index keys, max 3 branches, files under 500 lines, `@/` imports only
- [ ] Tests added for new services, endpoints, guards and UI
- [ ] `pnpm lint`, `typecheck`, `check:cycles`, `format:check`, `test` pass
- [ ] No secrets, temp files or generated files committed
