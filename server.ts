import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODULE_ROOT = path.resolve(
  __dirname,
  'odoo_20_module/waters_philippines_website'
);

const ODOO_MODULE_FILES: { id: string; label: string; relPath: string }[] = [
  { id: 'manifest', label: '__manifest__.py', relPath: '__manifest__.py' },
  {
    id: 'header',
    label: 'views/waters_header_templates.xml',
    relPath: 'views/waters_header_templates.xml',
  },
  {
    id: 'homepage',
    label: 'views/waters_homepage_templates.xml',
    relPath: 'views/waters_homepage_templates.xml',
  },
  {
    id: 'owl-xml',
    label: 'static/src/xml/waters_owl_templates.xml',
    relPath: 'static/src/xml/waters_owl_templates.xml',
  },
  {
    id: 'owl-js',
    label: 'static/src/js/waters_showcase.js',
    relPath: 'static/src/js/waters_showcase.js',
  },
  {
    id: 'scss',
    label: 'static/src/scss/waters_theme.scss',
    relPath: 'static/src/scss/waters_theme.scss',
  },
  {
    id: 'controller',
    label: 'controllers/main.py',
    relPath: 'controllers/main.py',
  },
];

interface OdooEnvConfig {
  baseUrl: string;
  database: string;
  apiKey: string;
}

function getOdooConfig(): OdooEnvConfig | null {
  const baseUrl = (process.env.ODOO_URL ?? '').trim().replace(/\/+$/, '');
  const apiKey = (process.env.ODOO_API_KEY ?? '').trim();
  const database = (process.env.ODOO_DB ?? '').trim();
  if (!baseUrl || !apiKey) return null;
  return { baseUrl, database, apiKey };
}

async function callOdoo20Json2<T>(
  cfg: OdooEnvConfig,
  model: string,
  method: string,
  params: Record<string, unknown>
): Promise<{ ok: boolean; data?: T; endpoint: string; error?: string }> {
  const endpoint = `${cfg.baseUrl}/json/2/${model}/${method}`;
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.apiKey}`,
    };
    if (cfg.database) {
      headers['X-Odoo-Database'] = cfg.database;
    }

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
    });

    if (!upstream.ok) {
      const text = await upstream.text();
      return {
        ok: false,
        endpoint,
        error: `Odoo 20 API error (${upstream.status}): ${text.slice(0, 180)}`,
      };
    }

    const data = (await upstream.json()) as T;
    return { ok: true, data, endpoint };
  } catch (err) {
    return {
      ok: false,
      endpoint,
      error: err instanceof Error ? err.message : 'Unable to reach Odoo 20 server.',
    };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/odoo/status', (_req: Request, res: Response) => {
    const cfg = getOdooConfig();
    if (!cfg) {
      res.json({ configured: false, host: null });
      return;
    }
    let host: string | null = null;
    try {
      host = new URL(cfg.baseUrl).host;
    } catch {
      host = null;
    }
    res.json({ configured: true, host });
  });

  app.get('/api/odoo/module-files', async (_req: Request, res: Response) => {
    try {
      const files = await Promise.all(
        ODOO_MODULE_FILES.map(async (entry) => {
          const fullPath = path.resolve(MODULE_ROOT, entry.relPath);
          const content = await fs.readFile(fullPath, 'utf-8');
          return { ...entry, content };
        })
      );
      res.json({ ok: true, files });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to load Odoo 20 module files.' });
    }
  });

  app.get('/api/odoo/catalog', async (_req: Request, res: Response) => {
    const cfg = getOdooConfig();
    if (!cfg) {
      res.json({
        ok: true,
        mode: 'preview',
        menus: [],
        products: [],
      });
      return;
    }

    const [menusRes, productsRes] = await Promise.all([
      callOdoo20Json2<Array<{ id: number; name: string; url: string }>>(
        cfg,
        'website.menu',
        'search_read',
        {
          domain: [['website_id', '!=', false]],
          fields: ['id', 'name', 'url'],
          order: 'sequence asc',
          limit: 12,
        }
      ),
      callOdoo20Json2<
        Array<{ id: number; name: string; list_price: number; default_code?: string | false }>
      >(cfg, 'product.template', 'search_read', {
        domain: [['website_published', '=', true]],
        fields: ['id', 'name', 'list_price', 'default_code'],
        limit: 12,
      }),
    ]);

    if (!menusRes.ok || !productsRes.ok) {
      res.status(502).json({
        ok: false,
        mode: 'live',
        error: menusRes.error ?? productsRes.error ?? 'Odoo 20 sync failed.',
      });
      return;
    }

    res.json({
      ok: true,
      mode: 'live',
      menus: menusRes.data ?? [],
      products: productsRes.data ?? [],
    });
  });

  app.post('/api/odoo/leads', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const contactName =
      typeof body.contactName === 'string' ? body.contactName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const productModel =
      typeof body.productModel === 'string' ? body.productModel.trim() : '';
    const monthlyInstallment =
      typeof body.monthlyInstallment === 'string'
        ? body.monthlyInstallment.trim()
        : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

    if (!contactName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone) {
      res.status(400).json({
        ok: false,
        error: 'Valid full name, email address, and mobile number are required.',
      });
      return;
    }

    const cfg = getOdooConfig();
    if (!cfg) {
      res.json({
        ok: true,
        mode: 'preview',
        leadId: Math.floor(1000 + Math.random() * 8999),
      });
      return;
    }

    const description = [
      productModel ? `Product: ${productModel}` : '',
      monthlyInstallment ? `Plan: ${monthlyInstallment}` : '',
      notes ? `Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const result = await callOdoo20Json2<number[]>(cfg, 'crm.lead', 'create', {
      vals_list: [
        {
          name: `Credit Application: ${productModel || 'Waters Bio-Mineral Pot'}`,
          contact_name: contactName,
          email_from: email,
          phone,
          description,
        },
      ],
    });

    if (!result.ok) {
      res.status(502).json({
        ok: false,
        mode: 'live',
        error: result.error ?? 'Failed to create CRM lead in Odoo 20.',
      });
      return;
    }

    res.json({
      ok: true,
      mode: 'live',
      leadId: result.data?.[0] ?? 0,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
