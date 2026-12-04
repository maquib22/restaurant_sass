# Gather restaurant ordering SaaS prototype

React and JavaScript frontend for the restaurant app spec in `docs/Restaurant App Spec.md`.

## Run locally

```sh
npm install
npm run dev
```

## Included in this first pass

- Customer menu with category filters, search, availability, cart and repeat order rounds
- Customer order status and shared bill, with a simulated test checkout after all rounds are served
- Admin stock counts that decrease when an order is accepted and show dishes as sold out at zero
- One shared table bill across rounds
- Kitchen view: New → Preparing → Ready
- Staff view: Ready → Served
- Admin view to add dishes and change availability
- Responsive layout for desktop and mobile

## Component structure

`src/App.jsx` owns shared app state and passes data and event handlers to screen components. Reusable UI lives in `src/components/`:

- `CustomerView`, `KitchenView`, `StaffView`, and `AdminView` contain each role's screen
- `OrderCard` and `EmptyState` are shared across order screens
- `Sidebar` and `Topbar` provide the shared app shell
- `Icon` centralizes the small inline icons
- `AddDishModal` and `CheckoutModal` keep form and checkout UI separate from the app shell
- `src/config/restaurant.js` holds the current demo tenant's name, currency, service, and table settings
- `src/data/menu.js` holds the demo menu data

This is a tenant-configurable frontend prototype. Change the demo values in `src/config/restaurant.js` to preview another restaurant's identity, currency, service, or table. It stores state in memory, so a refresh resets changes. The role selector is for previewing screens and is not authentication. Checkout only simulates a successful test payment; no payment provider is called. Totals are calculated in the browser and are not suitable for real transactions. A production SaaS version still needs tenant records and access policies in Supabase, tenant-scoped menus/orders, server-side price and stock checks, QR session confirmation, and verified test payments.
