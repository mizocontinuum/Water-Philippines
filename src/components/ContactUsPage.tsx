import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  Send,
  ShoppingBag,
  UserPlus,
} from 'lucide-react';
import { isValidEmail } from '../data/products';
import { submitOdooLead } from '../utils/leads';
import { smoothScrollToTop } from '../utils/scroll';
import {
  STUDIO_EASE,
  fadeSwapMotionProps,
  inViewRevealProps,
  pageEnterMotionProps,
  studioButtonMotionProps,
  studioTapProps,
} from '../utils/motion';

interface ContactUsPageProps {
  onBackHome: () => void;
  onBrowseShop: () => void;
  onNavigateCredit: () => void;
  onNavigateRegistration: () => void;
}

const SUBJECT_PRESETS = [
  'Bio-Mineral Pot Inquiry',
  'Installment & Credit Plan',
  'Replacement Filters & Parts',
  'Home Demo / Detox Party',
  'Member & Dealership Support',
];

export function ContactUsPage({
  onBackHome,
  onBrowseShop,
  onNavigateCredit,
  onNavigateRegistration,
}: ContactUsPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const beamDriftY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [question, setQuestion] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const [submittedReceipt, setSubmittedReceipt] = useState<{
    leadId: number;
    isPreview: boolean;
    name: string;
    email: string;
    company: string;
    subject: string;
  } | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const clearError = (key: string) => {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleCopy = async (kind: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(kind);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setCompany('');
    setSubject('');
    setQuestion('');
    setFieldErrors({});
    setSubmitError('');
    setSubmittedReceipt(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors: Record<string, boolean> = {};

    if (!name.trim()) errors.name = true;
    if (!isValidEmail(email)) errors.email = true;
    if (!company.trim()) errors.company = true;
    if (!subject.trim()) errors.subject = true;
    if (!question.trim()) errors.question = true;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError(
        errors.email && !errors.name && !errors.company && !errors.subject && !errors.question
          ? 'Please enter a valid email address.'
          : 'Please complete all required fields marked with *.'
      );
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    setSubmitting(true);

    const notes = [
      `Channel: Contact Us Page`,
      `Company / Household: ${company.trim()}`,
      `Subject: ${subject.trim()}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Question:\n${question.trim()}`,
    ].join('\n');

    try {
      const result = await submitOdooLead(
        {
          contactName: name.trim(),
          email: email.trim(),
          phone: phone.trim() || 'Not provided',
          productModel: `Contact Inquiry: ${subject.trim()}`,
          monthlyInstallment: company.trim(),
          notes,
        },
        5120
      );

      if (!result.ok) {
        setSubmitError(result.error ?? 'Unable to send your inquiry. Please try again.');
        return;
      }

      setSubmittedReceipt({
        leadId: result.leadId,
        isPreview: result.isPreview,
        name: name.trim(),
        email: email.trim(),
        company: company.trim(),
        subject: subject.trim(),
      });
      smoothScrollToTop(false);
    } catch {
      setSubmitError('Network error sending your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-slate-200/95 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0D131F] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-[#101829]';

  const errorBorder = 'border-rose-500 dark:border-rose-400';

  const labelBase =
    'block text-[13.5px] font-medium text-slate-800 dark:text-slate-200';

  return (
    <section
      ref={sectionRef}
      id="contact-us-page"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EAF3FF] via-[#F7FAFF] to-[#FFFFFF] pb-20 pt-6 text-slate-900 dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] dark:text-slate-100 sm:pt-8"
    >
      {/* Higgsfield-Inspired Studio Light Beams & Architectural Grid */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: beamDriftY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-55 dark:opacity-85" />
        <div className="absolute -left-24 -top-28 h-[540px] w-80 -rotate-18 bg-gradient-to-b from-sky-300/25 via-sky-100/10 to-transparent blur-2xl dark:from-sky-400/16 dark:via-sky-500/4" />
        <div className="absolute left-1/3 -top-32 h-[560px] w-72 -rotate-18 bg-gradient-to-b from-sky-200/25 via-transparent to-transparent blur-3xl dark:from-white/[0.06] dark:via-sky-400/[0.03]" />
        <div className="absolute -right-12 -top-24 h-[540px] w-80 -rotate-18 bg-gradient-to-b from-cyan-200/25 via-transparent to-transparent blur-2xl dark:from-cyan-400/14" />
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
            Waters Cares &middot; Customer &amp; Partner Support
          </p>
        </div>

        {/* Page Header */}
        <motion.div
          {...pageEnterMotionProps(prefersReducedMotion)}
          className="mb-8 flex flex-col gap-5 border-b border-slate-200/80 pb-7 pt-6 dark:border-white/10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[13px] font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
              Waters Cares &middot; Customer &amp; Partner Support
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[2.65rem]">
              Contact Us
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
              Contact us about anything related to our company or services. We&apos;ll do our best to get back to you as soon as possible.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              {...studioTapProps(prefersReducedMotion)}
              onClick={onBrowseShop}
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Browse Shop</span>
            </motion.button>
            <motion.button
              type="button"
              {...studioButtonMotionProps(prefersReducedMotion)}
              onClick={onNavigateCredit}
              className="studio-btn-glint inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.5)] transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              <span>Credit Application</span>
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Cols: Contact Form */}
          <div className="lg:col-span-7">
            {submittedReceipt ? (
                <motion.div
                  key="contact-receipt"
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 p-6 shadow-xs backdrop-blur-none dark:border-white/12 dark:bg-[#0B101A]/98 sm:rounded-3xl sm:p-8"
                >
                <span aria-hidden="true" className="studio-rim-top" />
                <div className="flex items-center gap-3.5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                      Inquiry Received · Reference #{submittedReceipt.leadId}
                    </p>
                    <h2 className="mt-0.5 font-display text-2xl font-bold text-slate-950 dark:text-white">
                      Thank you, {submittedReceipt.name}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {submittedReceipt.isPreview
                    ? 'Your message has been validated and recorded. Our Waters Cares support team will respond to your email as soon as possible.'
                    : 'Your message has been transmitted to our Waters Cares support desk for prompt review.'}
                </p>

                <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2">
                  <div className="bg-white p-4 dark:bg-[#0D131F]">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="mt-1 truncate text-sm font-semibold text-slate-950 dark:text-white">
                      {submittedReceipt.email}
                    </p>
                  </div>
                  <div className="bg-white p-4 dark:bg-[#0D131F]">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Company</p>
                    <p className="mt-1 truncate text-sm font-semibold text-slate-950 dark:text-white">
                      {submittedReceipt.company}
                    </p>
                  </div>
                  <div className="bg-white p-4 dark:bg-[#0D131F] sm:col-span-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Subject</p>
                    <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                      {submittedReceipt.subject}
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
                    Send Another Inquiry
                  </motion.button>
                  <motion.button
                    type="button"
                    {...studioButtonMotionProps(prefersReducedMotion)}
                    onClick={onBackHome}
                    className="studio-btn-glint inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    Return to Home
                  </motion.button>
                </div>
                <span aria-hidden="true" className="studio-rim-bottom" />
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] backdrop-blur-none dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-7"
                >
                <span aria-hidden="true" className="studio-rim-top" />
                <div className="mb-5 border-b border-slate-200/80 pb-4 dark:border-white/10">
                  <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    Send us a message
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Fields marked with <span className="text-rose-500">*</span> are required.
                  </p>
                </div>

                <AnimatePresence initial={false}>
                  {submitError && (
                    <motion.div
                      key="contact-submit-error"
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
                      <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                        {submitError}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className={labelBase}>
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearError('name');
                        }}
                        placeholder="Juan Dela Cruz"
                        className={`${inputBase} ${fieldErrors.name ? errorBorder : ''}`}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={labelBase}>
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+63 917 000 0000"
                        className={`${inputBase} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className={labelBase}>
                        Your Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError('email');
                        }}
                        placeholder="name@example.com"
                        className={`${inputBase} ${fieldErrors.email ? errorBorder : ''}`}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-company" className={labelBase}>
                        Your Company <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          clearError('company');
                        }}
                        placeholder="Company or Household"
                        className={`${inputBase} ${fieldErrors.company ? errorBorder : ''}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className={labelBase}>
                      Subject <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        clearError('subject');
                      }}
                      placeholder="How can we help you?"
                      className={`${inputBase} ${fieldErrors.subject ? errorBorder : ''}`}
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {SUBJECT_PRESETS.map((preset) => {
                        const selected = subject === preset;
                        return (
                          <motion.button
                            key={preset}
                            type="button"
                            aria-pressed={selected}
                            {...studioTapProps(prefersReducedMotion)}
                            onClick={() => {
                              setSubject(preset);
                              clearError('subject');
                            }}
                            className={`min-h-[34px] rounded-xl border px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#0B4DA2] bg-sky-50 text-[#0B4DA2] dark:border-sky-400/60 dark:bg-sky-400/15 dark:text-sky-300'
                                : 'border-slate-200/80 bg-slate-50/70 text-slate-600 hover:border-[#0B4DA2]/35 hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-sky-400/40 dark:hover:text-slate-200'
                            }`}
                          >
                            {preset}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-question" className={labelBase}>
                      Your Question <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="contact-question"
                      rows={5}
                      value={question}
                      onChange={(e) => {
                        setQuestion(e.target.value);
                        clearError('question');
                      }}
                      placeholder="Tell us about your inquiry, preferred Waters model, or service request..."
                      className={`${inputBase} resize-y ${fieldErrors.question ? errorBorder : ''}`}
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-white/10 sm:flex-row sm:items-center">
                  <span className="text-center text-xs text-slate-500 dark:text-slate-400 sm:text-left">
                    Direct to Waters Philippines Support Desk
                  </span>
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    {...studioButtonMotionProps(prefersReducedMotion)}
                    className="studio-btn-glint inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.5)] transition-colors hover:bg-[#083B7E] disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit'}</span>
                  </motion.button>
                </div>
                <span aria-hidden="true" className="studio-rim-bottom" />
                </motion.form>
              )}
          </div>

          {/* Right 5 Cols: Waters Philippines Office & Direct Details */}
          <aside className="space-y-5 lg:col-span-5">
            <motion.div
              {...inViewRevealProps(prefersReducedMotion, 0.05)}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 p-6 shadow-2xs backdrop-blur-none dark:border-white/12 dark:bg-[#0B101A]/98 sm:rounded-3xl sm:p-7"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-white/10">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-[#0B4DA2] dark:bg-sky-400/15 dark:text-sky-400">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    Waters Philippines
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Head Office &amp; Customer Care
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Address
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                      14 Ilang-ilang Street, New Manila, Quezon City, Philippines 1112
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-400">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Phone Number
                      </p>
                      <a
                        href="tel:+639178928377"
                        className="tabular-nums mt-0.5 inline-block text-sm font-semibold text-slate-950 transition-colors hover:text-[#0B4DA2] dark:text-white dark:hover:text-sky-400"
                      >
                        +639 178928377
                      </a>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => handleCopy('phone', '+639178928377')}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <motion.span
                        key="copied-phone"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.11, ease: STUDIO_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-phone"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.11, ease: STUDIO_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </motion.button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href="mailto:info@waters.com.ph"
                        className="mt-0.5 inline-block text-sm font-semibold text-slate-950 transition-colors hover:text-[#0B4DA2] dark:text-white dark:hover:text-sky-400"
                      >
                        info@waters.com.ph
                      </a>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => handleCopy('email', 'info@waters.com.ph')}
                    aria-label="Copy email address"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <motion.span
                        key="copied-email"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.11, ease: STUDIO_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-email"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.11, ease: STUDIO_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </motion.button>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-400">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Support Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                      Monday – Saturday · 9:00 AM – 6:00 PM
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Waters Cares responds within 1 business day.
                    </p>
                  </div>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>

            <motion.div
              {...inViewRevealProps(prefersReducedMotion, 0.12)}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 p-6 shadow-2xs backdrop-blur-none dark:border-white/12 dark:bg-[#0B101A]/98 sm:rounded-3xl"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                Quick Actions
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                Looking for an online form?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Submit an installment application or register as a member directly online.
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                <motion.button
                  type="button"
                  {...studioTapProps(prefersReducedMotion)}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { x: 2, transition: { duration: 0.16, ease: STUDIO_EASE } }
                  }
                  onClick={onNavigateCredit}
                  className="flex min-h-[42px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-left text-xs font-semibold text-slate-800 transition-colors hover:border-[#0B4DA2]/40 hover:bg-sky-50/70 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-sky-400/45 dark:hover:text-white cursor-pointer"
                >
                  <span>Apply for Monthly Installment</span>
                  <CreditCard className="h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                </motion.button>
                <motion.button
                  type="button"
                  {...studioTapProps(prefersReducedMotion)}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { x: 2, transition: { duration: 0.16, ease: STUDIO_EASE } }
                  }
                  onClick={onNavigateRegistration}
                  className="flex min-h-[42px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-left text-xs font-semibold text-slate-800 transition-colors hover:border-[#0B4DA2]/40 hover:bg-sky-50/70 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-sky-400/45 dark:hover:text-white cursor-pointer"
                >
                  <span>Member Registration</span>
                  <UserPlus className="h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                </motion.button>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}
