# Waters Philippines Website — Odoo 20 Module

Installable Odoo 20 Website & eCommerce module (`waters_philippines_website`) featuring:

- Custom sticky Waters Philippines QWeb header (`views/waters_header_templates.xml`)
- Waters Bio-Mineral Pot Noah Series homepage & interactive Owl showcase (`views/waters_homepage_templates.xml`, `static/src/js/waters_showcase.js`, `static/src/xml/waters_owl_templates.xml`)
- Public JSON-RPC controller (`controllers/main.py`) creating `crm.lead` records for installment/credit applications and querying published `product.template` items

## Installation in Odoo 20

1. Copy the `waters_philippines_website` folder into your Odoo 20 custom addons directory (e.g., `/mnt/extra-addons/`).
2. Restart Odoo 20 (`--addons-path=...`).
3. Enable **Developer Mode** in Odoo 20 → **Apps** → **Update Apps List**.
4. Search for **Waters Philippines Website** and click **Install**.

## External JSON-2 API (Optional Headless Sync)

The companion Express + React preview server (`server.ts`) can also connect to an external Odoo 20 instance using Odoo 20's `POST /json/2/<model>/<method>` API by setting `ODOO_URL`, `ODOO_DB`, and `ODOO_API_KEY` in your server environment variables.
