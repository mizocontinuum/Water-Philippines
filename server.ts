import 'dotenv/config';
import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const ODOO_TIMEOUT_MS = 10_000;

interface OdooEnvConfig {
  baseUrl: string;
  database: string;
  apiKey: string;
}

function getOdooConfig(): OdooEnvConfig | null {
  const rawUrl = (process.env.ODOO_URL ?? '').trim().replace(/\/+$/, '');
  const apiKey = (process.env.ODOO_API_KEY ?? '').trim();
  const database = (process.env.ODOO_DB ?? '').trim();
  if (!rawUrl || !apiKey) return null;

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return { baseUrl: parsed.toString().replace(/\/+$/, ''), database, apiKey };
  } catch {
    return null;
  }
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
      signal: AbortSignal.timeout(ODOO_TIMEOUT_MS),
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
    if (
      err instanceof Error &&
      (err.name === 'TimeoutError' || err.name === 'AbortError')
    ) {
      return {
        ok: false,
        endpoint,
        error: 'Request to Odoo 20 server timed out.',
      };
    }
    return {
      ok: false,
      endpoint,
      error: err instanceof Error ? err.message : 'Unable to reach Odoo 20 server.',
    };
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '256kb' }));
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
      res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
      return;
    }
    next(err);
  });

  app.post('/api/odoo/leads', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const contactName =
      typeof body.contactName === 'string'
        ? body.contactName.trim().slice(0, 160)
        : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const phone =
      typeof body.phone === 'string' ? body.phone.trim().slice(0, 60) : '';
    const productModel =
      typeof body.productModel === 'string'
        ? body.productModel.trim().slice(0, 200)
        : '';
    const monthlyInstallment =
      typeof body.monthlyInstallment === 'string'
        ? body.monthlyInstallment.trim().slice(0, 200)
        : '';
    const notes =
      typeof body.notes === 'string' ? body.notes.trim().slice(0, 8000) : '';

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

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: {
          server: httpServer,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
