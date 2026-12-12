# Hola-Plate

Multi-tenant restaurant SaaS (the UI calls it HoloPlate). This repository is the web app: Vite,
React 18, TanStack Query and Zod. The Go API is the private `InflectiveX/Hola-Plate-API`
repository, with its own rules.

Follow these rules for every change:

@ENGINEERING_RULES.md
@docs/architecture.md
@docs/design-patterns.md

Product behaviour: `docs/user-stories.md` and `docs/roles-and-permissions.md`. Read them before
changing what a role can see or do.

## Running it

Use npm (`package-lock.json` is the committed lockfile), although the rule docs say `pnpm`.

```bash
npm ci --legacy-peer-deps   # plain `npm ci` fails: madge's peer range clashes with the TypeScript alias
npm run dev                 # needs Hola-Plate-API on localhost:8080 for anything beyond static pages
npm test                    # one file: npx vitest run src/lib/ordering/cart.test.ts
npm run build
npm run typecheck
npm run lint
npm run check:cycles
npm run format:check
```

- Vite proxies `/api` to `http://localhost:8080` and strips the prefix. `VITE_API_URL` defaults to
  `/api`.
- `vercel.json` forwards `/api` to the `API_URL` set in Vercel when a request comes in. Don't move
  it to a `vercel.ts` that reads `process.env`: Vercel loads that file before the project's
  environment variables, so the deploy fails at once.
- **A push to `main` deploys to production**: a workflow mirrors it to `mrcentimetre/Hola-Plate`,
  which Vercel builds. No CI runs tests or lint, so run them yourself.

## Where things are

The real layout is `src/` and `packages/shared/` at the root, not the `apps/web/` shown in
`docs/architecture.md`.

| Path                                                 | Contents                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| `src/app/router.tsx`                                 | All routes, role guards and loaders                                              |
| `src/pages/<area>/`                                  | Thin lazy-loaded pages                                                           |
| `src/components/{atoms,molecules,organisms,shared}/` | Current UI. `shared/` has `DataTable`, `FilterPanel`, `Pagination`               |
| `src/layouts/`                                       | `AuthLayout`, `DashboardLayout`                                                  |
| `src/lib/<feature>/`                                 | Queries, mutations, feature logic                                                |
| `src/lib/http/`                                      | `apiClient.ts`, `client/<feature>.ts`, `queryKeys.ts`, in-memory `tokenStore.ts` |
| `src/lib/constants/`                                 | Route paths, `staleTime` tiers, per-feature constants                            |
| `src/app/components/ui/`                             | Vendored shadcn primitives, imported by new code                                 |
| `src/app/` (rest)                                    | Landing page carried over from the Figma Make export                             |
| `packages/shared/src/`                               | Zod schemas, types, constants (`@hola/shared`)                                   |

Where the rule docs and the code differ:

- Not there yet: `socket.ts` (screens poll instead), `lib/access/can.ts`, `<RequireAuth>`
  (only `<RequireRole>`), `components/providers/` (providers sit in `src/app/App.tsx`), Playwright
  `e2e/`.
- Only the menu, public menu and admin registration routes have loaders.
- The docs say PRs target `dev`, but the remote has no `dev` branch. Ask which base to use.

## Known failures

Checked on 2026-12-11. `npm test` (26 tests), `build` and `check:cycles` pass. These fail already,
so compare against them before blaming your change:

- `typecheck`: 10 errors, all in `src/app/components/landing/molecules/FeatureVisual.tsx`.
- `lint` and `format:check`: almost all in the carried-over `src/app/` code, plus a few root and
  docs files.

Don't add to them, and don't reformat the old files as part of an unrelated change.
