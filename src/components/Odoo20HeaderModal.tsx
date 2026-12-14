import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  CreditCard,
  RefreshCw,
  Server,
  X,
} from 'lucide-react';
import { WATERS_PRODUCTS, isValidEmail } from '../data/products';

export type Odoo20ModalMode = 'credit' | 'odoo20' | null;

export interface Odoo20SyncedMenu {
  id: number;
  name: string;
  url: string;
}

export interface Odoo20SyncedProduct {
  id: number;
  name: string;
  list_price: number;
  default_code?: string | false;
}

interface Odoo20ModuleFile {
  id: string;
  label: string;
  relPath: string;
  content: string;
}

interface Odoo20HeaderModalProps {
  mode: Odoo20ModalMode;
  onClose: () => void;
  onSyncMenus?: (menus: Odoo20SyncedMenu[], products: Odoo20SyncedProduct[]) => void;
}

export function Odoo20HeaderModal({
  mode,
  onClose,
  onSyncMenus,
}: Odoo20HeaderModalProps) {
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(WATERS_PRODUCTS[0].planLabel);
  const [notes, setNotes] = useState('');
  const [creditError, setCreditError] = useState('');
  const [creditLoading, setCreditLoading] = useState(false);
  const [creditResult, setCreditResult] = useState<{
    leadId: number;
    isPreview: boolean;
  } | null>(null);

  const [serverConfigured, setServerConfigured] = useState<boolean | null>(null);
  const [serverHost, setServerHost] = useState<string | null>(null);
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [moduleFiles, setModuleFiles] = useState<Odoo20ModuleFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string>('manifest');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (mode !== 'odoo20') return;
    let cancelled = false;

    fetch('/api/odoo/status')
      .then((r) => r.json())
      .then((data: { configured?: boolean; host?: string | null }) => {
        if (!cancelled) {
          setServerConfigured(Boolean(data.configured));
          setServerHost(data.host ?? null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setServerConfigured(false);
          setServerHost(null);
        }
      });

    if (moduleFiles.length === 0) {
      fetch('/api/odoo/module-files')
        .then((r) => r.json())
        .then((data: { ok?: boolean; files?: Odoo20ModuleFile[] }) => {
          if (!cancelled && data.ok && Array.isArray(data.files)) {
            setModuleFiles(data.files);
            if (data.files[0]) setActiveFileId(data.files[0].id);
          }
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, [mode, moduleFiles.length]);

  if (!mode) return null;

  const activePlanObj =
    WATERS_PRODUCTS.find((p) => p.planLabel === selectedPlan) ?? WATERS_PRODUCTS[0];
  const activeFile =
    moduleFiles.find((f) => f.id === activeFileId) ?? moduleFiles[0] ?? null;

  const handleCreditSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setCreditError('Please enter your full name.');
      return;
    }
    if (!isValidEmail(email)) {
      setCreditError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setCreditError('Please enter your mobile number.');
      return;
    }

    setCreditError('');
    setCreditLoading(true);

    try {
      const response = await fetch('/api/odoo/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName: contactName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          productModel: activePlanObj.planLabel,
          monthlyInstallment: `${activePlanObj.monthly} (${activePlanObj.downpayment})`,
          notes: notes.trim(),
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        mode?: 'live' | 'preview';
        leadId?: number;
        error?: string;
      };
      if (!response.ok || !data.ok) {
        setCreditError(data.error ?? 'Unable to submit credit application.');
        return;
      }
      setCreditResult({
        leadId: data.leadId ?? 2048,
        isPreview: data.mode !== 'live',
      });
    } catch {
      setCreditError('Network error submitting credit application.');
    } finally {
      setCreditLoading(false);
    }
  };

  const handleSyncCatalog = async () => {
    setSyncLoading(true);
    setSyncMessage(null);
    setSyncError(null);
    try {
      const response = await fetch('/api/odoo/catalog');
      const data = (await response.json()) as {
        ok?: boolean;
        mode?: 'live' | 'preview';
        menus?: Odoo20SyncedMenu[];
        products?: Odoo20SyncedProduct[];
        error?: string;
      };
      if (!response.ok || !data.ok) {
        setSyncError(data.error ?? 'Could not sync with Odoo 20.');
        return;
      }
      const menus = data.menus ?? [];
      const products = data.products ?? [];
      onSyncMenus?.(menus, products);
      setSyncMessage(
        data.mode === 'live'
          ? `Synced ${menus.length} website.menu items and ${products.length} published products from Odoo 20.`
          : 'Server is in preview mode. Set ODOO_URL, ODOO_DB, and ODOO_API_KEY on the server to sync live Odoo 20 records.'
      );
    } catch {
      setSyncError('Failed to reach server Odoo 20 proxy.');
    } finally {
      setSyncLoading(false);
    }
  };

  const handleCopyCode = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="odoo20-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F5DBB]">
              {mode === 'credit'
                ? 'Waters Philippines · Installment Program'
                : 'Odoo 20 Addon Module · waters_philippines_website'}
            </p>
            <h3
              id="odoo20-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1E2A78]"
            >
              {mode === 'credit'
                ? 'Apply for Installment'
                : 'Odoo 20 Website Module & Sync'}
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
                Reference CRM Lead{' '}
                <span className="tabular-nums font-semibold">#{creditResult.leadId}</span> for{' '}
                <span className="font-semibold">{activePlanObj.planLabel}</span> ({activePlanObj.monthly}).
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {creditResult.isPreview
                  ? 'Preview mode: configure ODOO_URL and ODOO_API_KEY on the server to forward leads directly to Odoo 20 CRM.'
                  : 'Submitted directly to your Odoo 20 CRM via /json/2/crm.lead/create.'}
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
                  {WATERS_PRODUCTS.map((plan) => {
                    const selected = selectedPlan === plan.planLabel;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlan(plan.planLabel)}
                        className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#0F5DBB] bg-sky-50/70 text-[#1E2A78]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="block text-sm font-semibold">
                          {plan.planLabel}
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
                  Routes securely via <code className="font-mono">/api/odoo/leads</code>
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
          <div className="mt-5 grid gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <Server className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0F5DBB]" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {serverConfigured
                      ? `Connected to Odoo 20 (${serverHost ?? 'configured'})`
                      : 'Odoo 20 Server Proxy Ready'}
                  </p>
                  <p className="text-xs text-slate-600">
                    {serverConfigured
                      ? 'Server-side JSON-2 API is active for CRM leads and catalog sync.'
                      : 'Set ODOO_URL, ODOO_DB, and ODOO_API_KEY in server environment variables to enable live Odoo 20 sync.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSyncCatalog}
                disabled={syncLoading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5DBB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4B98] disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${syncLoading ? 'animate-spin' : ''}`} />
                {syncLoading ? 'Syncing...' : 'Sync Odoo 20 Catalog'}
              </button>
            </div>

            {syncMessage && (
              <p className="text-xs font-medium text-emerald-700">{syncMessage}</p>
            )}
            {syncError && (
              <p className="text-xs font-medium text-rose-600">{syncError}</p>
            )}

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {moduleFiles.map((file) => (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        activeFile?.id === file.id
                          ? 'bg-white text-[#1E2A78] shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {file.label.split('/').pop()}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  disabled={!activeFile}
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
                      Copy File
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                <div className="flex items-center gap-2 border-b border-slate-800 px-3.5 py-2 text-[11px] font-medium text-slate-400">
                  <Code2 className="h-3.5 w-3.5 text-sky-400" />
                  <span>
                    odoo_20_module/waters_philippines_website/{activeFile?.relPath ?? ''}
                  </span>
                </div>
                <pre className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                  <code>{activeFile?.content ?? 'Loading module files...'}</code>
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
