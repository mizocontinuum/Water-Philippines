import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Code2, Copy, CreditCard, RefreshCw, X } from 'lucide-react';
import {
  fetchOdoo20HeaderData,
  getOdoo20HeaderQWebXml,
  getOdoo20OwlHeaderJs,
  submitOdoo20Lead,
  type Odoo20Config,
  type Odoo20MenuItem,
  type Odoo20Product,
} from '../lib/odoo20';

export type Odoo20ModalMode = 'credit' | 'odoo20' | null;

interface Odoo20HeaderModalProps {
  mode: Odoo20ModalMode;
  onClose: () => void;
  odooConfig: Odoo20Config;
  onSaveConfig: (config: Odoo20Config) => void;
  onSyncMenus?: (menus: Odoo20MenuItem[], products: Odoo20Product[]) => void;
}

const NOAH_PLANS = [
  { model: 'BMP 1000 Noah+ (₱25,800)', monthly: '₱1,250/mo', downpayment: '₱1,888 downpayment' },
  { model: 'BMP 1100 Noah (₱28,800)', monthly: '₱1,420/mo', downpayment: '₱2,100 downpayment' },
  { model: 'BMP 2000 Noah+ (₱46,800)', monthly: '₱2,300/mo', downpayment: '₱3,500 downpayment' },
  { model: 'BMP 1100S H/C Noah Series (₱51,800)', monthly: '₱2,550/mo', downpayment: '₱3,900 downpayment' },
  { model: 'BMP 1100A H/C Noah Series (₱60,800)', monthly: '₱2,990/mo', downpayment: '₱4,500 downpayment' },
];

export function Odoo20HeaderModal({
  mode,
  onClose,
  odooConfig,
  onSaveConfig,
  onSyncMenus,
}: Odoo20HeaderModalProps) {
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(NOAH_PLANS[0].model);
  const [notes, setNotes] = useState('');
  const [creditError, setCreditError] = useState('');
  const [creditLoading, setCreditLoading] = useState(false);
  const [creditResult, setCreditResult] = useState<{
    leadId: number;
    endpoint: string;
    isPreview: boolean;
  } | null>(null);

  const [baseUrl, setBaseUrl] = useState(odooConfig.baseUrl);
  const [database, setDatabase] = useState(odooConfig.database);
  const [apiKey, setApiKey] = useState(odooConfig.apiKey);
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [codeTab, setCodeTab] = useState<'qweb' | 'owl'>('qweb');
  const [copiedCode, setCopiedCode] = useState(false);

  if (!mode) return null;

  const activePlanObj =
    NOAH_PLANS.find((p) => p.model === selectedPlan) ?? NOAH_PLANS[0];

  const handleCreditSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setCreditError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setCreditError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setCreditError('Please enter your mobile number.');
      return;
    }

    setCreditError('');
    setCreditLoading(true);

    const result = await submitOdoo20Lead(odooConfig, {
      name: `Credit Application: ${activePlanObj.model}`,
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      productModel: activePlanObj.model,
      monthlyInstallment: `${activePlanObj.monthly} (${activePlanObj.downpayment})`,
      notes: notes.trim(),
    });

    setCreditLoading(false);

    if (!result.ok) {
      setCreditError(result.error ?? 'Unable to submit to Odoo 20.');
      return;
    }

    setCreditResult({
      leadId: result.data?.[0] ?? 2048,
      endpoint: result.endpoint,
      isPreview: result.mode === 'preview',
    });
  };

  const handleSyncOdoo20 = async (e: FormEvent) => {
    e.preventDefault();
    const nextConfig = { baseUrl, database, apiKey };
    onSaveConfig(nextConfig);
    setSyncLoading(true);
    setSyncMessage(null);
    setSyncError(null);

    const { menus, products } = await fetchOdoo20HeaderData(nextConfig);
    setSyncLoading(false);

    if (!menus.ok) {
      setSyncError(menus.error ?? 'Could not connect to Odoo 20 JSON-2 endpoint.');
      return;
    }

    const menuItems = menus.data ?? [];
    const productItems = products.data ?? [];
    onSyncMenus?.(menuItems, productItems);
    setSyncMessage(
      `Synced ${menuItems.length} website.menu items and ${productItems.length} published products from Odoo 20.`
    );
  };

  const codeSnippet =
    codeTab === 'qweb' ? getOdoo20HeaderQWebXml() : getOdoo20OwlHeaderJs();

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="odoo20-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F5DBB]">
              {mode === 'credit'
                ? 'Waters Philippines · Installment Program'
                : 'Odoo 20 Website & JSON-2 API'}
            </p>
            <h3
              id="odoo20-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1E2A78]"
            >
              {mode === 'credit'
                ? 'Apply for Installment'
                : 'Odoo 20 Header Function & Export'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'credit' ? (
          creditResult ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <p className="font-display text-lg font-bold">
                  Installment Application Recorded
                </p>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                Reference CRM Lead <span className="tabular-nums font-semibold">#{creditResult.leadId}</span> for{' '}
                <span className="font-semibold">{activePlanObj.model}</span> ({activePlanObj.monthly}).
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {creditResult.isPreview
                  ? `Preview mode: configure your Odoo 20 URL & API key under Company → Odoo 20 Function to post live to ${creditResult.endpoint}.`
                  : `Submitted directly to ${creditResult.endpoint}.`}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCreditResult(null)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Submit Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#0F5DBB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B4B98] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreditSubmit} className="mt-6 grid gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Select System Plan
                </label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {NOAH_PLANS.map((plan) => {
                    const selected = selectedPlan === plan.model;
                    return (
                      <button
                        key={plan.model}
                        type="button"
                        onClick={() => setSelectedPlan(plan.model)}
                        className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#0F5DBB] bg-sky-50/70 text-[#1E2A78]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="block text-sm font-semibold">
                          {plan.model}
                        </span>
                        <span className="tabular-nums mt-1 block text-sm font-bold text-[#0F5DBB]">
                          {plan.monthly}
                        </span>
                        <span className="tabular-nums block text-xs text-slate-500">
                          {plan.downpayment}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="credit-name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="credit-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F5DBB] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="credit-phone"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="credit-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0917 000 0000"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#0F5DBB] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="credit-email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>
                <input
                  id="credit-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F5DBB] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="credit-notes"
                  className="block text-sm font-medium text-slate-700"
                >
                  Delivery City &amp; Preferred Schedule (Optional)
                </label>
                <textarea
                  id="credit-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Metro Manila / preferred call time..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F5DBB] focus:outline-none"
                />
              </div>

              {creditError && (
                <p className="text-sm font-medium text-rose-600">{creditError}</p>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <span className="text-xs text-slate-500">
                  Posts to Odoo 20 <code className="font-mono">/json/2/crm.lead/create</code>
                </span>
                <button
                  type="submit"
                  disabled={creditLoading}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F5DBB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4B98] disabled:opacity-60 cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  {creditLoading ? 'Submitting...' : 'Submit Credit Application'}
                </button>
              </div>
            </form>
          )
        ) : (
          <div className="mt-5 grid gap-6">
            <form
              onSubmit={handleSyncOdoo20}
              className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Connect Live Odoo 20 JSON-2 API
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder="https://company.odoo.com"
                  aria-label="Odoo 20 base URL"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5DBB] focus:outline-none"
                />
                <input
                  type="text"
                  value={database}
                  onChange={(e) => setDatabase(e.target.value)}
                  placeholder="Database name"
                  aria-label="Odoo 20 database name"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5DBB] focus:outline-none"
                />
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Bearer API Key"
                  aria-label="Odoo 20 API Key"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5DBB] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-500">
                  Uses <code className="font-mono">/json/2/website.menu/search_read</code> &amp;{' '}
                  <code className="font-mono">product.template</code>
                </span>
                <button
                  type="submit"
                  disabled={syncLoading}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5DBB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4B98] disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${syncLoading ? 'animate-spin' : ''}`} />
                  {syncLoading ? 'Syncing...' : 'Sync Menu & Products'}
                </button>
              </div>

              {syncMessage && (
                <p className="text-xs font-medium text-emerald-700">{syncMessage}</p>
              )}
              {syncError && (
                <p className="text-xs font-medium text-rose-600">{syncError}</p>
              )}
            </form>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setCodeTab('qweb')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      codeTab === 'qweb'
                        ? 'bg-white text-[#1E2A78] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Odoo 20 QWeb XML
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeTab('owl')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      codeTab === 'owl'
                        ? 'bg-white text-[#1E2A78] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Odoo 20 Owl JS
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Snippet
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                <div className="flex items-center gap-2 border-b border-slate-800 px-3.5 py-2 text-[11px] font-medium text-slate-400">
                  <Code2 className="h-3.5 w-3.5 text-sky-400" />
                  <span>
                    {codeTab === 'qweb'
                      ? 'views/waters_header_templates.xml'
                      : 'static/src/js/waters_header_controller.js'}
                  </span>
                </div>
                <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                  <code>{codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
