# Waters Philippines — Bio-Mineral Pot & Alkaline Water Systems

Official storefront, 3D/product showcase, and Odoo 20 website module for **Waters Philippines**.

## Project Structure

- `src/` & `public/` — React + Vite + TypeScript web application (product showcase, interactive bag/cart, and consultation/Odoo 20 integration).
- `odoo_20_module/waters_philippines_website/` — Native **Odoo 20** Website & eCommerce module built with QWeb templates, OWL components, SCSS, and CRM/eCommerce integration.

---

## 1. Running the React / Vite Preview Locally

### Prerequisites
- Node.js (LTS) & `npm`

### Commands
```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check TypeScript
npm run lint

# Build production bundle into dist/
npm run build
```

---

## 2. Installing the Odoo 20 Module

1. Copy `odoo_20_module/waters_philippines_website/` into your Odoo 20 server's `addons/` directory.
2. Restart your Odoo 20 server.
3. Enable **Developer Mode**, go to **Apps → Update Apps List**.
4. Search for **Waters Philippines Website** (`waters_philippines_website`) and click **Install**.
