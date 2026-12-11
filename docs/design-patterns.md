> **Status:** Active.

# Hola-Plate Design Patterns

Patterns must earn their place. Follow **YAGNI**: no abstraction until there is a real second case or a boundary that needs protecting.

---

## 1. Pattern Map

| Pattern                    | Where                                          | Purpose                    |
| -------------------------- | ---------------------------------------------- | -------------------------- |
| Container / Presentational | `ListContainer` / `ListView` organisms         | Data vs rendering          |
| Custom Hooks               | `src/lib/hooks`, `src/lib/<feature>`           | Reusable client logic      |
| Compound Components        | `components/ui` (shadcn/Radix)                 | Composable UI              |
| Provider                   | app providers                                  | App-wide context only      |
| Singleton                  | `apiClient`, `socket`                          | One instance per app       |

---

## 2. Backend Patterns

The Go API uses repository, service layer, consumer-declared interfaces, adapters (such as
`notify`) with a disabled implementation, and transactions through `db.InTx`. See `Hola-Plate-API`.

---

## 3. Frontend Patterns

### 3.1 Container / Presentational

```
MenuPage (lazy route, loader prefetch)
  └── MenuItemListContainer   (useQuery, mutations, state)
        ├── MenuItemFiltersIsland
        ├── MenuItemListView  (pure rendering)
        └── MenuItemActionsIsland
```

### 3.2 Custom hooks

One concern per hook (`useKitchenOrders`, `useKitchenOrdersSocket`, `useMenuItemMutations`). Never `useEffect` + fetch.

### 3.3 Provider

Context only for app-wide concerns (auth session, query client, theme). Server data lives in TanStack Query, never in context. The current `AppContext` keeps only UI state (`arReturnPath`, active product).

### 3.4 Avoid

HOCs (except third-party needs), render props (prefer hooks), deep prop drilling (compose instead).

---

## 4. Anti-Patterns (Forbidden)

| Anti-pattern          | Correct approach             |
| --------------------- | ---------------------------- |
| God page              | Split into organisms         |
| Context for server data | TanStack Query             |
| Premature abstraction | Wait for the second case     |

---

## 5. Guardrails

1. YAGNI first.
2. One pattern per concern.
3. Explicit over clever.
4. Test every boundary.
5. Document deviations in the PR description.
6. No circular dependencies.
