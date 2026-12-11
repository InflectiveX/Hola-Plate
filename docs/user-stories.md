> **Status:** Draft for review.

# User Stories

What Hola-Plate must do, written from each user's side. Roles and permission keys are defined in
[roles-and-permissions.md](roles-and-permissions.md). Coding rules are in `ENGINEERING_RULES.md`.

**Product:** `AIB` = AI Menu Builder, `RMS` = Restaurant Management (includes everything in AIB).
**Priority:** `P1` = first release, `P2` = soon after, `P3` = later.

Every story also meets the standing rules, so they aren't repeated in each story:

- Names and titles are at most 50 characters, descriptions at most 150. Client and server check both.
- Restaurant data is only visible inside its own restaurant. A record from another restaurant returns 404.
- Every screen has a loading skeleton and an error state.

---

## Decisions these stories rely on

| Topic | Decision |
| ----- | -------- |
| Products | RMS includes AIB. A restaurant can upgrade from AIB to RMS without losing data. |
| Registration | A new restaurant stays `PENDING_APPROVAL` until a platform admin approves it. Nothing is public and no staff can be added before that. |
| Staff limits | Each plan has a maximum number of staff (`maxStaff`). Only the owner adds, changes or removes staff. The owner doesn't count toward the limit. |
| Dish QR | Opens the dish page inside the restaurant's public menu. AR is a button on that page. |
| Customer accounts | One Hola-Plate account works at every restaurant. Guests can order at a table without an account. |
| Past visit | **RMS:** one table session where the customer ordered, from first order to payment. **AIB:** a logged-in customer opening a restaurant's menu, counted at most once per restaurant per day. |
| Custom menu look | Each restaurant picks a theme: logo, cover image, colours, font and layout from a fixed set. No custom HTML or CSS. |

### Public URLs

| Page | URL | Opened by |
| ---- | --- | --------- |
| Restaurant menu | `/menu/{restaurantSlug}` | Link, menu QR |
| Dish page | `/menu/{restaurantSlug}/items/{itemSlug}` | Dish QR (AIB) |
| AR view | `/menu/{restaurantSlug}/items/{itemSlug}/ar` | "View in AR" button |
| Table ordering | `/menu/{restaurantSlug}/t/{tableToken}` | Table QR (RMS) |

---

## E1. Sign up and sign in

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E1-1 | restaurant owner | register with my email, a password, my restaurant's details, a product (AIB or RMS) and a plan | Hola-Plate can review and approve my restaurant | AIB | P1 |
| E1-1a | owner waiting for approval | sign in and see that my registration is pending | I know it was received and what happens next | AIB | P1 |
| E1-1b | owner | get an email when my restaurant is approved or rejected | I don't have to keep checking | AIB | P1 |
| E1-1c | owner whose registration was rejected | read the reason, fix my details and resubmit | I can still get approved | AIB | P1 |
| E1-2 | staff member | sign in at one staff login page | I land in my restaurant with screens for my role | AIB | P1 |
| E1-3 | staff member who works at two restaurants | switch between them after signing in | I don't need two accounts | AIB | P2 |
| E1-4 | customer | sign up and sign in with email and password | my orders and visits are saved | AIB | P1 |
| E1-5 | customer | sign in with Google | I don't need another password | AIB | P3 |
| E1-6 | diner at a table | order without an account | I'm not forced to sign up to eat | RMS | P1 |
| E1-7 | guest who just ordered | create an account and keep this visit | my first visit shows up in my history | RMS | P2 |
| E1-8 | any user | reset a forgotten password by email | I can get back in | AIB | P1 |
| E1-9 | any user | sign out on this device | nobody else uses my session | AIB | P1 |
| E1-10 | platform admin | sign in at a separate admin login | admin access stays apart from restaurants | AIB | P1 |

**Acceptance (E1-1):** the restaurant is created as `PENDING_APPROVAL`. While pending or rejected, the
owner only sees the status screen and can edit the registration. Menu, QR, staff and public pages stay
off until approval. Statuses are listed in
[roles-and-permissions.md §1.1](roles-and-permissions.md#11-restaurant-status).

**Acceptance (E1-2):** the staff login asks only for email and password. After sign-in the app reads the
role from the token and opens that role's start screen (owner/manager → dashboard, chef → kitchen display,
receptionist → tables, waiter → tables, cashier → open bills). It does not ask the user to pick a portal.

**Acceptance (E1-6):** scanning a table QR creates a guest session for that table only. It ends when the
bill is paid or after 6 hours.

---

## E2. Restaurant setup and subscription

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E2-1 | owner | enter my restaurant's name, cuisine, address, phone and opening hours | diners see correct details | AIB | P1 |
| E2-2 | owner | follow a short setup checklist (details, first dish, theme, QR) | I know what's left before going live | AIB | P2 |
| E2-3 | owner | see my plan, its limits (staff, dishes, AI generations, tables) and how much I've used | I know when I'll need to upgrade | AIB | P1 |
| E2-4 | owner of an AIB restaurant | upgrade to RMS | I get ordering and kitchen tools with my menu unchanged | AIB | P2 |
| E2-5 | owner | add more branches with their own address and tables | one account covers all my locations | RMS | P3 |
| E2-6 | owner | close my restaurant account | my data is removed when I stop using Hola-Plate | AIB | P3 |

**Acceptance (E2-4):** after upgrading, all menu items, assets, QR codes, theme and analytics stay as they
were. RMS screens and roles become available immediately.

---

## E3. Staff and roles

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E3-1 | owner | invite someone by email with a role | they can join and see only what their job needs | AIB | P1 |
| E3-2 | invited person | accept the invite and set my password | I can sign in | AIB | P1 |
| E3-3 | owner or manager | see all staff with their role and status | I know who has access | AIB | P1 |
| E3-4 | owner | change a staff member's role | access follows their job | AIB | P1 |
| E3-5 | owner | remove a staff member or cancel a pending invite | they lose access and the seat frees up | AIB | P1 |
| E3-6 | staff member | only see menus and buttons I'm allowed to use | the app isn't cluttered with things I can't do | AIB | P1 |
| E3-7 | owner | see how many staff seats my plan allows and how many are used | I know how many more people I can add | AIB | P1 |
| E3-8 | owner who has used every seat | be told the limit is reached and how to upgrade | I know why I can't add someone | AIB | P1 |

**Acceptance (E3-1):** only the owner can invite. AIB restaurants can invite Managers only. RMS restaurants
can also invite Receptionist, Chef, Waiter and Cashier. Invites expire after 7 days.

**Acceptance (E3-1, E3-8):** active staff plus pending invites can't exceed the plan's `maxStaff`; the
owner isn't counted. At the limit, the invite button is disabled with "{used} of {max} seats used" and an
upgrade link, and the API rejects the invite with 409. Expired or cancelled invites free their seat. If the
plan is lowered below the current count, nobody is removed; new invites stay blocked until the count is
under the limit.

**Acceptance (E3-5):** a removed user's next request fails with 401, and their refresh tokens are revoked.

---

## E4. Menu management

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E4-1 | manager | create, rename, reorder and delete categories | the menu is grouped the way diners expect | AIB | P1 |
| E4-2 | manager | add a dish with name, description, price, category, photo, allergens, dietary tags, calories and prep time | diners get full information | AIB | P1 |
| E4-3 | manager | edit a dish | the menu stays correct | AIB | P1 |
| E4-4 | manager | keep a dish as a draft until it's ready | unfinished dishes don't appear to diners | AIB | P1 |
| E4-5 | manager | publish or unpublish a dish | I control what diners see | AIB | P1 |
| E4-6 | manager | archive a dish I no longer serve | it leaves the menu but old orders still show it | AIB | P1 |
| E4-7 | manager | search and filter dishes by category, status and "has 3D model" | I find dishes quickly in a long menu | AIB | P2 |
| E4-8 | chef or manager | mark a dish sold out for today | diners can't order it | RMS | P1 |

**Acceptance (E4-5):** a dish can't be published without a name, price and category. The public menu
updates within 1 minute of publishing.

**Acceptance (E4-6):** archived dishes are never deleted. Past orders keep the name and price at the time
of ordering.

---

## E5. 3D and AR dishes

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E5-1 | manager | upload a GLB 3D model for a dish | diners can see it in 3D | AIB | P1 |
| E5-2 | manager | upload a USDZ file for the same dish | iPhone users get AR | AIB | P1 |
| E5-3 | manager | preview the 3D model before publishing | I know it looks right | AIB | P1 |
| E5-4 | manager | replace or remove a dish's model | I can fix a bad upload | AIB | P1 |

**Acceptance (E5-1, E5-2):** uploads go straight to storage through a presigned URL. Only
`model/gltf-binary`, `model/vnd.usdz+zip` and `image/*` are accepted. The size limit is shown before upload.
A dish shows the AR badge only when it has a model.

---

## E6. AI Menu Builder

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E6-1 | manager | describe a dish in a few words and get a full draft (name, description, ingredients, allergens, nutrition, suggested price) | I build my menu faster | AIB | P1 |
| E6-2 | manager | edit the AI draft before saving | the final text is mine | AIB | P1 |
| E6-3 | manager | regenerate one field, such as the description | I don't redo the whole dish | AIB | P2 |
| E6-4 | manager | generate drafts for several dishes from a pasted list | I can set up a new menu in one sitting | AIB | P2 |
| E6-5 | manager | see how many AI generations my plan has left | I'm not surprised by the limit | AIB | P2 |

**Acceptance (E6-1):** the request returns at once with a draft id and the screen shows progress. The draft
appears when the job finishes. AI drafts are always saved with status `draft` and are never published
automatically. Allergens from AI are marked "check before publishing".

---

## E7. Public menu and branding

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E7-1 | owner or manager | choose my public menu address (`/menu/{slug}`) | it's easy to share | AIB | P1 |
| E7-2 | owner or manager | set logo, cover image, brand colours and font | the menu looks like my restaurant | AIB | P1 |
| E7-3 | owner or manager | pick a layout (grid, list or magazine) | it fits my kind of menu | AIB | P2 |
| E7-4 | owner or manager | show or hide calories, allergens, prep time and the AR badge | diners see what matters to my restaurant | AIB | P2 |
| E7-5 | owner or manager | preview the menu on a phone-sized frame before saving | I see what diners will see | AIB | P1 |
| E7-6 | owner or manager | take the public menu offline temporarily | I can hide it while I rework the menu | AIB | P2 |
| E7-7 | diner | open a restaurant's menu without an app or login | I can browse straight away | AIB | P1 |
| E7-8 | diner | filter the menu by category and dietary needs (vegetarian, allergens) | I find what I can eat | AIB | P1 |
| E7-9 | diner | open a dish page with photo, price, description, allergens and nutrition | I can decide what to order | AIB | P1 |
| E7-10 | diner | tap "View in AR" and place the dish on my table | I see its real size before ordering | AIB | P1 |

**Acceptance (E7-1):** slugs are lowercase letters, numbers and hyphens, unique across Hola-Plate. Changing
the slug keeps the old address redirecting for 90 days, so printed QR codes keep working.

**Acceptance (E7-2):** colours that fail text contrast (WCAG AA) on the chosen background are rejected with
a message saying which pair fails.

**Acceptance (E7-7):** the menu is cached and loads quickly on mobile data. Only published dishes appear.
A restaurant with no published dishes shows its details and a "menu coming soon" message instead of an error.

---

## E8. QR codes

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E8-1 | manager | get a QR code for every published dish | diners can scan it from a printed card | AIB | P1 |
| E8-2 | manager | get one QR code for the whole menu | I can put it at the entrance or on flyers | AIB | P1 |
| E8-3 | manager | download QR codes as PNG and SVG, one at a time or all at once | I can send them to a printer | AIB | P1 |
| E8-4 | manager | see how many times each QR code was scanned | I know which dishes get attention | AIB | P2 |
| E8-5 | manager | get a QR code for every table | diners order from their own table | RMS | P1 |
| E8-6 | manager | regenerate a table's QR code | an old printed code stops working | RMS | P2 |
| E8-7 | diner | scan a dish QR and land on that dish's page | I see that dish first, with the rest of the menu one tap away | AIB | P1 |
| E8-8 | diner | scan a table QR and land on the menu ready to order for that table | my order goes to the right table | RMS | P1 |

**Acceptance (E8-1, E8-7):** dish QR codes encode the stable item slug, so editing the dish doesn't change
the code. If the dish is unpublished later, the code opens the menu with a "this dish isn't available"
message.

---

## E9. Diner experience

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E9-1 | diner at a table | add dishes to a cart with quantity and a note ("no onions") | I order exactly what I want | RMS | P1 |
| E9-2 | diner at a table | send my order to the restaurant | the kitchen starts on it | RMS | P1 |
| E9-3 | diner at a table | see my order's status update live (accepted, preparing, ready, served) | I know when food is coming | RMS | P1 |
| E9-4 | diner at a table | add more dishes later in the same visit | everything goes on one bill | RMS | P1 |
| E9-5 | diner at a table | ask for the bill | staff know I'm ready to pay | RMS | P2 |
| E9-6 | diner at a table | cancel an order that hasn't been accepted yet | I can fix a mistake | RMS | P2 |
| E9-7 | logged-in customer | see my past visits across all restaurants, newest first | I remember where I've been | AIB | P1 |
| E9-8 | logged-in customer | open a past visit and see what I ordered and paid | I can order the same again | RMS | P2 |
| E9-9 | logged-in customer | save favourite dishes | I find them quickly next time | AIB | P2 |
| E9-10 | logged-in customer | edit my profile or delete my account | I control my data | AIB | P1 |

**Acceptance (E9-2):** the order is saved before the kitchen is told. Sold-out or unpublished dishes are
rejected with a message that names them.

**Acceptance (E9-7):** each visit shows restaurant name, logo, date, and for RMS visits the total spent.
Tapping it opens the restaurant's menu.

---

## E10. Tables and reception

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E10-1 | manager | create tables with a number, seats and area | the floor matches the restaurant | RMS | P1 |
| E10-2 | receptionist | see all tables with status (available, occupied, needs cleaning) | I can seat people fast | RMS | P1 |
| E10-3 | receptionist | seat a walk-in at a table | the table shows as occupied | RMS | P1 |
| E10-4 | receptionist or waiter | mark a table as cleaned | it shows as available again | RMS | P1 |
| E10-5 | receptionist | see new orders from tables as they arrive | nothing waits unnoticed | RMS | P1 |
| E10-6 | receptionist | take reservations | I can plan for busy nights | RMS | P3 |

**Acceptance (E10-2):** status uses text and colour together. The board updates live with no refresh.

---

## E11. Orders and kitchen

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E11-1 | waiter or receptionist | accept a new order | it goes to the kitchen | RMS | P1 |
| E11-2 | waiter | place an order for a table myself | diners without phones can still order | RMS | P1 |
| E11-3 | chef | see accepted orders on a kitchen display, oldest first, with notes | I cook in the right order | RMS | P1 |
| E11-4 | chef | mark an order preparing, then ready | the waiter knows when to collect it | RMS | P1 |
| E11-5 | waiter | be told when an order is ready and mark it served | food reaches the table hot | RMS | P1 |
| E11-6 | receptionist or manager | cancel an order before it's being prepared | mistakes don't reach the kitchen | RMS | P1 |
| E11-7 | chef | see how long each order has been waiting | I spot orders that are late | RMS | P2 |

**Acceptance:** status changes follow the order state machine in
[roles-and-permissions.md §5](roles-and-permissions.md#5-order-status-and-who-moves-it). An illegal move
returns 409 and the UI only shows legal next actions. Kitchen display changes appear on other screens
within 2 seconds.

---

## E12. Payment at the table

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E12-1 | cashier | see a table's bill with every order in the visit | I charge the right amount | RMS | P1 |
| E12-2 | cashier | record payment as cash or card | the visit closes and the table frees up | RMS | P1 |
| E12-3 | cashier | split a bill by item or evenly | groups can pay separately | RMS | P3 |
| E12-4 | manager | apply a discount or comp an item with a reason | I can fix a bad experience | RMS | P2 |
| E12-5 | diner | pay online from my phone | I don't wait for the bill | RMS | P3 |

**Acceptance (E12-2):** recording payment marks orders `PAID`, ends the table session (guest tokens stop
working), sets the table to "needs cleaning", and saves the visit to the customer's history if they were
logged in. Money is stored in minor units.

---

## E13. Analytics

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E13-1 | owner or manager | see menu views, QR scans and AR previews per dish over time | I know which dishes interest diners | AIB | P1 |
| E13-2 | owner or manager | see orders, revenue and average order value by day | I track how the restaurant is doing | RMS | P2 |
| E13-3 | owner or manager | see best and worst selling dishes | I can change the menu | RMS | P2 |
| E13-4 | owner or manager | see busy hours | I plan staff shifts | RMS | P3 |

---

## E14. Platform administration

| ID | As a | I want to | So that | Product | Priority |
| -- | ---- | --------- | ------- | ------- | -------- |
| E14-1 | platform admin | list all restaurants with product, plan and status | I can support them | — | P1 |
| E14-2 | platform admin | suspend and reactivate a restaurant | I can act on abuse or unpaid accounts | — | P2 |
| E14-3 | platform admin | manage plans and their limits, including the number of staff | pricing changes don't need a deploy | — | P1 |
| E14-4 | platform admin | look up a user and their memberships | I can answer support requests | — | P2 |
| E14-5 | platform admin | see a queue of pending registrations, oldest first | new restaurants don't wait long | — | P1 |
| E14-6 | platform admin | open a registration and approve or reject it with a reason | only real restaurants get onto the platform | — | P1 |
| E14-7 | platform admin | change a restaurant's plan | I can handle upgrades and special deals | — | P2 |

**Acceptance (E14-6):** approving sets the restaurant to `ACTIVE` and emails the owner. Rejecting requires
a reason (max 150 characters), sets `REJECTED` and emails the reason. Every decision records which admin
made it and when.

**Acceptance (E14-2):** a suspended restaurant's staff can't sign in, and its public menu shows
"temporarily unavailable".

---

## Open questions

1. **Reservations (E10-6):** needed for the first RMS release, or later?
2. **Online payment (E12-5):** which payment provider, and is it needed for launch?
3. **Branches (E2-5):** does each branch get its own menu and public URL, or do branches share one menu?
4. **Customer data:** may restaurants see a customer's name and visit count, or only anonymous totals?
5. **Plan numbers:** how many staff, dishes, AI generations and tables does each plan allow?
6. **Payment before approval:** does the owner pay when registering, or only after approval?
