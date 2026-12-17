import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Send,
  ShoppingBag,
} from 'lucide-react';
import {
  PH_PROVINCE_CITIES,
  PH_PROVINCES,
} from '../data/phLocations';
import {
  SELLER_OPTIONS,
  SHOP_CATALOG,
  isValidEmail,
  type ShopCategory,
} from '../data/products';
import {
  SearchableSelect,
  type SearchableSelectOption,
} from './SearchableSelect';
import { submitOdooLead } from '../utils/leads';
import { smoothScrollToTop } from '../utils/scroll';
import {
  STUDIO_EASE,
  fadeSwapMotionProps,
  pageEnterMotionProps,
  studioButtonMotionProps,
  studioTapProps,
} from '../utils/motion';

interface CashFormPageProps {
  onBackHome: () => void;
  onBrowseShop: (category?: ShopCategory) => void;
}

type CashPaymentType = 'Cash' | 'Card';

export function CashFormPage({ onBackHome, onBrowseShop }: CashFormPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const beamDriftY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const [paymentType, setPaymentType] = useState<CashPaymentType | ''>('');
  const [lastName, setLastName] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [middleName, setMiddleName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [province, setProvince] = useState<string>('METRO MANILA');
  const [city, setCity] = useState<string>('QUEZON CITY');
  const [customCity, setCustomCity] = useState<string>('');
  const [mobileNo, setMobileNo] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [productId, setProductId] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('1');
  const [additionalOrder, setAdditionalOrder] = useState<string>('');
  const [sellerName, setSellerName] = useState<string>('');
  const [sellerMobileNo, setSellerMobileNo] = useState<string>('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    leadId: number;
    isPreview: boolean;
    customerName: string;
    paymentType: string;
    productTitle: string;
    quantity: number;
    totalFormatted: string;
    sellerName: string;
    addressSummary: string;
  } | null>(null);

  const selectedProduct = useMemo(
    () => SHOP_CATALOG.find((p) => p.id === productId) ?? null,
    [productId]
  );

  const parsedQty = useMemo(() => {
    const n = Number.parseInt(quantity, 10);
    return Number.isFinite(n) && n >= 1 ? n : 1;
  }, [quantity]);

  const totalAmountPhp = useMemo(() => {
    if (!selectedProduct) return null;
    return selectedProduct.pricePhp * parsedQty;
  }, [selectedProduct, parsedQty]);

  const availableCities = useMemo(
    () => PH_PROVINCE_CITIES[province] ?? ['OTHER CITY'],
    [province]
  );

  const provinceOptions = useMemo<SearchableSelectOption[]>(
    () => PH_PROVINCES.map((p) => ({ value: p, label: p })),
    []
  );

  const cityOptions = useMemo<SearchableSelectOption[]>(() => {
    const list = availableCities.map((c) => ({ value: c, label: c }));
    if (!availableCities.includes('OTHER CITY')) {
      list.push({ value: 'OTHER CITY', label: 'OTHER CITY' });
    }
    return list;
  }, [availableCities]);

  const productOptions = useMemo<SearchableSelectOption[]>(
    () => [
      { value: '', label: '-Select-' },
      ...SHOP_CATALOG.map((item) => ({
        value: item.id,
        label: `${item.title} — ${item.priceLabel}`,
      })),
    ],
    []
  );

  const sellerOptions = useMemo<SearchableSelectOption[]>(
    () => SELLER_OPTIONS.map((s) => ({ value: s, label: s })),
    []
  );

  const handleProvinceChange = (nextProvince: string) => {
    setProvince(nextProvince);
    const nextCities = PH_PROVINCE_CITIES[nextProvince] ?? ['OTHER CITY'];
    setCity(nextCities[0] ?? 'OTHER CITY');
    if (nextCities[0] !== 'OTHER CITY') setCustomCity('');
  };

  const clearFieldError = (key: string) => {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const resetForm = () => {
    setPaymentType('');
    setLastName('');
    setFirstName('');
    setMiddleName('');
    setAddress('');
    setProvince('METRO MANILA');
    setCity('QUEZON CITY');
    setCustomCity('');
    setMobileNo('');
    setEmail('');
    setProductId('');
    setQuantity('1');
    setAdditionalOrder('');
    setSellerName('');
    setSellerMobileNo('');
    setFieldErrors({});
    setSubmitError('');
    setSubmittedReceipt(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const errors: Record<string, string> = {};
    if (!paymentType) errors.paymentType = 'Please choose Cash or Card.';
    if (!lastName.trim()) errors.lastName = 'Last Name is required.';
    if (!firstName.trim()) errors.firstName = 'First Name is required.';
    if (!address.trim()) errors.address = 'Address is required.';
    if (!province.trim()) errors.province = 'Province is required.';
    const resolvedCity = city === 'OTHER CITY' ? customCity.trim() : city.trim();
    if (!resolvedCity) errors.city = 'City / Municipality is required.';
    if (!mobileNo.trim()) errors.mobileNo = 'Mobile No is required.';
    if (!email.trim() || !isValidEmail(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!productId) errors.product = 'Please select a product.';
    const qtyNum = Number.parseInt(quantity, 10);
    if (!Number.isFinite(qtyNum) || qtyNum < 1) {
      errors.quantity = 'Quantity must be at least 1.';
    }
    if (!sellerName.trim()) errors.sellerName = 'Seller Name is required.';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstKey = Object.keys(errors)[0];
      const target = document.getElementById(`cash-field-${firstKey}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(' ');
    const addressSummary = [address.trim(), resolvedCity, province]
      .filter(Boolean)
      .join(', ');
    const computedTotal = selectedProduct
      ? `₱${(selectedProduct.pricePhp * qtyNum).toLocaleString('en-PH', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`
      : '';

    const notes = [
      `Order Channel: Cash/Card Form Online`,
      `Payment Type: ${paymentType}`,
      `Product: ${selectedProduct?.title ?? productId} (${selectedProduct?.priceLabel ?? ''})`,
      `Quantity: ${qtyNum}${computedTotal ? ` | Estimated Total: ${computedTotal}` : ''}`,
      `Customer Address: ${addressSummary}`,
      `Seller Name: ${sellerName.trim()}`,
      sellerMobileNo.trim() ? `Seller Mobile No: ${sellerMobileNo.trim()}` : '',
      additionalOrder.trim()
        ? `Additional Order or Instruction: ${additionalOrder.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const result = await submitOdooLead(
        {
          contactName: fullName,
          email: email.trim(),
          phone: mobileNo.trim(),
          productModel: selectedProduct
            ? `${selectedProduct.title} × ${qtyNum}`
            : `${productId} × ${qtyNum}`,
          monthlyInstallment: `${paymentType} Purchase · ${computedTotal || 'Direct Order'}`,
          notes,
        },
        3012
      );

      if (!result.ok) {
        setSubmitError(
          result.error ?? 'Unable to submit Cash/Card form. Please try again.'
        );
        return;
      }

      setSubmittedReceipt({
        leadId: result.leadId,
        isPreview: result.isPreview,
        customerName: fullName,
        paymentType,
        productTitle: selectedProduct?.title ?? productId,
        quantity: qtyNum,
        totalFormatted: computedTotal || selectedProduct?.priceLabel || '',
        sellerName: sellerName.trim(),
        addressSummary,
      });
      smoothScrollToTop(false);
    } catch {
      setSubmitError('Network error submitting your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-slate-200/95 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0D131F] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-[#101829]';

  const labelBase =
    'block text-[13.5px] font-medium text-slate-800 dark:text-slate-200';

  const errorBorder = 'border-rose-500 dark:border-rose-400';

  return (
    <section
      ref={sectionRef}
      id="cash-form-page"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EAF3FF] via-[#F7FAFF] to-[#FFFFFF] pb-20 pt-6 text-slate-900 dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] dark:text-slate-100 sm:pt-8"
    >
      {/* Higgsfield-Inspired Studio Light Beams & Architectural Grid */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: beamDriftY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <div className="grid-tex absolute inset-0 opacity-55 dark:opacity-85" />
        <div className="studio-beam-sky absolute -left-24 -top-28 h-[560px] w-96 -rotate-18" />
        <div className="studio-beam-soft absolute left-1/3 -top-32 h-[580px] w-88 -rotate-18" />
        <div className="studio-beam-cyan absolute -right-12 -top-24 h-[560px] w-96 -rotate-18" />
        <div className="aurora-mid opacity-85" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Studio Context Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-white/10">
          <motion.button
            type="button"
            {...studioTapProps(prefersReducedMotion)}
            onClick={onBackHome}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#0B4DA2] transition-colors hover:text-[#083B7E] dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </motion.button>

          <p className="tabular-nums text-[12px] font-medium text-slate-500 dark:text-slate-400">
            Waters Direct Order &middot; Cash &amp; Card Form
          </p>
        </div>

        {/* Page Header */}
        <motion.div
          {...pageEnterMotionProps(prefersReducedMotion)}
          className="mb-8 flex flex-col gap-5 border-b border-slate-200/80 pb-6 pt-6 dark:border-white/10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[13px] font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
              Waters Direct Order &middot; Cash &amp; Card Form
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Cash/Card Form Online
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Help us credit the sale properly by indicating the name of your seller. Thank you!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AnimatePresence initial={false}>
              {selectedProduct && totalAmountPhp !== null && (
                <motion.div
                  key="cash-selected-summary"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96, y: 4 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 4 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: STUDIO_EASE,
                  }}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-2xs dark:border-white/12 dark:bg-[#0D131F]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EDF5FF] p-1 dark:bg-[#11192A]">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.title}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {selectedProduct.title} × {parsedQty}
                    </p>
                    <p className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      Total:{' '}
                      <span className="font-semibold text-[#0B4DA2] dark:text-sky-400">
                        ₱
                        {totalAmountPhp.toLocaleString('en-PH', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              {...studioTapProps(prefersReducedMotion)}
              onClick={() => onBrowseShop('All Products')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Browse Shop</span>
            </motion.button>
          </div>
        </motion.div>

        {submittedReceipt ? (
            <motion.div
              key="cash-receipt"
              {...fadeSwapMotionProps(prefersReducedMotion)}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 p-6 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-8"
            >
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex items-center gap-3.5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                  Cash/Card Form Submitted · Reference #{submittedReceipt.leadId}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  Thank you, {submittedReceipt.customerName}
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              {submittedReceipt.isPreview
                ? 'Your Cash/Card order details have been validated and recorded in preview mode. Once connected to your live Odoo 20 CRM credentials, submissions forward directly to our sales team.'
                : 'Your order details have been submitted to Waters Philippines via Odoo 20 CRM for processing.'}
            </p>

            <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white p-4 dark:bg-[#0D131F]">
                <p className="text-xs text-slate-500 dark:text-slate-400">Product &amp; Qty</p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {submittedReceipt.productTitle} × {submittedReceipt.quantity}
                </p>
                {submittedReceipt.totalFormatted && (
                  <p className="tabular-nums text-xs text-[#0B4DA2] dark:text-sky-400">
                    {submittedReceipt.totalFormatted}
                  </p>
                )}
              </div>
              <div className="bg-white p-4 dark:bg-[#0D131F]">
                <p className="text-xs text-slate-500 dark:text-slate-400">Payment Type</p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {submittedReceipt.paymentType}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Seller: {submittedReceipt.sellerName}
                </p>
              </div>
              <div className="bg-white p-4 dark:bg-[#0D131F] sm:col-span-2 lg:col-span-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">Delivery Address</p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {submittedReceipt.addressSummary}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                {...studioTapProps(prefersReducedMotion)}
                onClick={resetForm}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                Submit Another Order
              </motion.button>
              <motion.button
                type="button"
                {...studioButtonMotionProps(prefersReducedMotion)}
                onClick={onBackHome}
                className="studio-btn-glint inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.5)] transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
              >
                Return to Home
              </motion.button>
            </div>
            <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          ) : (
            <motion.form
              key="cash-form"
              onSubmit={handleSubmit}
              noValidate
              {...fadeSwapMotionProps(prefersReducedMotion)}
              className="space-y-6"
            >
            <AnimatePresence initial={false}>
              {submitError && (
                <motion.div
                  key="cash-submit-error"
                  role="alert"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -6, height: 0 }
                  }
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4, height: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: STUDIO_EASE,
                  }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                    {submitError}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 p-5 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-7">
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="mb-5 border-b border-slate-200/80 pb-4 dark:border-white/10">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  01 &middot; Cash / Card Order Details
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Fields marked with <span className="text-rose-500">*</span> are required.
                </p>
              </div>
              <div className="space-y-5">
                {/* Payment Type */}
                <div
                  id="cash-field-paymentType"
                  className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[200px_1fr]"
                >
                  <span className={labelBase}>
                    Payment Type <span className="text-rose-600 dark:text-rose-400">*</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-8 sm:gap-16">
                    {(['Cash', 'Card'] as const).map((option) => (
                      <motion.label
                        key={option}
                        {...studioTapProps(prefersReducedMotion)}
                        className="inline-flex min-h-[28px] cursor-pointer items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                      >
                        <input
                          type="radio"
                          name="cashPaymentType"
                          value={option}
                          checked={paymentType === option}
                          onChange={() => {
                            setPaymentType(option);
                            clearFieldError('paymentType');
                          }}
                          className="h-4 w-4 accent-[#0B4DA2] dark:accent-sky-400 cursor-pointer"
                        />
                        <span>{option}</span>
                      </motion.label>
                    ))}
                  </div>
                  {fieldErrors.paymentType && (
                    <p className="text-xs font-medium text-rose-600 dark:text-rose-400 sm:col-start-2">
                      {fieldErrors.paymentType}
                    </p>
                  )}
                </div>

                {/* Row: Last Name, First Name, Middle Name */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div id="cash-field-lastName">
                    <label htmlFor="cash-last-name" className={labelBase}>
                      Last Name <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="cash-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        clearFieldError('lastName');
                      }}
                      placeholder="PHILIPPINES"
                      className={`${inputBase} ${fieldErrors.lastName ? errorBorder : ''}`}
                    />
                    {fieldErrors.lastName && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.lastName}
                      </p>
                    )}
                  </div>

                  <div id="cash-field-firstName">
                    <label htmlFor="cash-first-name" className={labelBase}>
                      First Name <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="cash-first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        clearFieldError('firstName');
                      }}
                      placeholder="WATERS"
                      className={`${inputBase} ${fieldErrors.firstName ? errorBorder : ''}`}
                    />
                    {fieldErrors.firstName && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cash-middle-name" className={labelBase}>
                      Middle Name
                    </label>
                    <input
                      id="cash-middle-name"
                      type="text"
                      value={middleName}
                      onChange={(e) => setMiddleName(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Address */}
                <div id="cash-field-address">
                  <label htmlFor="cash-address" className={labelBase}>
                    Address <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <input
                    id="cash-address"
                    type="text"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      clearFieldError('address');
                    }}
                    placeholder="14 ILANG ILANG"
                    className={`${inputBase} ${fieldErrors.address ? errorBorder : ''}`}
                  />
                  {fieldErrors.address && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.address}
                    </p>
                  )}
                </div>

                {/* Row: Province, City / Municipality */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div id="cash-field-province">
                    <label htmlFor="cash-province" className={labelBase}>
                      Province <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <SearchableSelect
                      id="cash-province"
                      value={province}
                      onChange={(val) => {
                        handleProvinceChange(val);
                        clearFieldError('province');
                      }}
                      options={provinceOptions}
                      hasError={Boolean(fieldErrors.province)}
                      ariaLabel="Province"
                    />
                    {fieldErrors.province && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.province}
                      </p>
                    )}
                  </div>

                  <div id="cash-field-city">
                    <label htmlFor="cash-city" className={labelBase}>
                      City / Municipality{' '}
                      <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <SearchableSelect
                      id="cash-city"
                      value={city}
                      onChange={(val) => {
                        setCity(val);
                        if (val !== 'OTHER CITY') setCustomCity('');
                        clearFieldError('city');
                      }}
                      options={cityOptions}
                      hasError={Boolean(fieldErrors.city)}
                      ariaLabel="City / Municipality"
                    />
                    <AnimatePresence initial={false}>
                      {city === 'OTHER CITY' && (
                        <motion.div
                          key="cash-other-city"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: -4, height: 0 }
                          }
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -4, height: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.2,
                            ease: STUDIO_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <input
                            type="text"
                            value={customCity}
                            onChange={(e) => {
                              setCustomCity(e.target.value);
                              clearFieldError('city');
                            }}
                            placeholder="Enter city / municipality"
                            className={inputBase}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {fieldErrors.city && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.city}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: Mobile No, Email */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div id="cash-field-mobileNo">
                    <label htmlFor="cash-mobile" className={labelBase}>
                      Mobile No <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="cash-mobile"
                      type="tel"
                      value={mobileNo}
                      onChange={(e) => {
                        setMobileNo(e.target.value);
                        clearFieldError('mobileNo');
                      }}
                      placeholder="+63 911 111 1111"
                      className={`${inputBase} tabular-nums ${fieldErrors.mobileNo ? errorBorder : ''}`}
                    />
                    {fieldErrors.mobileNo && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.mobileNo}
                      </p>
                    )}
                  </div>

                  <div id="cash-field-email">
                    <label htmlFor="cash-email" className={labelBase}>
                      Email <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="cash-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      placeholder="info@waters.com.ph"
                      className={`${inputBase} ${fieldErrors.email ? errorBorder : ''}`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: Product, Quantity */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div id="cash-field-product">
                    <label htmlFor="cash-product" className={labelBase}>
                      Product <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <SearchableSelect
                      id="cash-product"
                      value={productId}
                      onChange={(val) => {
                        setProductId(val);
                        clearFieldError('product');
                      }}
                      options={productOptions}
                      placeholder="-Select-"
                      searchable={false}
                      hasError={Boolean(fieldErrors.product)}
                      ariaLabel="Product"
                    />
                    {fieldErrors.product && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.product}
                      </p>
                    )}
                  </div>

                  <div id="cash-field-quantity">
                    <label htmlFor="cash-quantity" className={labelBase}>
                      Quantity <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="cash-quantity"
                      type="number"
                      min={1}
                      max={99}
                      value={quantity}
                      onChange={(e) => {
                        setQuantity(e.target.value);
                        clearFieldError('quantity');
                      }}
                      className={`${inputBase} tabular-nums ${fieldErrors.quantity ? errorBorder : ''}`}
                    />
                    {fieldErrors.quantity && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.quantity}
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Order or Instruction */}
                <div>
                  <label htmlFor="cash-additional-order" className={labelBase}>
                    Additional Order or Instruction
                  </label>
                  <textarea
                    id="cash-additional-order"
                    rows={4}
                    value={additionalOrder}
                    onChange={(e) => setAdditionalOrder(e.target.value)}
                    className={inputBase}
                  />
                </div>

                {/* Row: Seller Name, Seller Mobile No */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div id="cash-field-sellerName">
                    <label htmlFor="cash-seller-name" className={labelBase}>
                      Seller Name <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <SearchableSelect
                      id="cash-seller-name"
                      value={sellerName}
                      onChange={(val) => {
                        setSellerName(val);
                        clearFieldError('sellerName');
                      }}
                      options={sellerOptions}
                      placeholder="Select Seller Name"
                      minSearchLength={2}
                      minSearchMessage="Please enter 2 or more characters"
                      allowCustomValue
                      allowClear
                      hasError={Boolean(fieldErrors.sellerName)}
                      ariaLabel="Seller Name"
                    />
                    {fieldErrors.sellerName && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.sellerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cash-seller-mobile" className={labelBase}>
                      Seller Mobile No
                    </label>
                    <input
                      id="cash-seller-mobile"
                      type="tel"
                      value={sellerMobileNo}
                      onChange={(e) => setSellerMobileNo(e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="flex flex-col items-stretch justify-end border-t border-slate-200/80 pt-5 dark:border-white/10 sm:flex-row">
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    {...studioButtonMotionProps(prefersReducedMotion)}
                    className="studio-btn-glint inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.5)] transition-colors hover:bg-[#083B7E] disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit'}</span>
                  </motion.button>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </div>
            </motion.form>
          )}
      </div>
    </section>
  );
}
