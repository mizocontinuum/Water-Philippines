# Waters Philippines — Bio-Mineral Pot & Alkaline Water Systems

Official storefront, distributor opportunity showcase, Express + Odoo 20 CRM lead proxy, and native Odoo 20 Website module for **Waters Philippines Inc.**

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, Lucide React
- **Backend / API Proxy:** Node.js + Express (`server.ts`, port `3000`) with Odoo 20 JSON-2 `/api/odoo/leads` integration
- **CMS / ERP Module:** Native **Odoo 20** Website & eCommerce addon (`odoo_20_module/waters_philippines_website/`) using QWeb, OWL, and SCSS

---

## Application Pages & Capabilities

- **Home Showcase:**
  - Interactive flagship Bio-Mineral Pot hero & model selector (`BMP 1000 Noah+`, `BMP 2000 Noah+`, `BMP 400`, `BMP 1100A H/C`, and replacement filters/wellness units)
  - Lifetime filtration & alkaline mineral feature breakdown
  - Water refilling station vs. Waters Bio-Mineral Pot cost & value comparison
  - Complete package catalog section & featured seminar/event highlights
- **Waters Shop (`ShopPage`):** Category filtering, price/model quick view modal, add-to-bag checkout drawer (Cash on Delivery or Installment), and direct pre-selected handoff to the Credit Application form
- **Forms & Applications:**
  - **Credit Application (`CreditApplicationPage`):** Installment pre-qualification with searchable selects, date pickers, and `/api/odoo/leads` CRM submission
  - **Cash / Card Order Form (`CashFormPage`):** Direct purchase booking and CRM lead capture
  - **Member Registration (`MemberRegistrationPage`):** Distributor & partner onboarding with interactive 3D showcase
- **Company Showcase:**
  - **Success Stories (`SuccessStoriesPage`):** 31-year history (1995–2026), Division Presidents spotlight, interactive career ladder, and executive leadership profiles
  - **Earning Opportunity (`EarningOpportunityPage`):** Hybrid direct-selling + installment business model, 5 income streams, rank ladder, Home Detox Party demo workflow, and interactive PHP (₱) part-time vs. full-time volume planner
  - **Why Join WatersPH (`WhyJoinWatersPage`):** Verified reasons, interactive 5-year household refill-jug vs. purifier outflow calculator, ethical standards, path matcher, and BOSS seminar FAQ
  - **Contact Us (`ContactUsPage`):** Direct inquiry presets, 1-on-1 orientation scheduling, and New Manila headquarters details
- **Global Experience:** Dual Light & Dark studio themes, accessible date/time/searchable pickers, global search modal, and unified studio footer

---

## Project Structure

```text
.
├── index.html                        # App entry HTML & pre-hydration theme script
├── metadata.json                     # App metadata & capabilities
├── server.ts                         # Express server (port 3000) + /api/odoo/leads proxy + Vite middleware
├── src/
│   ├── App.tsx                       # Root navigation, theme state, search & bag drawer
│   ├── components/                   # Pages, home sections, pickers, navbar & studio footer
│   ├── data/                         # Product catalog, pricing & validation helpers
│   ├── utils/                        # Motion presets, smooth scrolling & lead submission helpers
│   └── assets/images/                # Bundled editorial & portrait imagery
├── public/
│   ├── favicon.svg
│   └── assets/aistudio/              # Public showcase & product imagery
└── odoo_20_module/
    └── waters_philippines_website/   # Native Odoo 20 website & CRM/eCommerce module
```

---

## 1. Environment Variables (Optional Odoo 20 CRM Sync)

Copy `.env.example` to `.env` if you want form submissions (`POST /api/odoo/leads`) to create live `crm.lead` records in Odoo 20 via `/json/2/crm.lead/create`:

```env
ODOO_URL=https://your-odoo-instance.com
ODOO_DB=your-odoo-database
ODOO_API_KEY=your-odoo-api-key
```

> When `ODOO_URL` or `ODOO_API_KEY` is not configured, `/api/odoo/leads` automatically operates in **preview mode** and returns a simulated lead confirmation ID without requiring an active Odoo server.

---

## 2. Running Locally

### Prerequisites
- Node.js (LTS) & `npm`

### Commands

```bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev

# Type-check TypeScript
npm run lint

# Build production bundle into dist/
npm run build

# Serve production build via Node + Express (port 3000)
npm run start
```

---

## 3. Installing the Odoo 20 Module

1. Copy `odoo_20_module/waters_philippines_website/` into your Odoo 20 server's `addons/` directory.
2. Restart your Odoo 20 server.
3. Enable **Developer Mode**, then navigate to **Apps → Update Apps List**.
4. Search for **Waters Philippines Website** (`waters_philippines_website`) and click **Install**.
