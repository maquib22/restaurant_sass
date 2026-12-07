# Gather restaurant ordering SaaS prototype

React and JavaScript frontend for the restaurant app spec in `docs/Restaurant App Spec.md`.

## Run locally

```sh
npm install
npm run dev
```

## Styling and restaurant themes

Tailwind CSS v4 is compiled by the Vite plugin. Use mobile-first utilities:
write the small-screen layout first, then add `sm:`, `md:`, and larger
breakpoint variants as needed. Prefer reusable components for repeated UI and
the semantic `brand`, `brand-dark`, `surface`, `ink`, `muted`, `border`, and
`accent` colors (for example, `bg-brand` and `text-ink`) over literal colors.
`font-body` and `font-display` use the restaurant font tokens.

Optional `theme` values in `src/config/restaurant.js` override the defaults for
the app shell. For example:

```js
theme: { brand: '#365d49', surface: '#f7f6f2', bodyFont: 'Poppins, sans-serif' },
```

Supported keys are `brand`, `brandDark`, `surface`, `ink`, `muted`, `border`,
`accent`, `bodyFont`, and `displayFont`. Omitted values use the defaults in
`src/styles/global.css`. Fonts must be loaded separately and color combinations must
be checked for accessible contrast. Configuration is currently a local demo;
there is no tenant resolver or remote theme service.

Global CSS contains the theme tokens and baseline styles. Tailwind's preflight
reset remains disabled to preserve existing browser behavior. Some component
colors are literal values and do not respond to theme overrides. Run `node --test` for the theme utility tests and
`npm run build` for the production build. No lint script is configured yet.

## Included in this first pass

- Customer menu with category filters, search, availability, cart and repeat order rounds
- Customer order status and shared bill, with a simulated test checkout after all rounds are served
- Admin stock counts that decrease when an order is accepted and show dishes as sold out at zero
- One shared table bill across rounds
- Kitchen view: New → Preparing → Ready
- Staff view: Ready → Served
- Admin view to add dishes and change availability
- Responsive layout for desktop and mobile
- Local restaurant setup with table count and downloadable, table-specific QR codes

## Restaurant onboarding and table QR demo

Open **Menu setup → Restaurant setup & table QR codes**, enter a restaurant name,
1–100 tables, currency, time zone, and optional address and hours, then save to
generate a QR image and link for each table. Optional unique table labels can be
edited without changing the corresponding numeric QR link. Currency changes displayed prices;
opening hours are informational and do not restrict ordering.
Once all codes have loaded, use **Print all QR codes** to print the sheet or
save it as a PDF using the browser's print dialog.
Setup is stored in the current browser's local storage. A QR link resolves only
in a browser with that same setup; URLs using localhost are only accessible on
the machine running the app. This is a prototype: table links are predictable,
not authenticated, and must not be used for real orders. Menu, stock, orders,
and payments remain in-memory demo data. Saving setup does not provision a
restaurant, create accounts, or synchronize devices.

Potential SaaS features to plan next:

- **Restaurant and outlet setup:** owner accounts, multiple outlets, address,
  opening hours, time zone, currency, taxes, branding, and service settings.
- **Tables and QR management:** custom labels, areas, table capacity, bulk
  print/download, replacement and revocation, and server-validated QR tokens.
- **Menus:** categories, photos, descriptions, allergens, dietary tags,
  variants, modifiers, scheduling, availability, and inventory.
- **Ordering and service:** secure table sessions, guest carts, order status,
  kitchen queues, staff notifications, and shared bills.
- **Payments:** configured payment methods, server-verified checkout, refunds,
  tax receipts, and reconciliation.
- **Team and access:** staff invitations, role-based permissions, tenant
  isolation, audit history, and account recovery.
- **Operations and growth:** reports, subscriptions and billing, multi-language
  menus, customer feedback, promotions, reservations, and integrations.

Production QR ordering depends on a backend that authenticates owners,
isolates tenant data, validates table tokens and sessions, and checks prices,
inventory, orders, and payments on the server.

## Component structure

`src/App.jsx` owns shared app state and passes data and event handlers to screen components. Reusable UI lives in `src/components/`:

- `CustomerView`, `KitchenView`, `StaffView`, and `AdminView` contain each role's screen
- `OrderCard` and `EmptyState` are shared across order screens
- `Sidebar` and `Topbar` provide the shared app shell
- `Icon` centralizes the small inline icons
- `components/modals/AddDishModal` and `CheckoutModal` keep form and checkout UI separate from the app shell
- `src/config/restaurant.js` holds the current demo tenant's name, currency, service, and table settings
- `src/data/menu.js` holds the demo menu data

This is a tenant-configurable frontend prototype. Change the demo values in `src/config/restaurant.js` to preview another restaurant's identity, currency, service, or table. It stores state in memory, so a refresh resets changes. The role selector is for previewing screens and is not authentication. Checkout only simulates a successful test payment; no payment provider is called. Totals are calculated in the browser and are not suitable for real transactions. A production SaaS version still needs tenant records and access policies in Supabase, tenant-scoped menus/orders, server-side price and stock checks, QR session confirmation, and verified test payments.
