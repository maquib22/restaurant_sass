# Restaurant App Spec

Dec 4, 2026 · @Akio

## Goal and roles

A portfolio app where diners order from a table QR code and pay at the end of the meal, with payments in test mode. Items marked *(suggested)* are proposals still to be confirmed.

| Role | Login | Can do |
| --- | --- | --- |
| Customer | None *(suggested)* | Scan QR, browse menu, order in rounds, track status, pay the bill |
| Kitchen | Own login | See the order display, move orders New → Preparing → Ready, change item availability |
| Staff | Own login | Mark orders Served, change item availability |
| Admin | Own login | Add, edit and remove menu items, set prices |

## Table session and order flow

&#91;embedded content: table session flow with repeat ordering\]

Paying at the end means one bill for many rounds, but someone can leave without paying. Staff confirmation *(suggested)* also blocks orders from a photographed QR code, at the cost of one extra tap.

## Server rules

- The server calculates totals from database prices and saves each item's price when ordered.
- An order containing an out-of-stock item is rejected when it is submitted.
- A session closes only after the server verifies the payment.
- The kitchen display reloads all active orders after reconnecting.
- Supabase row-level security enforces what each role can read and change.

## Out of scope for version 1 *(suggested)*

Delivery, pickup, real money, multiple branches, ingredient inventory and tax invoices.

## Open questions

- [ ] Do several phones at one table share one bill? Suggested: yes.
- [ ] Can customers also pay cash, with staff closing the session? Suggested: online test payment only.
- [ ] Which payment gateway? Suggested: Razorpay in test mode.
- [ ] How many hours a week are available for building?
