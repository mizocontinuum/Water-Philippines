# Storefront demo mode and future Odoo integration

## Current mode

The React storefront uses the product catalog in `src/data/products.ts` as sample/catalog data.

`src/services/storefrontGateway.ts` defines the UI-facing order contract. Its current implementation is demo-only:
- It validates cart lines and delivery details.
- It calculates a preview total from the selected sample product prices.
- It returns a `WPH-DEMO-...` reference.
- It does not call Odoo, create a Sales Order, charge a payment method, or arrange a shipment.
- Demo order objects are held in memory only; they are not durable order records.

The checkout confirmation UI must continue to identify these orders as demo previews until a real order API is connected.

## Future Odoo adapter

When an Odoo 20 environment is available:
1. Implement a server-side adapter behind the same gateway contract.
2. Keep Odoo credentials exclusively on the server.
3. Resolve sample product IDs to Odoo product IDs through an explicit mapping or catalog API; never assume the local product ID is an Odoo record ID.
4. Recalculate prices, taxes, delivery charges, and availability using authoritative Odoo rules.
5. Create an order through a reviewed server-side workflow and return the actual Odoo order reference.
6. Only show a real order confirmation after Odoo confirms successful creation.
7. Add idempotency and ownership checks before enabling repeat submissions or customer order history.

## Scope and safety

- Keep the React visual design and existing navigation.
- Do not change admin dashboard code, admin permissions, Odoo approval rules, or existing CRM business logic as part of the demo-mode work.
- Existing credit/cash/member form submission paths are separate and must be audited before modifying their payloads or Odoo behavior.
- Do not describe preview lead IDs or demo order references as live Odoo records.
