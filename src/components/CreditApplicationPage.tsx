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
  FileCheck2,
  Send,
  ShoppingBag,
  Upload,
  X,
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
import { DatePickerField } from './DatePickerField';
import {
  SearchableSelect,
  type SearchableSelectOption,
} from './SearchableSelect';
import { TimePickerField } from './TimePickerField';
import { submitOdooLead } from '../utils/leads';
import { smoothScrollToTop } from '../utils/scroll';
import {
  STUDIO_EASE,
  fadeSwapMotionProps,
  inViewRevealProps,
  pageEnterMotionProps,
  studioButtonMotionProps,
  studioIconTapProps,
  studioTapProps,
} from '../utils/motion';

interface CreditApplicationPageProps {
  initialProductId?: string | null;
  onBackHome: () => void;
  onBrowseShop: (category?: ShopCategory) => void;
}

type CreditType = 'Leasing' | 'Installment';
type PaymentMode = 'With Check (with PDC)' | 'Without Check';
type HomeStatus = 'Own House' | 'Living with relatives' | 'Renting';
type IncomeSourceKey = 'allotment' | 'employed' | 'business';

interface RequirementFileState {
  file: File | null;
}

const PAYMENT_TERMS_OPTIONS = [
  '2 Months',
  '3 Months',
  '5 Months',
  '6 Months',
  '12 Months',
  '18 Months',
  '24 Months',
  '30 Months',
  '36 Months',
  '40 Months',
];

const MARITAL_STATUS_OPTIONS = ['Single', 'Married', 'Widowed', 'Separated'];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function parseMonths(term: string): number {
  const num = Number.parseInt(term, 10);
  return Number.isFinite(num) && num > 0 ? num : 2;
}

export function CreditApplicationPage({
  initialProductId,
  onBackHome,
  onBrowseShop,
}: CreditApplicationPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const beamDriftY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const allCreditItems = SHOP_CATALOG;

  // Basic Information
  const [creditProductId, setCreditProductId] = useState<string>(() => {
    if (initialProductId && allCreditItems.some((i) => i.id === initialProductId)) {
      return initialProductId;
    }
    return '';
  });
  const [creditType, setCreditType] = useState<CreditType | ''>('');
  const [paymentMode, setPaymentMode] = useState<PaymentMode | ''>('');
  const [paymentTerms, setPaymentTerms] = useState<string>('2 Months');
  const [bestTimeToCall, setBestTimeToCall] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [sellerName, setSellerName] = useState<string>('');

  const [lastName, setLastName] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [middleName, setMiddleName] = useState<string>('');
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [citizenship, setCitizenship] = useState<string>('FILIPINO');
  const [gender, setGender] = useState<string>('Male');
  const [email, setEmail] = useState<string>('');
  const [contactNo, setContactNo] = useState<string>('');
  const [messengerViber, setMessengerViber] = useState<string>('');
  const [homeStatus, setHomeStatus] = useState<HomeStatus | ''>('');
  const [addressStreet, setAddressStreet] = useState<string>('');
  const [barangay, setBarangay] = useState<string>('');
  const [province, setProvince] = useState<string>('METRO MANILA');
  const [city, setCity] = useState<string>('QUEZON CITY');
  const [customCity, setCustomCity] = useState<string>('');
  const [country, setCountry] = useState<string>('Philippines');
  const [zipCode, setZipCode] = useState<string>('');
  const [lengthOfStay, setLengthOfStay] = useState<string>('');
  const [maritalStatus, setMaritalStatus] = useState<string>('');
  const [dependents, setDependents] = useState<string>('');

  // Employment Information
  const [incomeSources, setIncomeSources] = useState<Record<IncomeSourceKey, boolean>>({
    allotment: false,
    employed: false,
    business: false,
  });
  const [companyName, setCompanyName] = useState<string>('');
  const [companyAddress, setCompanyAddress] = useState<string>('');
  const [jobPosition, setJobPosition] = useState<string>('');
  const [lengthOfService, setLengthOfService] = useState<string>('');
  const [workPhone, setWorkPhone] = useState<string>('');
  const [monthlyIncome, setMonthlyIncome] = useState<string>('');

  // Requirements
  const [proofId, setProofId] = useState<RequirementFileState>({ file: null });
  const [proofBilling, setProofBilling] = useState<RequirementFileState>({ file: null });
  const [proofIncome, setProofIncome] = useState<RequirementFileState>({ file: null });
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Validation & submission state
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    leadId: number;
    isPreview: boolean;
    applicantName: string;
    productTitle: string;
    priceLabel: string;
    creditType: string;
    paymentMode: string;
    paymentTerms: string;
    deliveryDate: string;
    addressSummary: string;
    attachments: string[];
  } | null>(null);

  const selectedProduct = useMemo(
    () => allCreditItems.find((p) => p.id === creditProductId) ?? null,
    [allCreditItems, creditProductId]
  );

  const availableCities = useMemo(
    () => PH_PROVINCE_CITIES[province] ?? ['OTHER CITY'],
    [province]
  );

  const creditProductOptions = useMemo<SearchableSelectOption[]>(
    () => [
      { value: '', label: '-Select-' },
      ...SHOP_CATALOG.map((item) => ({
        value: item.id,
        label: `${item.title} — ${item.priceLabel}`,
      })),
    ],
    []
  );

  const paymentTermsOptions = useMemo<SearchableSelectOption[]>(
    () => PAYMENT_TERMS_OPTIONS.map((t) => ({ value: t, label: t })),
    []
  );

  const sellerOptions = useMemo<SearchableSelectOption[]>(
    () => SELLER_OPTIONS.map((s) => ({ value: s, label: s })),
    []
  );

  const genderOptions = useMemo<SearchableSelectOption[]>(
    () => [
      { value: 'Male', label: 'Male' },
      { value: 'Female', label: 'Female' },
      { value: 'Prefer not to say', label: 'Prefer not to say' },
    ],
    []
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

  const countryOptions = useMemo<SearchableSelectOption[]>(
    () => [{ value: 'Philippines', label: 'Philippines' }],
    []
  );

  const maritalStatusOptions = useMemo<SearchableSelectOption[]>(
    () => MARITAL_STATUS_OPTIONS.map((m) => ({ value: m, label: m })),
    []
  );

  const estimatedMonthly = useMemo(() => {
    if (!selectedProduct) return null;
    const months = parseMonths(paymentTerms);
    return selectedProduct.pricePhp / months;
  }, [selectedProduct, paymentTerms]);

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

  const toggleIncomeSource = (key: IncomeSourceKey) => {
    setIncomeSources((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetForm = () => {
    setCreditProductId('');
    setCreditType('');
    setPaymentMode('');
    setPaymentTerms('2 Months');
    setBestTimeToCall('');
    setDeliveryDate('');
    setSellerName('');
    setLastName('');
    setFirstName('');
    setMiddleName('');
    setDateOfBirth('');
    setCitizenship('FILIPINO');
    setGender('Male');
    setEmail('');
    setContactNo('');
    setMessengerViber('');
    setHomeStatus('');
    setAddressStreet('');
    setBarangay('');
    setProvince('METRO MANILA');
    setCity('QUEZON CITY');
    setCustomCity('');
    setCountry('Philippines');
    setZipCode('');
    setLengthOfStay('');
    setMaritalStatus('');
    setDependents('');
    setIncomeSources({ allotment: false, employed: false, business: false });
    setCompanyName('');
    setCompanyAddress('');
    setJobPosition('');
    setLengthOfService('');
    setWorkPhone('');
    setMonthlyIncome('');
    setProofId({ file: null });
    setProofBilling({ file: null });
    setProofIncome({ file: null });
    Object.values(fileInputRefs.current).forEach((el) => {
      if (el) el.value = '';
    });
    setFieldErrors({});
    setSubmitError('');
    setSubmittedReceipt(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!creditProductId) errors.creditProduct = 'Please select a credit product.';
    if (!creditType) errors.creditType = 'Please select Leasing or Installment.';
    if (!paymentMode) errors.paymentMode = 'Please select a payment mode.';
    if (!paymentTerms) errors.paymentTerms = 'Please select payment terms.';
    if (!sellerName.trim()) {
      errors.sellerName = 'Please select a seller name.';
    }
    if (!lastName.trim()) errors.lastName = 'Last name is required.';
    if (!firstName.trim()) errors.firstName = 'First name is required.';
    if (!dateOfBirth) errors.dateOfBirth = 'Date of birth is required.';
    if (!gender) errors.gender = 'Gender is required.';
    if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!messengerViber.trim()) errors.messengerViber = 'Messenger or Viber handle/number is required.';
    if (!addressStreet.trim()) errors.addressStreet = 'Street address is required.';
    if (!barangay.trim()) errors.barangay = 'Barangay is required.';
    if (!maritalStatus) errors.maritalStatus = 'Marital status is required.';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Please complete all required fields marked with * before submitting.');
      const firstKey = Object.keys(errors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    setSubmitting(true);

    const resolvedSeller = sellerName.trim();
    const resolvedCity = city === 'OTHER CITY' && customCity.trim() ? customCity.trim() : city;
    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(' ');

    const activeSources = [
      incomeSources.allotment ? 'Allotment / Remittance' : '',
      incomeSources.employed ? 'Employed' : '',
      incomeSources.business ? 'Business' : '',
    ].filter(Boolean);

    const attachedDocs = [
      proofId.file ? `Proof of ID: ${proofId.file.name} (${formatFileSize(proofId.file.size)})` : '',
      proofBilling.file ? `Proof of Billing: ${proofBilling.file.name} (${formatFileSize(proofBilling.file.size)})` : '',
      proofIncome.file ? `Proof of Income: ${proofIncome.file.name} (${formatFileSize(proofIncome.file.size)})` : '',
    ].filter(Boolean);

    const addressSummary = [
      addressStreet.trim(),
      barangay.trim(),
      resolvedCity,
      province,
      zipCode.trim(),
      country,
    ]
      .filter(Boolean)
      .join(', ');

    const detailedNotes = [
      `Application Type: ${creditType}`,
      `Payment Mode: ${paymentMode}`,
      `Payment Terms: ${paymentTerms}`,
      bestTimeToCall ? `Best Time to Call: ${bestTimeToCall}` : '',
      deliveryDate ? `Requesting Delivery Date: ${deliveryDate}` : '',
      `Seller Name: ${resolvedSeller}`,
      `DOB: ${dateOfBirth} | Citizenship: ${citizenship.trim() || 'FILIPINO'} | Gender: ${gender}`,
      `Marital Status: ${maritalStatus}${dependents ? ` | Dependents: ${dependents}` : ''}`,
      `Contact No: ${contactNo.trim() || 'Not provided'} | Messenger/Viber: ${messengerViber.trim()}`,
      homeStatus ? `Home Status: ${homeStatus}${lengthOfStay.trim() ? ` (${lengthOfStay.trim()})` : ''}` : '',
      `Address: ${addressSummary}`,
      activeSources.length > 0 ? `Source of Income: ${activeSources.join(', ')}` : '',
      companyName.trim() ? `Company Name: ${companyName.trim()}` : '',
      companyAddress.trim() ? `Company Address: ${companyAddress.trim()}` : '',
      jobPosition.trim() ? `Job Position: ${jobPosition.trim()}` : '',
      lengthOfService.trim() ? `Length of Service: ${lengthOfService.trim()}` : '',
      workPhone.trim() ? `Work Phone: ${workPhone.trim()}` : '',
      monthlyIncome.trim() ? `Monthly Income: ${monthlyIncome.trim()}` : '',
      attachedDocs.length > 0 ? `Requirements Attached: ${attachedDocs.join(' | ')}` : 'Requirements Attached: None',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const result = await submitOdooLead(
        {
          contactName: fullName,
          email: email.trim(),
          phone: contactNo.trim() || messengerViber.trim(),
          productModel: selectedProduct
            ? `${selectedProduct.title} (${selectedProduct.priceLabel})`
            : creditProductId,
          monthlyInstallment: `${creditType} · ${paymentMode} · ${paymentTerms}`,
          notes: detailedNotes,
        },
        2048
      );

      if (!result.ok) {
        setSubmitError(result.error ?? 'Unable to submit credit application. Please try again.');
        return;
      }

      setSubmittedReceipt({
        leadId: result.leadId,
        isPreview: result.isPreview,
        applicantName: fullName,
        productTitle: selectedProduct?.title ?? 'Waters System',
        priceLabel: selectedProduct?.priceLabel ?? '',
        creditType,
        paymentMode,
        paymentTerms,
        deliveryDate: deliveryDate || 'To be scheduled',
        addressSummary,
        attachments: attachedDocs,
      });
      smoothScrollToTop(false);
    } catch {
      setSubmitError('Network error submitting credit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-slate-200/95 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0D131F] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-[#101829]';

  const mutedInputBase =
    'mt-1.5 w-full rounded-xl border border-slate-200/95 bg-slate-100/90 px-3.5 py-2.5 text-sm font-medium text-slate-700 placeholder:text-slate-400 transition-colors focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200 dark:focus:border-sky-400 dark:focus:bg-[#0D131F]';

  const labelBase =
    'block text-[13.5px] font-medium text-slate-800 dark:text-slate-200';

  const errorBorder = 'border-rose-500 dark:border-rose-400';

  return (
    <section
      ref={sectionRef}
      id="credit-application-page"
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
            Waters Financing &middot; Leasing &amp; Installment Application
          </p>
        </div>

        {/* Page Header */}
        <motion.div
          {...pageEnterMotionProps(prefersReducedMotion)}
          className="mb-8 flex flex-col gap-5 border-b border-slate-200/80 pb-6 pt-6 dark:border-white/10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[13px] font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
              Waters Financing &middot; Leasing &amp; Installment
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Credit Application
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Complete the leasing or installment application below with your contact, residency, employment details, and supporting documents for review by Waters Philippines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AnimatePresence initial={false}>
              {selectedProduct && estimatedMonthly !== null && (
                <motion.div
                  key="credit-selected-summary"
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
                      {selectedProduct.title}
                    </p>
                    <p className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      {selectedProduct.priceLabel} · Est.{' '}
                      <span className="font-semibold text-[#0B4DA2] dark:text-sky-400">
                        ₱{Math.round(estimatedMonthly).toLocaleString('en-PH')}/mo
                      </span>{' '}
                      ({paymentTerms})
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
              key="credit-receipt"
              {...fadeSwapMotionProps(prefersReducedMotion)}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-8"
            >
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                    Credit Application Submitted · Reference #{submittedReceipt.leadId}
                  </p>
                  <h2 className="mt-0.5 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    Thank you, {submittedReceipt.applicantName}
                  </h2>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              {submittedReceipt.isPreview
                ? 'Your application details have been validated and recorded in preview mode. Once connected to your live Odoo 20 CRM credentials, submissions forward straight to the credit evaluation pipeline.'
                : 'Your application has been transmitted to our Waters Philippines credit team via Odoo 20 CRM for verification.'}
            </p>

            <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white p-4 dark:bg-[#0D131F]">
                <p className="text-xs text-slate-500 dark:text-slate-400">Selected Product</p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {submittedReceipt.productTitle}
                </p>
                {submittedReceipt.priceLabel && (
                  <p className="tabular-nums text-xs text-[#0B4DA2] dark:text-sky-400">
                    {submittedReceipt.priceLabel}
                  </p>
                )}
              </div>
              <div className="bg-white p-4 dark:bg-[#0D131F]">
                <p className="text-xs text-slate-500 dark:text-slate-400">Plan &amp; Terms</p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {submittedReceipt.creditType} · {submittedReceipt.paymentTerms}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {submittedReceipt.paymentMode}
                </p>
              </div>
              <div className="bg-white p-4 dark:bg-[#0D131F] sm:col-span-2 lg:col-span-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">Requested Delivery</p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {submittedReceipt.deliveryDate}
                </p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {submittedReceipt.addressSummary}
                </p>
              </div>
            </div>

            {submittedReceipt.attachments.length > 0 && (
              <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Attached Requirements
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {submittedReceipt.attachments.map((doc) => (
                    <li key={doc} className="flex items-center gap-2">
                      <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                {...studioTapProps(prefersReducedMotion)}
                onClick={resetForm}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                Submit Another Application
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
              key="credit-form"
              onSubmit={handleSubmit}
              noValidate
              {...fadeSwapMotionProps(prefersReducedMotion)}
              className="space-y-6"
            >
            <AnimatePresence initial={false}>
              {submitError && (
                <motion.div
                  key="credit-submit-error"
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

            {/* SECTION 1: BASIC INFORMATION */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-7">
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  01 &middot; Basic Information
                </p>
                <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  Plan Selection &amp; Applicant Details
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                {/* Credit Product */}
                <div id="field-creditProduct">
                  <label htmlFor="credit-product" className={labelBase}>
                    Credit Product <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <SearchableSelect
                    id="credit-product"
                    value={creditProductId}
                    onChange={(val) => {
                      setCreditProductId(val);
                      clearFieldError('creditProduct');
                    }}
                    options={creditProductOptions}
                    placeholder="-Select-"
                    searchable={false}
                    hasError={Boolean(fieldErrors.creditProduct)}
                    ariaLabel="Credit Product"
                  />
                  {fieldErrors.creditProduct && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.creditProduct}
                    </p>
                  )}
                </div>

                {/* Type */}
                <div id="field-creditType">
                  <span className={labelBase}>
                    Type <span className="text-rose-600 dark:text-rose-400">*</span>
                  </span>
                  <div className="mt-2.5 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                    {(['Leasing', 'Installment'] as const).map((option) => (
                      <motion.label
                        key={option}
                        {...studioTapProps(prefersReducedMotion)}
                        className="inline-flex min-h-[28px] cursor-pointer items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                      >
                        <input
                          type="radio"
                          name="creditType"
                          value={option}
                          checked={creditType === option}
                          onChange={() => {
                            setCreditType(option);
                            clearFieldError('creditType');
                          }}
                          className="h-4 w-4 accent-[#0B4DA2] dark:accent-sky-400 cursor-pointer"
                        />
                        <span>{option}</span>
                      </motion.label>
                    ))}
                  </div>
                  {fieldErrors.creditType && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.creditType}
                    </p>
                  )}
                </div>

                {/* Payment Mode */}
                <div id="field-paymentMode">
                  <span className={labelBase}>
                    Payment Mode <span className="text-rose-600 dark:text-rose-400">*</span>
                  </span>
                  <div className="mt-2.5 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                    {(['With Check (with PDC)', 'Without Check'] as const).map((option) => (
                      <motion.label
                        key={option}
                        {...studioTapProps(prefersReducedMotion)}
                        className="inline-flex min-h-[28px] cursor-pointer items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                      >
                        <input
                          type="radio"
                          name="paymentMode"
                          value={option}
                          checked={paymentMode === option}
                          onChange={() => {
                            setPaymentMode(option);
                            clearFieldError('paymentMode');
                          }}
                          className="h-4 w-4 accent-[#0B4DA2] dark:accent-sky-400 cursor-pointer"
                        />
                        <span>{option}</span>
                      </motion.label>
                    ))}
                  </div>
                  {fieldErrors.paymentMode && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.paymentMode}
                    </p>
                  )}
                </div>

                {/* Payment Terms */}
                <div id="field-paymentTerms">
                  <label htmlFor="payment-terms" className={labelBase}>
                    Payment Terms <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <SearchableSelect
                    id="payment-terms"
                    value={paymentTerms}
                    onChange={(val) => {
                      setPaymentTerms(val);
                      clearFieldError('paymentTerms');
                    }}
                    options={paymentTermsOptions}
                    searchable={false}
                    hasError={Boolean(fieldErrors.paymentTerms)}
                    ariaLabel="Payment Terms"
                  />
                </div>

                {/* Best Time to Call */}
                <div>
                  <label htmlFor="best-time-call" className={labelBase}>
                    Best Time to Call
                  </label>
                  <TimePickerField
                    id="best-time-call"
                    value={bestTimeToCall}
                    onChange={setBestTimeToCall}
                    ariaLabel="Best Time to Call"
                  />
                </div>

                {/* Requesting Delivery Date */}
                <div>
                  <label htmlFor="delivery-date" className={labelBase}>
                    Requesting Delivery Date
                  </label>
                  <DatePickerField
                    id="delivery-date"
                    value={deliveryDate}
                    onChange={setDeliveryDate}
                    ariaLabel="Requesting Delivery Date"
                  />
                </div>

                {/* Seller Name */}
                <div id="field-sellerName">
                  <label htmlFor="seller-name" className={labelBase}>
                    Seller Name <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <SearchableSelect
                    id="seller-name"
                    value={sellerName}
                    onChange={(val) => {
                      setSellerName(val);
                      clearFieldError('sellerName');
                    }}
                    options={sellerOptions}
                    placeholder="Select Seller Name"
                    hasError={Boolean(fieldErrors.sellerName)}
                    ariaLabel="Seller Name"
                    minSearchLength={2}
                    minSearchMessage="Please enter 2 or more characters"
                    allowCustomValue
                  />
                  {fieldErrors.sellerName && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.sellerName}
                    </p>
                  )}
                </div>

                {/* Row: Last Name, First Name, Middle Name */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div id="field-lastName">
                    <label htmlFor="last-name" className={labelBase}>
                      Last Name <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        clearFieldError('lastName');
                      }}
                      placeholder="Philippines"
                      className={`${inputBase} ${fieldErrors.lastName ? errorBorder : ''}`}
                    />
                    {fieldErrors.lastName && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.lastName}
                      </p>
                    )}
                  </div>

                  <div id="field-firstName">
                    <label htmlFor="first-name" className={labelBase}>
                      First Name <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        clearFieldError('firstName');
                      }}
                      placeholder="Waters"
                      className={`${inputBase} ${fieldErrors.firstName ? errorBorder : ''}`}
                    />
                    {fieldErrors.firstName && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="middle-name" className={labelBase}>
                      Middle Name
                    </label>
                    <input
                      id="middle-name"
                      type="text"
                      value={middleName}
                      onChange={(e) => setMiddleName(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Row: Date of Birth, Citizenship, Gender */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div id="field-dateOfBirth">
                    <label htmlFor="dob" className={labelBase}>
                      Date of Birth <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <DatePickerField
                      id="dob"
                      value={dateOfBirth}
                      onChange={(val) => {
                        setDateOfBirth(val);
                        clearFieldError('dateOfBirth');
                      }}
                      hasError={Boolean(fieldErrors.dateOfBirth)}
                      ariaLabel="Date of Birth"
                    />
                    {fieldErrors.dateOfBirth && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.dateOfBirth}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="citizenship" className={labelBase}>
                      Citizenship
                    </label>
                    <input
                      id="citizenship"
                      type="text"
                      value={citizenship}
                      onChange={(e) => setCitizenship(e.target.value)}
                      className={mutedInputBase}
                    />
                  </div>

                  <div id="field-gender">
                    <label htmlFor="gender" className={labelBase}>
                      Gender <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <SearchableSelect
                      id="gender"
                      value={gender}
                      onChange={(val) => {
                        setGender(val);
                        clearFieldError('gender');
                      }}
                      options={genderOptions}
                      hasError={Boolean(fieldErrors.gender)}
                      ariaLabel="Gender"
                    />
                  </div>
                </div>

                {/* Row: Email, Contact No., Messenger/Viber */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div id="field-email">
                    <label htmlFor="credit-email" className={labelBase}>
                      Email <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="credit-email"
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

                  <div>
                    <label htmlFor="contact-no" className={labelBase}>
                      Contact No.
                    </label>
                    <input
                      id="contact-no"
                      type="tel"
                      value={contactNo}
                      onChange={(e) => setContactNo(e.target.value)}
                      placeholder="+63 911 111 1111"
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>

                  <div id="field-messengerViber">
                    <label htmlFor="messenger-viber" className={labelBase}>
                      Messenger/Viber <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="messenger-viber"
                      type="text"
                      value={messengerViber}
                      onChange={(e) => {
                        setMessengerViber(e.target.value);
                        clearFieldError('messengerViber');
                      }}
                      className={`${inputBase} ${fieldErrors.messengerViber ? errorBorder : ''}`}
                    />
                    {fieldErrors.messengerViber && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.messengerViber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: Home Status, Address Street, Barangay */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <span className={labelBase}>Home Status</span>
                    <div className="mt-2.5 flex flex-wrap items-start gap-x-4 gap-y-2">
                      {(
                        [
                          'Own House',
                          'Living with relatives',
                          'Renting',
                        ] as const
                      ).map((status) => (
                        <motion.label
                          key={status}
                          {...studioTapProps(prefersReducedMotion)}
                          className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-800 dark:text-slate-200"
                        >
                          <input
                            type="radio"
                            name="homeStatus"
                            value={status}
                            checked={homeStatus === status}
                            onChange={() => setHomeStatus(status)}
                            className="h-4 w-4 shrink-0 accent-[#0B4DA2] dark:accent-sky-400 cursor-pointer"
                          />
                          <span>{status}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  <div id="field-addressStreet">
                    <label htmlFor="address-street" className={labelBase}>
                      Address Street <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="address-street"
                      type="text"
                      value={addressStreet}
                      onChange={(e) => {
                        setAddressStreet(e.target.value);
                        clearFieldError('addressStreet');
                      }}
                      placeholder="14 Ilang Ilang"
                      className={`${inputBase} ${fieldErrors.addressStreet ? errorBorder : ''}`}
                    />
                    {fieldErrors.addressStreet && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.addressStreet}
                      </p>
                    )}
                  </div>

                  <div id="field-barangay">
                    <label htmlFor="barangay" className={labelBase}>
                      Barangay <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id="barangay"
                      type="text"
                      value={barangay}
                      onChange={(e) => {
                        setBarangay(e.target.value);
                        clearFieldError('barangay');
                      }}
                      className={`${inputBase} ${fieldErrors.barangay ? errorBorder : ''}`}
                    />
                    {fieldErrors.barangay && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.barangay}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: Province, City, Country */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label htmlFor="province" className={labelBase}>
                      Province
                    </label>
                    <SearchableSelect
                      id="province"
                      value={province}
                      onChange={handleProvinceChange}
                      options={provinceOptions}
                      ariaLabel="Province"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className={labelBase}>
                      City
                    </label>
                    <SearchableSelect
                      id="city"
                      value={city}
                      onChange={setCity}
                      options={cityOptions}
                      ariaLabel="City"
                    />
                    <AnimatePresence initial={false}>
                      {city === 'OTHER CITY' && (
                        <motion.div
                          key="credit-other-city"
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
                            onChange={(e) => setCustomCity(e.target.value)}
                            placeholder="Enter city or municipality"
                            className={`${inputBase} mt-2`}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label htmlFor="country" className={labelBase}>
                      Country
                    </label>
                    <SearchableSelect
                      id="country"
                      value={country}
                      onChange={setCountry}
                      options={countryOptions}
                      muted
                      ariaLabel="Country"
                    />
                  </div>
                </div>

                {/* Row: Zip code, Length of Stay, Marital Status */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label htmlFor="zip-code" className={labelBase}>
                      Zip code
                    </label>
                    <input
                      id="zip-code"
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="1210"
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>

                  <div>
                    <label htmlFor="length-of-stay" className={labelBase}>
                      Length of Stay
                    </label>
                    <input
                      id="length-of-stay"
                      type="text"
                      value={lengthOfStay}
                      onChange={(e) => setLengthOfStay(e.target.value)}
                      className={inputBase}
                    />
                  </div>

                  <div id="field-maritalStatus">
                    <label htmlFor="marital-status" className={labelBase}>
                      Marital Status <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <SearchableSelect
                      id="marital-status"
                      value={maritalStatus}
                      onChange={(val) => {
                        setMaritalStatus(val);
                        clearFieldError('maritalStatus');
                      }}
                      options={maritalStatusOptions}
                      placeholder="-Select-"
                      hasError={Boolean(fieldErrors.maritalStatus)}
                      ariaLabel="Marital Status"
                    />
                    {fieldErrors.maritalStatus && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {fieldErrors.maritalStatus}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row: No of Dependent(s) */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label htmlFor="dependents" className={labelBase}>
                      No of Dependent(s)
                    </label>
                    <input
                      id="dependents"
                      type="number"
                      min={0}
                      max={30}
                      value={dependents}
                      onChange={(e) => setDependents(e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </div>

            {/* SECTION 2: EMPLOYMENT INFORMATION */}
            <motion.div
              {...inViewRevealProps(prefersReducedMotion, 0.04)}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-7"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  02 &middot; Employment Information
                </p>
                <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  Income &amp; Work Profile
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <span className={labelBase}>Source of Income</span>
                  <div className="mt-2.5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {(
                      [
                        { key: 'allotment', label: 'Allotment / Remittance' },
                        { key: 'employed', label: 'Employed' },
                        { key: 'business', label: 'Business' },
                      ] as const
                    ).map(({ key, label }) => (
                      <motion.label
                        key={key}
                        {...studioTapProps(prefersReducedMotion)}
                        className="flex cursor-pointer flex-col items-start gap-2 text-sm text-slate-800 dark:text-slate-200"
                      >
                        <span>{label}</span>
                        <input
                          type="checkbox"
                          checked={incomeSources[key]}
                          onChange={() => toggleIncomeSource(key)}
                          className="h-4.5 w-4.5 rounded border-slate-300 accent-[#0B4DA2] dark:border-white/20 dark:accent-sky-400 cursor-pointer"
                        />
                      </motion.label>
                    ))}
                  </div>
                </div>

                {/* Row: Company Name, Company Address */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="company-name" className={labelBase}>
                      Company Name
                    </label>
                    <textarea
                      id="company-name"
                      rows={2}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label htmlFor="company-address" className={labelBase}>
                      Company Address
                    </label>
                    <textarea
                      id="company-address"
                      rows={2}
                      value={companyAddress}
                      onChange={(e) => setCompanyAddress(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Row: Job Position, Length of Service */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="job-position" className={labelBase}>
                      Job Position
                    </label>
                    <input
                      id="job-position"
                      type="text"
                      value={jobPosition}
                      onChange={(e) => setJobPosition(e.target.value)}
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label htmlFor="length-of-service" className={labelBase}>
                      Length of Service
                    </label>
                    <input
                      id="length-of-service"
                      type="text"
                      value={lengthOfService}
                      onChange={(e) => setLengthOfService(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Row: Phone, Monthly Income */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="work-phone" className={labelBase}>
                      Phone
                    </label>
                    <input
                      id="work-phone"
                      type="tel"
                      value={workPhone}
                      onChange={(e) => setWorkPhone(e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>

                  <div>
                    <label htmlFor="monthly-income" className={labelBase}>
                      Monthly Income
                    </label>
                    <input
                      id="monthly-income"
                      type="text"
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>

            {/* SECTION 3: REQUIREMENTS */}
            <motion.div
              {...inViewRevealProps(prefersReducedMotion, 0.04)}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-7"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  03 &middot; Supporting Requirements
                </p>
                <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  Upload Verification Documents
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                {(
                  [
                    {
                      id: 'req-id',
                      label: 'Proof of Identification',
                      state: proofId,
                      setter: setProofId,
                    },
                    {
                      id: 'req-billing',
                      label: 'Proof of Billing',
                      state: proofBilling,
                      setter: setProofBilling,
                    },
                    {
                      id: 'req-income',
                      label: 'Proof of Income',
                      state: proofIncome,
                      setter: setProofIncome,
                    },
                  ] as const
                ).map(({ id, label, state, setter }) => (
                  <div key={id}>
                    <span className={labelBase}>{label}</span>
                    <div className="mt-1.5 flex items-center overflow-hidden rounded-xl border border-slate-200/95 bg-slate-50/60 dark:border-white/12 dark:bg-[#0D131F]">
                      <motion.label
                        htmlFor={id}
                        {...studioTapProps(prefersReducedMotion)}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-r border-slate-200/95 bg-slate-100 px-3.5 py-2.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-200/75 dark:border-white/12 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.14]"
                      >
                        <Upload className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                        <span>Choose File</span>
                      </motion.label>
                      <input
                        ref={(el) => {
                          fileInputRefs.current[id] = el;
                        }}
                        id={id}
                        type="file"
                        accept="image/*,.pdf"
                        className="sr-only"
                        onChange={(e) => {
                          const picked = e.target.files?.[0] ?? null;
                          setter({ file: picked });
                        }}
                      />
                      <span className="min-w-0 flex-1 truncate px-3 text-sm text-slate-600 dark:text-slate-300">
                        {state.file ? state.file.name : 'No file chosen'}
                      </span>
                      <AnimatePresence initial={false}>
                        {state.file && (
                          <motion.button
                            key="remove-file"
                            type="button"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            {...studioIconTapProps(prefersReducedMotion)}
                            onClick={() => {
                              setter({ file: null });
                              const inputEl = fileInputRefs.current[id];
                              if (inputEl) inputEl.value = '';
                            }}
                            aria-label={`Remove ${label}`}
                            className="mr-1.5 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </motion.button>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                ))}
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>

            {/* Submit Bar */}
            <div className="flex flex-col items-stretch justify-end gap-3 pt-1 sm:flex-row sm:items-center">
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
            </motion.form>
          )}
      </div>
    </section>
  );
}
