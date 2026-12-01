> **Status:** Draft for review.

# Roles and Permissions

Who can do what in Hola-Plate. The keys and the role → permission map here become
`packages/shared/src/constants/roles.ts` and `permissions.ts`, used by the API guards (`@Roles`, `@Can`)
and by the UI's `lib/access/can.ts`. User stories that use these permissions are in
[user-stories.md](user-stories.md).

---

## 1. Products

A restaurant subscribes to one product. **RMS includes everything in AIB.**

| Product | Key   | What the restaurant gets                                                              |
| ------- | ----- | ------------------------------------------------------------------------------------- |
| AI Menu Builder | `AIB` | Menu, AI generation, 3D/AR dishes, branded public menu, a QR code per dish       |
| Restaurant Management | `RMS` | Everything in AIB, plus tables, table QR ordering, reception, kitchen display, payments, staff roles, analytics |

A permission only works when **the user's role grants it and the restaurant's product includes it**.
For example, a manager at an AIB-only restaurant has `table:manage` through their role, but the
check still fails because tables are an RMS feature.

```
allowed = restaurant.status === ACTIVE
  && rolePermissions[role].has(permission)
  && productPermissions[product].has(permission)
```

### 1.1 Restaurant status

A new restaurant can't be used until a platform admin approves it.

| Status             | Meaning                                    | What the owner can do                           |
| ------------------ | ------------------------------------------ | ----------------------------------------------- |
| `PENDING_APPROVAL` | Registered, waiting for a platform admin   | Sign in, see the status, edit the registration details |
| `ACTIVE`           | Approved                                   | Everything their role and product allow          |
| `REJECTED`         | Admin turned it down, with a reason        | Sign in, read the reason, fix details and resubmit |
| `SUSPENDED`        | Admin paused it (abuse, unpaid)            | Sign in and see the reason only                  |

Only `ACTIVE` restaurants have a public menu, working QR codes or staff logins. Tenant endpoints return
403 with the status for any other state, except the registration-status endpoints.

### 1.2 Plan limits

Each product has plans (for example `starter`, `growth`, `enterprise`). A platform admin sets each plan's
limits; they live in the database, not in code.

| Limit                | Counts                                                        | When reached |
| -------------------- | ------------------------------------------------------------- | ------------ |
| `maxStaff`           | Active staff + pending invites. **The owner is not counted.** | The owner can't send new invites until a seat frees up or they upgrade. |
| `maxMenuItems`       | Menu items that are not archived                              | New dishes can't be created |
| `maxAiGenerationsPerMonth` | AI drafts generated this calendar month                 | AI generation is blocked until next month or an upgrade |
| `maxTables`          | Tables (RMS only)                                             | New tables can't be created |

If a restaurant moves to a plan with a lower `maxStaff` than its current staff count, nobody is removed
automatically. New invites stay blocked until the owner removes people to get under the limit.

---

## 2. Roles

### 2.1 Platform

| Role             | Key              | Who                         | Scope                         |
| ---------------- | ---------------- | --------------------------- | ----------------------------- |
| Platform admin   | `PLATFORM_ADMIN` | Hola-Plate staff            | All restaurants, through `admin/*` endpoints only |

### 2.2 Restaurant staff

A user can belong to several restaurants, with one role in each (`Membership`). The JWT carries the
active `restaurantId` and role. Switching restaurant issues a new token.

| Role         | Key            | Product | Typical person                         |
| ------------ | -------------- | ------- | -------------------------------------- |
| Owner        | `OWNER`        | AIB, RMS | Signs up and pays. Exactly one per restaurant. |
| Manager      | `MANAGER`      | AIB, RMS | Runs day-to-day operations and the menu |
| Receptionist | `RECEPTIONIST` | RMS     | Seats guests, manages tables, accepts orders |
| Chef         | `CHEF`         | RMS     | Works the kitchen display              |
| Waiter       | `WAITER`       | RMS     | Takes orders at tables, serves food    |
| Cashier      | `CASHIER`      | RMS     | Takes payment and closes tables        |

AIB-only restaurants have only Owner and Manager. The other roles can't be assigned until the restaurant
moves to RMS.

### 2.3 Diners

| Role     | Key        | How they get it                                   | Scope |
| -------- | ---------- | ------------------------------------------------- | ----- |
| Customer | `CUSTOMER` | Signs up with a Hola-Plate account. **One account works at every restaurant.** | Their own profile, orders, visits, favourites |
| Guest    | `GUEST`    | Scans a table QR without logging in. Gets a short-lived table session token. | Their own table session only |

Anyone without a token (a phone that scans a dish QR) can still view public menus, dish pages and AR.
Those routes are `@Public()` and listed in `common/constants/public-routes.ts`.

---

## 3. Permission keys

Format: `<resource>:<action>`. Product shows the lowest product that includes the permission.

| Key                        | Product | What it allows                                                   |
| -------------------------- | ------- | ---------------------------------------------------------------- |
| `restaurant:read`          | AIB     | See restaurant profile and settings                              |
| `restaurant:update`        | AIB     | Edit name, cuisine, address, opening hours                       |
| `restaurant:delete`        | AIB     | Close the restaurant account                                     |
| `billing:manage`           | AIB     | Change plan, upgrade AIB → RMS, payment method, invoices         |
| `branch:manage`            | RMS     | Create, edit and close branches                                  |
| `staff:read`               | AIB     | See staff list                                                   |
| `staff:invite`             | AIB     | Invite staff by email with a role, within the plan's `maxStaff`  |
| `staff:update-role`        | AIB     | Change a staff member's role                                     |
| `staff:remove`             | AIB     | Remove a staff member                                            |
| `menu:read`                | AIB     | See all menu items, including drafts and archived               |
| `menu:write`               | AIB     | Create and edit categories and menu items                        |
| `menu:publish`             | AIB     | Publish, unpublish and archive menu items                        |
| `menu:toggle-availability` | RMS     | Mark a dish sold out for today                                   |
| `asset:upload`             | AIB     | Upload images and 3D models (GLB/USDZ)                           |
| `ai-menu:generate`         | AIB     | Generate dish drafts with AI                                     |
| `public-menu:configure`    | AIB     | Edit the public menu's slug, branding, layout and visibility     |
| `qr:manage`                | AIB     | Create, download and regenerate QR codes                         |
| `table:read`               | RMS     | See tables and their status                                      |
| `table:manage`             | RMS     | Create, edit and delete tables and the floor layout              |
| `table:update-status`      | RMS     | Seat, clear and mark tables for cleaning                         |
| `order:read`               | RMS     | See orders                                                       |
| `order:create`             | RMS     | Place an order on behalf of a table                              |
| `order:accept`             | RMS     | `PLACED → ACCEPTED`                                              |
| `order:prepare`            | RMS     | `ACCEPTED → PREPARING → READY`                                   |
| `order:serve`              | RMS     | `READY → SERVED`                                                 |
| `order:cancel`             | RMS     | `PLACED / ACCEPTED → CANCELLED`                                  |
| `payment:record`           | RMS     | Record payment, `SERVED → PAID`, close the table session         |
| `customer:read`            | RMS     | See this restaurant's customers and their visits here            |
| `analytics:read`           | AIB     | See menu views, QR scans and AR previews (AIB); sales and orders (RMS) |

### 3.1 Platform-only

| Key                     | What it allows                                       |
| ----------------------- | ---------------------------------------------------- |
| `admin:restaurant:approve` | Approve or reject restaurant registrations        |
| `admin:restaurant:manage` | List, suspend and reactivate restaurants; change a restaurant's plan |
| `admin:plan:manage`     | Create and change plans and their limits, including `maxStaff` |
| `admin:user:read`       | Look up users and memberships for support            |

### 3.2 Diner-only (always scoped to the caller's own records)

| Key                   | Customer | Guest | What it allows                                   |
| --------------------- | :------: | :---: | ------------------------------------------------ |
| `self:profile`        | ✓        |       | Edit own name, email, password, delete account   |
| `self:order:create`   | ✓        | ✓     | Order at the table they scanned                  |
| `self:order:read`     | ✓        | ✓     | Track own orders (guest: current session only)   |
| `self:visit:read`     | ✓        |       | See past visits across all restaurants           |
| `self:favourite`      | ✓        |       | Save and remove favourite dishes                 |

---

## 4. Role → permission matrix

✓ = granted. Empty = denied. Cells in RMS rows only take effect for RMS restaurants.

| Permission                 | Owner | Manager | Receptionist | Chef | Waiter | Cashier |
| -------------------------- | :---: | :-----: | :----------: | :--: | :----: | :-----: |
| `restaurant:read`          | ✓     | ✓       | ✓            | ✓    | ✓      | ✓       |
| `restaurant:update`        | ✓     | ✓       |              |      |        |         |
| `restaurant:delete`        | ✓     |         |              |      |        |         |
| `billing:manage`           | ✓     |         |              |      |        |         |
| `branch:manage`            | ✓     | ✓       |              |      |        |         |
| `staff:read`               | ✓     | ✓       |              |      |        |         |
| `staff:invite`             | ✓     |         |              |      |        |         |
| `staff:update-role`        | ✓     |         |              |      |        |         |
| `staff:remove`             | ✓     |         |              |      |        |         |
| `menu:read`                | ✓     | ✓       | ✓            | ✓    | ✓      | ✓       |
| `menu:write`               | ✓     | ✓       |              |      |        |         |
| `menu:publish`             | ✓     | ✓       |              |      |        |         |
| `menu:toggle-availability` | ✓     | ✓       |              | ✓    |        |         |
| `asset:upload`             | ✓     | ✓       |              |      |        |         |
| `ai-menu:generate`         | ✓     | ✓       |              |      |        |         |
| `public-menu:configure`    | ✓     | ✓       |              |      |        |         |
| `qr:manage`                | ✓     | ✓       |              |      |        |         |
| `table:read`               | ✓     | ✓       | ✓            |      | ✓      | ✓       |
| `table:manage`             | ✓     | ✓       |              |      |        |         |
| `table:update-status`      | ✓     | ✓       | ✓            |      | ✓      | ✓       |
| `order:read`               | ✓     | ✓       | ✓            | ✓    | ✓      | ✓       |
| `order:create`             | ✓     | ✓       | ✓            |      | ✓      |         |
| `order:accept`             | ✓     | ✓       | ✓            |      | ✓      |         |
| `order:prepare`            |       | ✓       |              | ✓    |        |         |
| `order:serve`              |       | ✓       |              |      | ✓      |         |
| `order:cancel`             | ✓     | ✓       | ✓            |      |        |         |
| `payment:record`           | ✓     | ✓       |              |      |        | ✓       |
| `customer:read`            | ✓     | ✓       | ✓            |      |        |         |
| `analytics:read`           | ✓     | ✓       |              |      |        |         |

Only the owner manages staff. Managers can see the staff list but can't invite, change or remove anyone.

---

## 5. Order status and who moves it

The transition map (in `@hola/shared`) decides which moves are legal. The permission decides who may make
each move.

| From → To              | Permission       | Usually done by          |
| ---------------------- | ---------------- | ------------------------ |
| (new) → `PLACED`       | `self:order:create`, `order:create` | Customer, guest, waiter, receptionist |
| `PLACED → ACCEPTED`    | `order:accept`   | Receptionist, waiter     |
| `ACCEPTED → PREPARING` | `order:prepare`  | Chef                     |
| `PREPARING → READY`    | `order:prepare`  | Chef                     |
| `READY → SERVED`       | `order:serve`    | Waiter                   |
| `SERVED → PAID`        | `payment:record` | Cashier                  |
| `PLACED / ACCEPTED → CANCELLED` | `order:cancel` | Receptionist, manager. A diner can cancel their own order while it is `PLACED`. |

An order that is `PREPARING` or later can't be cancelled. The manager handles it as a refund or comp
when payment is recorded.

---

## 6. Rules the guards enforce

1. Every endpoint needs a token unless it is in the public-routes allowlist.
2. Tenant endpoints only work for an `ACTIVE` restaurant (see §1.1). Plan limits (§1.2) are checked in
   the service, inside the same transaction as the write, so two invites at once can't both pass.
3. Tenant data is read with `restaurantId` from the token, never from the URL or body.
4. A record that belongs to another restaurant returns **404**, not 403.
5. Diner endpoints filter by the caller's own `customerId` or table session. A guest token only works for
   the table and session it was issued for, and expires when the session is paid or after 6 hours.
6. Platform admins use `admin/*` endpoints only. They can't call tenant endpoints.
7. Role and permission strings are never compared inline. Use `ROLES.*` and `PERMISSIONS.*`.
