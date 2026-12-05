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

The existing stylesheet is retained during migration. Tailwind's preflight reset
is intentionally disabled so it does not change existing screens. Existing
literal colors and styles will not respond to theme overrides until migrated to
the semantic tokens. Run `node --test` for the theme utility tests and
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
