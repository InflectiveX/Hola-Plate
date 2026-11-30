> **Status:** Active.

# Hola-Plate Design Patterns

Patterns must earn their place. Follow **YAGNI**: no abstraction until there is a real second case or a boundary that needs protecting.

---

## 1. Pattern Map

| Pattern                    | Where                                           | Purpose                               |
| -------------------------- | ----------------------------------------------- | ------------------------------------- |
| Repository                 | `apps/api/src/modules/*/*.repository.ts`        | Encapsulate Prisma; enforce tenancy   |
| Service Layer / Facade     | `*.service.ts`                                  | Use cases and business rules          |
| Unit of Work               | `apps/api/src/database/transaction.ts`          | Atomic multi-step writes              |
| Dependency Injection       | Nest modules                                    | Swap implementations, test with fakes |
| Factory + Adapter          | `apps/api/src/integrations/`                    | Replaceable vendors                   |
| Mapper / DTO               | `*.mapper.ts`, `packages/shared/validations`    | Shape data at boundaries              |
| Chain of Responsibility    | Guards → pipes → controller                     | Ordered request processing            |
| Decorator                  | `@Public`, `@Roles`, `@Can`, `@TenantId`        | Declarative cross-cutting concerns    |
| Observer / Pub-Sub         | `apps/api/src/events/` (EventEmitter2)          | Cross-module side effects             |
| Strategy                   | Order pricing, plan limits, AI prompt variants  | Behaviour varies by a known key       |
| State machine              | Order and table status transitions              | Only legal transitions                |
| Null Object                | `integrations/*/disabled`                       | Feature off without null checks       |
| Retry + Circuit Breaker    | Integration adapters                            | Survive flaky vendors                 |
| Singleton                  | `PrismaService`, `apiClient`, `socket`          | One instance per process/app          |
| Container / Presentational | `ListContainer` / `ListView` organisms          | Data vs rendering                     |
| Custom Hooks               | `apps/web/src/lib/hooks`, `lib/<feature>`       | Reusable client logic                 |
| Compound Components        | `components/ui` (shadcn/Radix)                  | Composable UI                         |
| Provider                   | `components/providers`                          | App-wide context only                 |

---

## 2. Backend Patterns

### 2.1 Repository

Only repositories inject `PrismaService`. Methods are intent-named and tenant-scoped.

```ts
@Injectable()
export class MenuItemsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findPublishedByRestaurant(restaurantId: string) {
    return this.prisma.client.menuItem.findMany({
      where: { restaurantId, status: MENU_ITEM_STATUS.PUBLISHED },
      orderBy: { name: 'asc' }
    })
  }
}
```

Don't: expose the raw client, leak `Prisma.*` types, put business rules here.

### 2.2 Service Layer

One use case per method. Validated input in, DTO out. Emits events for side effects.

```ts
async publish(restaurantId: string, id: string): Promise<MenuItemDto> {
  const item = await this.menuItems.findById(restaurantId, id)
  if (!item) throw new NotFoundError('Menu item')
  if (!item.priceCents) throw new ValidationError('A price is required before publishing')
  const updated = await this.menuItems.setStatus(restaurantId, id, MENU_ITEM_STATUS.PUBLISHED)
  this.events.emit(DOMAIN_EVENTS.MENU_ITEM_PUBLISHED, { restaurantId, menuItemId: id })
  return toMenuItemDto(updated)
}
```

Don't: throw `HttpException`, call vendor SDKs, inject `PrismaService`.

### 2.3 Unit of Work

`runInTransaction` stores the transaction client in CLS so repositories pick it up automatically.

```ts
return this.tx.run(async () => {
  const order = await this.orders.insert(restaurantId, data)
  await this.tables.setStatus(restaurantId, data.tableId, TABLE_STATUS.OCCUPIED)
  return toOrderDto(order)
})
```

### 2.4 Factory + Adapter + Mapper

```ts
// integrations/types.ts
export interface StorageAdapter {
  createUploadUrl(input: UploadRequest): Promise<PresignedUpload>
  getPublicUrl(key: string): string
  delete(key: string): Promise<void>
}

// integrations/registry.ts
const storageAdapters = { r2: r2StorageAdapter, s3: s3StorageAdapter, local: localStorageAdapter } as const
export function getStorageAdapter(name: keyof typeof storageAdapters) {
  return storageAdapters[name]
}
```

Vendor types and errors stay inside the adapter folder; `mapper.ts` converts vendor shapes to domain shapes. Use it when two implementations exist or are expected (storage, AI, payments). Otherwise use a plain module.

### 2.5 Observer (domain events)

```ts
// emitter (service)
this.events.emit(DOMAIN_EVENTS.ORDER_CREATED, { restaurantId, orderId })

// handlers react independently
@OnEvent(DOMAIN_EVENTS.ORDER_CREATED) fanOutToKitchen(...)   // realtime
@OnEvent(DOMAIN_EVENTS.ORDER_CREATED) recordAnalytics(...)   // analytics
```

Guardrail: events are for cross-module side effects, not for calls inside one module.

### 2.6 State machine (order / table status)

```ts
const ORDER_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  PLACED: ['ACCEPTED', 'CANCELLED'],
  ACCEPTED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['READY'],
  READY: ['SERVED'],
  SERVED: ['PAID'],
  PAID: [],
  CANCELLED: []
} as const
```

The service rejects an illegal transition with `ConflictError`. The map lives in `@hola/shared` so the UI shows only legal actions.

### 2.7 Strategy

Use when behaviour varies by a known key and branching would exceed 3 cases (e.g. plan limits per `starter/growth/enterprise`). A plain `Record` map is enough for pure values.

### 2.8 Null Object, Retry, Circuit Breaker

- `disabledAiMenuAdapter` returns a clear domain error instead of `null` checks everywhere.
- Retry only transient failures (5xx, timeouts, 429) with exponential backoff and jitter; never validation errors.
- Circuit breaker opens after repeated vendor failures and fails fast during cool-down.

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

| Anti-pattern                             | Correct approach              |
| ---------------------------------------- | ----------------------------- |
| God service / god page                   | Split by use case / organism  |
| Repository returning raw Prisma records to controllers | Mapper → DTO        |
| Vendor SDK in a service                  | Adapter via registry          |
| Event bus for in-module calls            | Direct call                   |
| Context for server data                  | TanStack Query                |
| Status changes without the transition map| State machine                 |
| Premature abstraction                    | Wait for the second case      |

---

## 5. Guardrails

1. YAGNI first.
2. One pattern per concern.
3. Explicit over clever.
4. Test every boundary (repository, adapter, strategy, guard).
5. Document deviations in the PR description.
6. Vendor code stays in its adapter folder.
7. No circular dependencies: controllers → services → repositories/adapters, never back.
