export interface Odoo20Config {
  baseUrl: string;
  database: string;
  apiKey: string;
}

export interface Odoo20MenuItem {
  id: number;
  name: string;
  url: string;
  parent_id: [number, string] | false;
  sequence: number;
}

export interface Odoo20Product {
  id: number;
  name: string;
  list_price: number;
  default_code?: string | false;
}

export interface Odoo20LeadPayload {
  name: string;
  contactName: string;
  email: string;
  phone: string;
  productModel?: string;
  monthlyInstallment?: string;
  notes?: string;
}

export interface Odoo20CallResult<T> {
  ok: boolean;
  data?: T;
  endpoint: string;
  mode: 'live' | 'preview';
  error?: string;
}

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

/**
 * Calls Odoo 20's modern JSON-2 External API (`POST /json/2/<model>/<method>`).
 * Uses Bearer token authentication and the `X-Odoo-Database` header.
 */
export async function callOdoo20Json2<T>(
  config: Odoo20Config,
  model: string,
  method: string,
  params: Record<string, unknown> = {}
): Promise<Odoo20CallResult<T>> {
  const base = normalizeBaseUrl(config.baseUrl);
  const endpoint = `${base || 'https://your-instance.odoo.com'}/json/2/${model}/${method}`;

  if (!base || !config.apiKey.trim()) {
    return {
      ok: false,
      endpoint,
      mode: 'preview',
      error: 'Enter your Odoo 20 instance URL and API key to execute a live JSON-2 request.',
    };
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey.trim()}`,
    };
    if (config.database.trim()) {
      headers['X-Odoo-Database'] = config.database.trim();
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      const text = await response.text();
      return {
        ok: false,
        endpoint,
        mode: 'live',
        error: `Odoo 20 API error (${response.status}): ${text.slice(0, 180)}`,
      };
    }

    const data = (await response.json()) as T;
    return {
      ok: true,
      data,
      endpoint,
      mode: 'live',
    };
  } catch (err) {
    return {
      ok: false,
      endpoint,
      mode: 'live',
      error:
        err instanceof Error
          ? err.message
          : 'Network or CORS error calling Odoo 20 JSON-2 endpoint.',
    };
  }
}

/**
 * Fetches website navigation menu items and published products from Odoo 20.
 */
export async function fetchOdoo20HeaderData(config: Odoo20Config): Promise<{
  menus: Odoo20CallResult<Odoo20MenuItem[]>;
  products: Odoo20CallResult<Odoo20Product[]>;
}> {
  const [menus, products] = await Promise.all([
    callOdoo20Json2<Odoo20MenuItem[]>(config, 'website.menu', 'search_read', {
      domain: [['website_id', '!=', false]],
      fields: ['id', 'name', 'url', 'parent_id', 'sequence'],
      order: 'sequence asc',
      limit: 20,
    }),
    callOdoo20Json2<Odoo20Product[]>(config, 'product.template', 'search_read', {
      domain: [['website_published', '=', true]],
      fields: ['id', 'name', 'list_price', 'default_code'],
      limit: 8,
    }),
  ]);

  return { menus, products };
}

/**
 * Creates a CRM lead in Odoo 20 via `/json/2/crm.lead/create`
 * for Waters Philippines Credit Application or Contact Us submissions.
 */
export async function submitOdoo20Lead(
  config: Odoo20Config,
  payload: Odoo20LeadPayload
): Promise<Odoo20CallResult<number[]>> {
  const descriptionParts = [
    payload.productModel ? `Product: ${payload.productModel}` : '',
    payload.monthlyInstallment ? `Plan: ${payload.monthlyInstallment}` : '',
    payload.notes ? `Notes: ${payload.notes}` : '',
  ].filter(Boolean);

  const vals = {
    name: payload.name,
    contact_name: payload.contactName,
    email_from: payload.email,
    phone: payload.phone,
    description: descriptionParts.join('\n'),
  };

  if (!config.baseUrl.trim() || !config.apiKey.trim()) {
    return {
      ok: true,
      data: [2048],
      endpoint: '/json/2/crm.lead/create',
      mode: 'preview',
    };
  }

  return callOdoo20Json2<number[]>(config, 'crm.lead', 'create', {
    vals_list: [vals],
  });
}

export function getOdoo20HeaderQWebXml(): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<odoo>
  <template id="waters_website_header" inherit_id="website.layout" name="Waters Philippines Header">
    <xpath expr="//header[@id='top']" position="replace">
      <header id="top" data-name="Header" class="o_header_standard sticky-top bg-white border-bottom">
        <nav class="navbar navbar-expand-lg navbar-light bg-white py-2 shadow-sm">
          <div class="container">
            <a href="/" class="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
              <span class="fw-bold text-primary">Waters Philippines</span>
            </a>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#watersNavbar">
              <span class="navbar-toggler-icon"/>
            </button>

            <div class="collapse navbar-collapse" id="watersNavbar">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-2">
                <li class="nav-item"><a class="nav-link" href="/">Home</a></li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                    Waters Products
                  </a>
                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="/shop?category=bmp-noah">BMP 1000 Noah+</a></li>
                    <li><a class="dropdown-item" href="/shop?category=bio-mineral">Bio-Mineral Pot Series</a></li>
                    <li><a class="dropdown-item" href="/shop?category=filters">Filters &amp; Parts</a></li>
                  </ul>
                </li>
                <li class="nav-item"><a class="nav-link" href="/shop">Shop</a></li>
                <li class="nav-item"><a class="nav-link" href="/credit-application">Credit Application</a></li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                    Company
                  </a>
                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="/about-us">About Waters</a></li>
                    <li><a class="dropdown-item" href="/service-centers">Service Centers</a></li>
                  </ul>
                </li>
                <li class="nav-item"><a class="nav-link" href="/contactus">Contact us</a></li>
              </ul>

              <div class="d-flex align-items-center gap-2">
                <a href="/shop/cart" class="btn btn-light rounded-circle position-relative" aria-label="Cart">
                  <i class="fa fa-shopping-cart"/>
                  <sup t-esc="website_sale_order and website_sale_order.cart_quantity or 0"
                       class="badge rounded-pill bg-primary position-absolute top-0 start-100 translate-middle"/>
                </a>
                <button type="button" class="btn btn-light rounded-circle o_waters_search_btn" aria-label="Search">
                  <i class="fa fa-search"/>
                </button>
                <a t-if="website.user_id == user_id" href="/web/login" class="btn btn-outline-secondary">Sign in</a>
                <a t-else="" href="/my/home" class="btn btn-outline-secondary" t-esc="user_id.name"/>
                <a href="/contactus" class="btn btn-primary fw-semibold px-3">Contact Us</a>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </xpath>
  </template>
</odoo>`;
}

export function getOdoo20OwlHeaderJs(): string {
  return `/** @odoo-module **/
import { Component, useState } from "@odoo/owl";
import { rpc } from "@web/core/network/rpc";
import { registry } from "@web/core/registry";

export class WatersHeaderController extends Component {
    static template = "waters_website.WatersHeader";

    setup() {
        this.state = useState({
            searchQuery: "",
            cartCount: 0,
            products: [],
            loading: false,
        });
    }

    async onSearchProducts(ev) {
        this.state.searchQuery = ev.target.value;
        if (this.state.searchQuery.length < 2) {
            this.state.products = [];
            return;
        }
        this.state.loading = true;
        try {
            this.state.products = await rpc("/shop/products/autocomplete", {
                term: this.state.searchQuery,
                options: { displayImage: true, limit: 5 },
            });
        } finally {
            this.state.loading = false;
        }
    }

    async submitCreditApplication(formValues) {
        return await rpc("/website/form/crm.lead", {
            name: \`Credit Application: \${formValues.productModel}\`,
            contact_name: formValues.contactName,
            email_from: formValues.email,
            phone: formValues.phone,
            description: formValues.notes,
        });
    }
}

registry.category("public_components").add("waters_website.WatersHeader", WatersHeaderController);`;
}
