# Engineering Rules (Web + Shared)

Mandatory standards for Hola-Plate: Vite + React 18 + TanStack Query (this repository), Zod (`packages/shared`). The Go API is the separate `Hola-Plate-API` repository with its own rules. Rules marked **[ESLint]** are enforced by lint once the ESLint config is added; the rest are enforced in review.

If a change violates a rule, flag it and use the compliant approach.

**Before opening a PR, run:** `pnpm lint` · `pnpm typecheck` · `pnpm check:cycles` · `pnpm format:check` · `pnpm test`

---

## Core Rules (read these first)

1. **Max 3 `if / else if` branches.** More than 3 means `switch` or a lookup map (`Record<Key, Value>`).
2. **Never use the array index as a `key`** in `.map()`. Use a stable id.
3. **No direct fetching in components, hooks or pages.** Only `lib/http/apiClient.ts` calls `fetch`; features go through `lib/http/client/<feature>.ts`.
4. **Always TanStack Query on the client** (`useQuery` / `useMutation`), keys from `lib/http/queryKeys.ts`.
5. **Validate everything with Zod**, schemas in `packages/shared/src/validations/`. Types come from `z.infer`.
6. **UI guards are for the user experience.** The API makes the real permission check.
7. **Never send `restaurantId` to choose a tenant.** The API reads it from the token.
8. **No `any`**, **no relative imports** (`@/...` and `@hola/shared` only), **no business logic in components or controllers**.

---

## Part 1: Frontend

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

| What                     | Where                                  |
| ------------------------ | -------------------------------------- |
| JSX and prop wiring only | `src/components/**`, `src/pages/**`    |
| Hooks and feature logic  | `src/lib/hooks/`, `src/lib/<feature>/` |
| The single `fetch` call  | `src/lib/http/apiClient.ts`            |
| Client fetchers          | `src/lib/http/client/<feature>.ts`     |
| Socket client            | `src/lib/http/socket.ts`               |
| Query keys               | `src/lib/http/queryKeys.ts` only       |
| Zod schemas / API types  | `packages/shared` (`@hola/shared`)     |
| Web-only view types      | `src/types/<feature>.ts`               |
| Constants                | `src/lib/constants/<feature>.ts`       |
| Env access               | `src/lib/config/env.ts`                |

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

| Thing             | Convention                                       | Example                  |
| ----------------- | ------------------------------------------------ | ------------------------ |
| Components        | PascalCase                                       | `KitchenOrderBoard`      |
| Hooks             | `use` prefix                                     | `useTableStatus`         |
| Client fetchers   | `get` / `create` / `update` / `delete`           | `updateOrderStatus`      |
| Zod schemas       | `Schema` suffix                                  | `createMenuItemSchema`   |
| Query key objects | `Keys` suffix                                    | `orderKeys`              |
| Booleans          | `is` / `has` / `can` / `should`                  | `hasArModel`             |
| Event handlers    | `handle` prefix                                  | `handleSendToKitchen`    |
| Abbreviations     | none beyond `id`, `url`, `api`, `qr`, `ar`, `ai` | not `rest`, `cat`, `qty` |

### 1.11 Formatting (Prettier)

2 spaces, no semicolons, single quotes (`jsxSingleQuote` too), print width 100, no trailing commas, `arrowParens: avoid`, LF line endings (`.prettierrc`). CI runs `format:check`.

---

## Part 2: Backend

The backend rules live in the `Hola-Plate-API` repository (`ENGINEERING_RULES.md`).

---

## Part 3: Shared

### 3.1 Contract with the API

- `packages/shared` holds the web app's request and response schemas. The Go API does not import it,
  so a change to a field or limit must be made in both repositories.
- Role and permission keys match `docs/roles-and-permissions.md`.

### 3.2 Security

- Never commit secrets; never put secrets in `VITE_*`.
- Keep the access token in memory. The refresh token is an httpOnly cookie set by the API.
- `npm audit` in CI; Snyk scan on new code when available.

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
- Tests never call real external services or use real secrets; adapters are replaced by fakes.

### 4.3 Repository hygiene

- LF line endings. Do not commit `dist/`, `coverage/`, `*.tsbuildinfo`, `.env*` (except `.env.example`), temp scripts (`test-*`, `debug-*`, `scratch-*`).
- Remove `console.log` before committing.
- Docs go in `docs/`, not the repo root.

---

## Quick PR Checklist

- [ ] Zod schemas in `@hola/shared`; API repository updated if the contract changed
- [ ] Frontend: lazy route + loader prefetch + skeleton + error element
- [ ] No direct `fetch`; query keys from `queryKeys.ts`; `staleTime` set; mutations have `onSuccess` + `onError`
- [ ] Forms: RHF + Zod; limits 50/150; labels linked
- [ ] Atomic direction respected; no logic in atoms/molecules/pages
- [ ] No `any`, no index keys, max 3 branches, files under 500 lines, `@/` imports only
- [ ] Tests added for new services, endpoints, guards and UI
- [ ] `pnpm lint`, `typecheck`, `check:cycles`, `format:check`, `test` pass
- [ ] No secrets, temp files or generated files committed

---

## List screens (default for every list)

- Use `DataTable`: sticky header, scrolling body, and an action column with a three-dots menu.
- Filters go in the shared `FilterPanel`, which expands and collapses. Changes apply at once, with no
  Apply button, and every search box is debounced. Keep filter values in the URL.
- Offer a card view with the shared `ViewToggle` and `CardGrid`; the table is the default. Show three
  cards per row from 1280px wide, two on tablets and one on phones.
- Signed-in pages use `DashboardLayout`, which provides the sidebar.
- Signed-in pages use the app font (`font-app`, Plus Jakarta Sans); the display face is for the
  landing and sign-in pages only. Keep the order-ticket cards, plate avatars and flowing sidebar.
- Use the shared `Pagination`: first, previous, next, last and rows per page. Paginate on the server.
- Do not build one-off tables, filter bars or pagers.
