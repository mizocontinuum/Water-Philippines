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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm dark:bg-black/80 sm:p-4"
    >
      <div className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl dark:border-white/15 dark:bg-[#0C1018] dark:text-slate-100 sm:p-6 lg:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#0B4DA2] dark:text-sky-400">
              {mode === 'credit'
                ? 'Waters Philippines · Installment Program'
                : 'Odoo 20 Addon Module · waters_philippines_website'}
            </p>
            <h3
              id="odoo20-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white"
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
            className="grid min-h-[40px] min-w-[40px] shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'credit' ? (
          creditResult ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-400/30 dark:bg-emerald-500/10">
              <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <p className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Installment Application Recorded
                </p>
              </div>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                Reference CRM Lead{' '}
                <span className="tabular-nums font-semibold text-slate-950 dark:text-white">
                  #{creditResult.leadId}
                </span>{' '}
                for <span className="font-semibold text-slate-950 dark:text-white">{activePlanObj.planLabel}</span> (
                {activePlanObj.monthly}).
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {creditResult.isPreview
                  ? 'Preview mode: configure ODOO_URL and ODOO_API_KEY on the server to forward leads directly to Odoo 20 CRM.'
                  : 'Submitted directly to your Odoo 20 CRM via /json/2/crm.lead/create.'}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCreditResult(null)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                >
                  Submit Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#0B4DA2] px-4 py-2 text-sm font-semibold text-white hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreditSubmit} className="mt-6 grid gap-4">
              <div>
                <label className="block text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300">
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
                            ? 'border-[#0B4DA2] bg-sky-50/90 text-slate-950 dark:border-sky-400/60 dark:bg-sky-400/10 dark:text-white'
                            : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300 dark:hover:border-white/25'
                        }`}
                      >
                        <span className="block text-sm font-semibold text-slate-950 dark:text-white">
                          {plan.planLabel}
                        </span>
                        <span className="tabular-nums mt-1 block text-sm font-bold text-[#0B4DA2] dark:text-sky-400">
                          {plan.monthly}
                        </span>
                        <span className="tabular-nums block text-xs text-slate-500 dark:text-slate-400">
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
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="credit-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="credit-phone"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="credit-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0917 000 0000"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 tabular-nums focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="credit-email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="credit-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                />
              </div>

              <div>
                <label
                  htmlFor="credit-notes"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Delivery City &amp; Preferred Schedule (Optional)
                </label>
                <textarea
                  id="credit-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Metro Manila / preferred call time..."
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                />
              </div>

              {creditError && (
                <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{creditError}</p>
              )}

              <div className="flex flex-col-reverse items-stretch gap-3 border-t border-slate-200 dark:border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-center text-xs text-slate-500 dark:text-slate-400 sm:text-left">
                  Routes securely via <code className="font-mono text-[#0B4DA2] dark:text-sky-400">/api/odoo/leads</code>
                </span>
                <button
                  type="submit"
                  disabled={creditLoading}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B4DA2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#093E85] disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  {creditLoading ? 'Submitting...' : 'Submit Credit Application'}
                </button>
              </div>
            </form>
          )
        ) : (
          <div className="mt-5 grid gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-start gap-3">
                <Server className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                <div>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {serverConfigured
                      ? `Connected to Odoo 20 (${serverHost ?? 'configured'})`
                      : 'Odoo 20 Server Proxy Ready'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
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
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#093E85] disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${syncLoading ? 'animate-spin' : ''}`} />
                {syncLoading ? 'Syncing...' : 'Sync Odoo 20 Catalog'}
              </button>
            </div>

            {syncMessage && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{syncMessage}</p>
            )}
            {syncError && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{syncError}</p>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-white/[0.04]">
                  {moduleFiles.map((file) => (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        activeFile?.id === file.id
                          ? 'bg-white text-slate-950 shadow-sm dark:bg-sky-400 dark:text-slate-950'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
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
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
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

              <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-white/10 dark:bg-[#06080D]">
                <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2 text-[11px] font-medium text-slate-400">
                  <Code2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span className="truncate">
                    odoo_20_module/waters_philippines_website/{activeFile?.relPath ?? ''}
                  </span>
                </div>
                <pre className="max-h-72 max-w-full overflow-auto p-3.5 font-mono text-xs leading-relaxed text-slate-200 sm:max-h-80 sm:p-4">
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
