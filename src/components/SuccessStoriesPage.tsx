import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  ShoppingBag,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import josiahPortraitImg from '../assets/images/josiah_go_studio_portrait_1797318378804.jpg';
import calelPortraitImg from '../assets/images/calel_gosingtian_studio_portrait_1797318378917.jpg';
import divisionPresidentsImg from '../assets/images/division_presidents_studio_portrait_1797320614316.jpg';
import { WATERS_PRODUCTS, type ShopCategory } from '../data/products';
import {
  DURATION_SLOW,
  STUDIO_EASE,
  backdropMotionProps,
  fadeSwapMotionProps,
  inViewRevealProps,
  modalPanelMotionProps,
  studioButtonMotionProps,
  studioIconTapProps,
  studioTapProps,
  tabIndicatorTransition,
} from '../utils/motion';
import { smoothScrollToSection } from '../utils/scroll';

type CareerStepFilter = 'all' | 'step-1' | 'step-2' | 'step-3' | 'step-4';

interface HighlightItem {
  index: string;
  metric: string;
  title: string;
  detail: string;
}

interface HeroMilestone {
  id: string;
  year: string;
  label: string;
  caption: string;
}

interface DivisionPresidentPillar {
  title: string;
  description: string;
}

interface CareerStepItem {
  id: Exclude<CareerStepFilter, 'all'>;
  stepNumber: string;
  shortLabel: string;
  stageRole: string;
  title: string;
  description: string;
  productId: string;
  productName: string;
  shopCategory: ShopCategory;
}

interface WinningModelItem {
  number: string;
  title: string;
  signal: string;
  description: string;
}

interface LeadershipProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  tenure: string;
  subtitle: string;
  imageSrc: string;
  summary: string;
}

const HERO_MILESTONES: HeroMilestone[] = [
  {
    id: '1994',
    year: '1994',
    label: '6-Month Pilot Test',
    caption:
      'Founder Josiah Go validated the installment-backed direct-selling model through a 6-month pilot test in 1994.',
  },
  {
    id: '1995',
    year: 'Feb 10, 1995',
    label: 'Makati City Launch',
    caption:
      'Officially launched Waters Philippines in Makati City, growing into the Philippine market leader since 1996.',
  },
  {
    id: 'career',
    year: 'Rank Path',
    label: 'Consultant to Division President',
    caption:
      'A structured, low-capital career path helping everyday breadwinners build thriving sales organizations.',
  },
  {
    id: '2026',
    year: '2026',
    label: '31 Years of Continuity',
    caption:
      'Guided by Chairman Josiah Go and President & CEO Calel Gosingtian from No. 14 Ilang-Ilang St., New Manila, QC.',
  },
];

const HERO_HIGHLIGHTS: HighlightItem[] = [
  {
    index: '01',
    metric: 'Feb 10, 1995',
    title: 'Founded February 10, 1995',
    detail:
      'Launched in Makati City by founder Josiah Go after a 6-month pilot test in 1994, growing into the Philippine market leader since 1996.',
  },
  {
    index: '02',
    metric: 'Career Ladder',
    title: 'From Sales Consultant to Division President',
    detail:
      'A structured, low-capital career path that empowers everyday Filipinos—even without college degrees or prior sales backgrounds—to build thriving sales organizations.',
  },
  {
    index: '03',
    metric: '1995–2026',
    title: '31 Years of Continuity (1995–2026)',
    detail:
      'Guided by Founder & Chairman Josiah Go and current President & CEO Calel Gosingtian from our headquarters at No. 14 Ilang-Ilang Street, New Manila, Quezon City.',
  },
];

const DIVISION_PRESIDENT_PILLARS: DivisionPresidentPillar[] = [
  {
    title: 'From Humble Beginnings to Top Leadership',
    description:
      'Many Division Presidents joined Waters Philippines with no formal corporate resume, college diploma, or prior selling experience—proving that character, persistence, and coachability matter more than credentials.',
  },
  {
    title: 'Mentored Directly in Leadership & Execution',
    description:
      "Trained through Waters Philippines' weekly leadership workshops and Business Opportunity Service Seminars (BOSS), they mastered both the science of 3-in-1 purified, mineral, and alkaline water and the art of developing new leaders.",
  },
  {
    title: 'Multiplying Financial Freedom',
    description:
      'Beyond building personal and family financial independence, Division Presidents mentor waves of new Sales Consultants across Metro Manila and the provinces—helping fellow breadwinners earn retail commissions, override bonuses, car incentives, and international travel rewards.',
  },
];

const CAREER_STEP_FILTERS: { id: CareerStepFilter; label: string }[] = [
  { id: 'all', label: 'All 4 Steps' },
  { id: 'step-1', label: 'Step 1 · BOSS' },
  { id: 'step-2', label: 'Step 2 · Consultant' },
  { id: 'step-3', label: 'Step 3 · Team Leader' },
  { id: 'step-4', label: 'Step 4 · Division President' },
];

const CAREER_STEPS: CareerStepItem[] = [
  {
    id: 'step-1',
    stepNumber: '01',
    shortLabel: 'Step 1',
    stageRole: 'Entry Orientation',
    title: 'Attend a Business Opportunity Service Seminar (BOSS)',
    description:
      'Discover how Waters’ 3-in-1 purification, mineralization, and alkaline technology (featured in the Bio Mineral Pot Noah+ series) solves an everyday household need while saving families money over 5-gallon refilling jugs.',
    productId: 'bmp-1000',
    productName: 'BMP 1000 Noah+',
    shopCategory: 'Table Top',
  },
  {
    id: 'step-2',
    stepNumber: '02',
    shortLabel: 'Step 2',
    stageRole: 'Independent Practice',
    title: 'Start as an Independent Sales Consultant',
    description:
      'Begin with minimal startup capital and zero bulky inventory risk. Conduct live water-testing demonstrations while Waters Philippines’ head office handles in-house installment credit approval, delivery, and monthly customer collections.',
    productId: 'bmp-400',
    productName: 'BMP 400',
    shopCategory: 'Table Top',
  },
  {
    id: 'step-3',
    stepNumber: '03',
    shortLabel: 'Step 3',
    stageRole: 'Team Mentorship',
    title: 'Grow into Team Leadership',
    description:
      'Build and coach your own team of Sales Consultants, unlocking leadership override bonuses, performance recognition, and lifestyle incentives.',
    productId: 'bmp-2000',
    productName: 'BMP 2000 Noah+',
    shopCategory: 'Table Top',
  },
  {
    id: 'step-4',
    stepNumber: '04',
    shortLabel: 'Step 4',
    stageRole: 'Executive Rank',
    title: 'Achieve Division President Rank',
    description:
      'Reach Waters Philippines’ highest distributor leadership milestone, leading a multi-tier sales division and representing the gold standard of ethical direct selling in the Philippines.',
    productId: 'bmp-1100a',
    productName: 'BMP 1100A H/C',
    shopCategory: 'Dispensers',
  },
];

const WINNING_MODEL_PILLARS: WinningModelItem[] = [
  {
    number: '01',
    title: 'In-House Installment Financing',
    signal: 'Comparable to water refilling station budgets',
    description:
      'Customers can own a Waters Bio Mineral Pot Noah+ on easy monthly installments comparable to what they already spend on water refilling stations.',
  },
  {
    number: '02',
    title: 'Head-Office Delivery, Billing & After-Sales Service',
    signal: 'New Manila HQ & After Sales Group',
    description:
      'Distributors never have to haul heavy stock or chase customers for monthly payments—our New Manila head office and After Sales Group handle delivery, collections, and filter maintenance.',
  },
  {
    number: '03',
    title: 'Proven 31-Year Product Longevity',
    signal: '10 to 20+ years of household service',
    description:
      'Families keep their Waters Bio Mineral Pot units for 10 to 20+ years, creating lifelong customer trust and repeat filter replacement income.',
  },
  {
    number: '04',
    title: 'Ethical Direct-Selling Standards',
    signal: 'DSAP / DTI 8-Point Test by Chairman Josiah Go',
    description:
      'Built on the DSAP/DTI 8-Point Test authored by Chairman Josiah Go—ensuring a legitimate, product-backed livelihood you can proudly share with your family and community.',
  },
];

const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'josiah-go',
    name: 'Josiah Go',
    initials: 'JG',
    role: 'Founder & Chairman',
    tenure: 'CEO 1995–2021 · Chairman',
    subtitle: 'Founder of Waters Philippines · Author of the 8-Point Test',
    imageSrc: josiahPortraitImg,
    summary:
      'Launched Waters Philippines on February 10, 1995 and led the organization as CEO for 26 years—guiding everyday Filipino breadwinners through structured sales mentorship and ethical direct-selling standards.',
  },
  {
    id: 'calel-gosingtian',
    name: 'Calel Gosingtian',
    initials: 'CG',
    role: 'President & CEO',
    tenure: 'Modern Era (2021–2026)',
    subtitle: '31st Year Continuity · Digital & Field Leadership',
    imageSrc: calelPortraitImg,
    summary:
      'Leads Waters Philippines into its 31st year in 2026 from New Manila, Quezon City—expanding digital accessibility while strengthening the Business Opportunity Service Seminar (BOSS) and distributor career ladder.',
  },
];

const QUICK_JUMP_LINKS = [
  { label: 'Division Presidents', targetId: 'division-presidents-spotlight' },
  { label: 'Career Ladder', targetId: 'career-path-section' },
  { label: 'Business Model', targetId: 'winning-model-section' },
  { label: 'Leadership', targetId: 'leadership-continuity' },
];

interface SuccessStoriesPageProps {
  onBackHome: () => void;
  onNavigateRegistration: () => void;
  onBrowseShop: (category?: ShopCategory) => void;
}

export function SuccessStoriesPage({
  onBackHome,
  onNavigateRegistration,
  onBrowseShop,
}: SuccessStoriesPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const beamDriftY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 56]
  );
  const [selectedStep, setSelectedStep] = useState<CareerStepFilter>('all');
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('1995');
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 45 });
  const [groupImageFailed, setGroupImageFailed] = useState(false);
  const [portraitLightboxOpen, setPortraitLightboxOpen] = useState(false);
  const [portraitLoadFailed, setPortraitLoadFailed] = useState<
    Record<string, boolean>
  >({});

  const tiltRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!portraitLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPortraitLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [portraitLightboxOpen]);

  const flagshipProduct =
    WATERS_PRODUCTS.find((p) => p.id === 'bmp-1000') ?? WATERS_PRODUCTS[0];

  const getProductImage = (productId: string) =>
    WATERS_PRODUCTS.find((p) => p.id === productId)?.image ??
    flagshipProduct.image;

  const visibleSteps =
    selectedStep === 'all'
      ? CAREER_STEPS
      : CAREER_STEPS.filter((step) => step.id === selectedStep);

  const focusedStepIdx =
    visibleSteps.length === 1
      ? CAREER_STEPS.findIndex((s) => s.id === visibleSteps[0].id)
      : -1;

  const activeMilestoneIndex = HERO_MILESTONES.findIndex(
    (m) => m.id === activeMilestoneId
  );
  const resolvedMilestoneIndex =
    activeMilestoneIndex >= 0 ? activeMilestoneIndex : 1;
  const activeMilestone = HERO_MILESTONES[resolvedMilestoneIndex];
  const activeModelPillar =
    WINNING_MODEL_PILLARS[activeModelIdx] ?? WINNING_MODEL_PILLARS[0];

  const cycleMilestone = (delta: number) => {
    const nextIdx =
      (resolvedMilestoneIndex + delta + HERO_MILESTONES.length) %
      HERO_MILESTONES.length;
    setActiveMilestoneId(HERO_MILESTONES[nextIdx].id);
  };

  return (
    <section
      ref={sectionRef}
      id="success-stories-page"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EAF3FF] via-[#F6FAFF] to-[#FFFFFF] pb-20 pt-6 text-slate-900 dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] dark:text-slate-100 sm:pt-8"
    >
      {/* Higgsfield-Inspired Studio Light Beams & Architectural Grid */}
      <motion.div
        aria-hidden="true"
        style={{ y: beamDriftY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-50 dark:opacity-80" />
        <div className="absolute -left-24 -top-28 h-[520px] w-80 -rotate-18 bg-gradient-to-b from-sky-300/25 via-sky-100/10 to-transparent blur-2xl dark:from-sky-400/14 dark:via-sky-500/4" />
        <div className="absolute left-1/3 -top-32 h-[540px] w-72 -rotate-18 bg-gradient-to-b from-sky-200/25 via-transparent to-transparent blur-3xl dark:from-white/[0.05] dark:via-sky-400/[0.03]" />
        <div className="absolute -right-12 -top-24 h-[520px] w-80 -rotate-18 bg-gradient-to-b from-cyan-200/25 via-transparent to-transparent blur-2xl dark:from-cyan-400/12" />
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
            Waters Philippines Inc. &middot; Celebrating Financial Freedom
            &middot; 1995–2026
          </p>
        </div>

        {/* 1. Hero / Campaign Banner Section */}
        <div className="mb-14 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : DURATION_SLOW,
                ease: STUDIO_EASE,
              }}
              className="lg:col-span-7"
            >
              <p className="tabular-nums text-[13px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                CELEBRATING 31 YEARS OF FINANCIAL FREEDOM (1995–2026)
              </p>
              <h1 className="mt-3 max-w-[19ch] font-display text-[clamp(2.2rem,3.9vw,3.55rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-slate-950 [text-wrap:balance] dark:text-white">
                Celebrating Financial Freedom with{' '}
                <span className="text-[#0B4DA2] dark:bg-gradient-to-r dark:from-sky-300 dark:via-sky-400 dark:to-blue-400 dark:bg-clip-text dark:text-transparent">
                  Waters Philippines Inc.
                </span>
              </h1>
              <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
                For over three decades, Waters Philippines has provided
                hardworking Filipino breadwinners the business opportunity to
                achieve financial freedom—building dreams and changing lives
                together.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={onNavigateRegistration}
                  className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_32px_-10px_rgba(11,77,162,0.55)] transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_32px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Join a BOSS Orientation</span>
                </motion.button>
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={() => onBrowseShop('Table Top')}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 text-[#0B4DA2] dark:text-sky-400" />
                  <span>See Bio Mineral Pot Noah+</span>
                </motion.button>
              </div>

              {/* Clean Typographic Section Navigator */}
              <nav
                aria-label="Success Stories sections"
                className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/75 pt-4 dark:border-white/10"
              >
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  On this page
                </span>
                {QUICK_JUMP_LINKS.map((item) => (
                  <motion.button
                    key={item.targetId}
                    type="button"
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => smoothScrollToSection(item.targetId)}
                    className="whitespace-nowrap shrink-0 text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-[#0B4DA2] hover:underline dark:text-slate-300 dark:hover:text-sky-300 cursor-pointer"
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>
            </motion.div>

            {/* Right Interactive Studio Heritage Stage */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : DURATION_SLOW,
                delay: prefersReducedMotion ? 0 : 0.06,
                ease: STUDIO_EASE,
              }}
              onMouseMove={(e) => {
                if (prefersReducedMotion) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const px = ((e.clientX - rect.left) / rect.width) * 100;
                const py = ((e.clientY - rect.top) / rect.height) * 100;
                const nx = px / 100 - 0.5;
                const ny = py / 100 - 0.5;
                if (tiltRafRef.current !== null) {
                  window.cancelAnimationFrame(tiltRafRef.current);
                }
                tiltRafRef.current = window.requestAnimationFrame(() => {
                  setStageTilt({ rx: -ny * 5, ry: nx * 7, gx: px, gy: py });
                });
              }}
              onMouseLeave={() => {
                if (tiltRafRef.current !== null) {
                  window.cancelAnimationFrame(tiltRafRef.current);
                  tiltRafRef.current = null;
                }
                setStageTilt({ rx: 0, ry: 0, gx: 50, gy: 45 });
              }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_32px_80px_-28px_rgba(15,35,85,0.22)] dark:border-white/14 dark:bg-[#090D16] dark:shadow-[0_36px_96px_-22px_rgba(0,0,0,0.92)] sm:rounded-3xl lg:col-span-5"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="relative flex flex-col items-center overflow-hidden bg-gradient-to-br from-[#EAF3FF] via-[#F6FAFF] to-[#DFECFE] px-5 pb-6 pt-5 text-center dark:from-[#0C1423] dark:via-[#0A111E] dark:to-[#060911] sm:px-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle 240px at ${stageTilt.gx}% ${stageTilt.gy}%, rgba(56, 189, 248, 0.22), transparent 72%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-1/2 h-64 w-56 -translate-x-1/2 -rotate-12 bg-gradient-to-b from-sky-300/35 via-sky-200/10 to-transparent blur-2xl dark:from-sky-400/22 dark:via-cyan-400/8"
                />

                {/* Studio Frame Control Header */}
                <div className="relative flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                    Waters Philippines Inc. (WPI)
                  </span>
                  <div className="flex items-center gap-1">
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleMilestone(-1)}
                      aria-label="Previous milestone"
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-white/80 hover:text-[#0B4DA2] dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </motion.button>
                    <span className="tabular-nums min-w-[2.75rem] text-center text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      0{resolvedMilestoneIndex + 1} / 0{HERO_MILESTONES.length}
                    </span>
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleMilestone(1)}
                      aria-label="Next milestone"
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-white/80 hover:text-[#0B4DA2] dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </div>

                {/* 3D Tilt Studio Hardware Anchor */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateX: stageTilt.rx,
                          rotateY: stageTilt.ry,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative my-4 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full border border-[#0B4DA2]/12 dark:border-sky-400/20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full border border-[#0B4DA2]/8 dark:border-white/[0.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 h-6 w-32 rounded-full bg-[#0B4DA2]/15 blur-xl dark:bg-sky-400/22"
                  />
                  <img
                    src={flagshipProduct.image}
                    alt={flagshipProduct.title}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="cf-product-img relative h-full w-auto object-contain"
                  />
                </motion.div>

                <motion.div
                  key={activeMilestone.id}
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="relative min-h-[4.25rem] max-w-sm"
                >
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {activeMilestone.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeMilestone.caption}
                  </p>
                </motion.div>
              </div>

              {/* Interactive Timeline Scrubber */}
              <div
                role="tablist"
                aria-label="Waters Philippines milestone timeline"
                className="grid grid-cols-4 divide-x divide-slate-200/80 border-t border-slate-200/80 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#090D16]"
              >
                {HERO_MILESTONES.map((milestone) => {
                  const active = milestone.id === activeMilestoneId;
                  return (
                    <motion.button
                      key={milestone.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() => setActiveMilestoneId(milestone.id)}
                      className={`relative flex min-h-[52px] flex-col items-center justify-center px-2 py-2.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-50/85 text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion
                              ? undefined
                              : 'hero-milestone-bar'
                          }
                          transition={tabIndicatorTransition(
                            prefersReducedMotion
                          )}
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-[#0B4DA2] dark:bg-sky-400"
                        />
                      )}
                      <span className="tabular-nums font-display text-[11px] font-bold sm:text-xs">
                        {milestone.year}
                      </span>
                      <span className="mt-0.5 hidden truncate text-[10px] font-medium sm:block">
                        {milestone.label.split(' ')[0]}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </div>

          {/* Key Highlights Strip */}
          <motion.div
            {...inViewRevealProps(prefersReducedMotion, 0.04)}
            className="relative mt-9 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_18px_48px_-26px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl"
          >
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {HERO_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-6 transition-colors hover:bg-sky-50/35 dark:hover:bg-white/[0.015] sm:p-7"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="tabular-nums font-display text-xl font-extrabold tracking-tight text-[#0B4DA2] dark:text-sky-400 sm:text-2xl">
                      {item.metric}
                    </p>
                    <span className="tabular-nums text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {item.index}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-sm font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <span aria-hidden="true" className="studio-rim-bottom" />
          </motion.div>
        </div>

        {/* 2. Spotlight: Our Division Presidents & Distributors */}
        <motion.article
          id="division-presidents-spotlight"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-14 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_28px_72px_-28px_rgba(15,35,85,0.18)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_32px_84px_-24px_rgba(0,0,0,0.9)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Full-Bleed Locked 4:3 Studio Cinema Stage */}
            <div className="group relative flex flex-col justify-between overflow-hidden border-b border-slate-200/80 bg-[#070C15] text-white dark:border-white/10 lg:col-span-7 lg:border-b-0 lg:border-r">
              {/* Studio Header Strip (Above Portrait — Never Obscures Subjects) */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#070C15] px-5 py-3.5 sm:px-7">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.03em] text-sky-300">
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  <span>Celebrating Financial Freedom</span>
                  <span aria-hidden="true" className="text-slate-500">
                    &middot;
                  </span>
                  <span className="tabular-nums font-medium text-slate-300">
                    1995–2026
                  </span>
                </p>

                <motion.button
                  type="button"
                  {...studioTapProps(prefersReducedMotion)}
                  onClick={() => setPortraitLightboxOpen(true)}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/14 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-white/[0.1] hover:text-white cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3 text-sky-300" />
                  <span>Expand Portrait</span>
                </motion.button>
              </div>

              {/* Full-Bleed Locked 4:3 Portrait Viewport — Zero Nested Box, Zero Cropping */}
              <button
                type="button"
                onClick={() => setPortraitLightboxOpen(true)}
                aria-label="Open full-resolution studio portrait of Waters Philippines Division Presidents and Distributors"
                className="relative block aspect-[4/3] w-full flex-1 overflow-hidden bg-[#060911] text-left cursor-zoom-in"
              >
                {groupImageFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1B2E] to-[#080E1A] px-6 text-center text-slate-300">
                    <Users className="mb-3 h-7 w-7 text-sky-400" />
                    <p className="font-display text-base font-bold text-white">
                      Waters Philippines Division Presidents &amp; Distributors
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Celebrating Financial Freedom &middot; 1995–2026
                    </p>
                  </div>
                ) : (
                  <img
                    src={divisionPresidentsImg}
                    alt="Waters Philippines Inc. Division Presidents and Distributors editorial studio portrait"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setGroupImageFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                )}
              </button>

              {/* Studio Archive Bar (Below Portrait) */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#070C15] px-5 py-3.5 text-[11px] font-medium text-slate-300 sm:px-7">
                <span>
                  Official Division President &amp; distributor archive
                </span>
                <span className="font-semibold text-sky-300">
                  waters.com.ph/success-stories
                </span>
              </div>
            </div>

            {/* Right Editorial Narrative & Defining Pillars */}
            <div className="flex flex-col justify-center bg-white p-6 dark:bg-[#0B101A] sm:p-8 lg:col-span-5 lg:p-9">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                Spotlight &middot; Division Presidents &amp; Distributors
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.72rem]">
                Celebrating the Milestones of Our Division Presidents and
                Distributors
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                At the heart of Waters Philippines Inc. are our{' '}
                <strong className="font-semibold text-slate-950 dark:text-white">
                  Division Presidents
                </strong>{' '}
                and independent distributors—everyday Filipino breadwinners who
                started with a simple live water demonstration and rose through
                discipline, mentorship, and genuine service to become respected
                business leaders.
              </p>

              <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  What Defines a Waters Philippines Division President
                </p>
                <div className="mt-2.5 divide-y divide-slate-200/80 dark:divide-white/10">
                  {DIVISION_PRESIDENT_PILLARS.map((pillar, idx) => {
                    const isActive = idx === activePillarIdx;
                    return (
                      <motion.button
                        key={pillar.title}
                        type="button"
                        aria-pressed={isActive}
                        {...studioTapProps(prefersReducedMotion)}
                        onMouseEnter={() => setActivePillarIdx(idx)}
                        onClick={() => setActivePillarIdx(idx)}
                        className={`w-full rounded-xl px-2.5 py-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-sky-50/80 dark:bg-sky-400/[0.07]'
                            : 'hover:bg-slate-50/75 dark:hover:bg-white/[0.02]'
                        }`}
                      >
                        <h3 className="flex items-center gap-2 font-display text-[13.5px] font-bold text-slate-950 dark:text-white">
                          <span
                            className={`tabular-nums text-xs font-bold transition-colors ${
                              isActive
                                ? 'text-[#0B4DA2] dark:text-sky-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                              isActive
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          />
                          <span>{pillar.title}</span>
                        </h3>
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {pillar.description}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* 3. The Official Distributor Career Path (Sales Consultant to Division President) */}
        <div id="career-path-section" className="mb-14">
          <motion.div
            {...inViewRevealProps(prefersReducedMotion)}
            className="mb-7 flex flex-col gap-5 border-b border-slate-200/80 pb-6 dark:border-white/10 xl:flex-row xl:items-end xl:justify-between"
          >
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                Sales Consultant to Division President
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-extrabold tracking-[-0.03em] text-slate-950 [text-wrap:balance] dark:text-white">
                Your Career Path at Waters Philippines
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300">
                Whether you start part-time as a satisfied Bio Mineral Pot
                user or commit full-time as a family breadwinner, Waters
                Philippines provides a transparent ladder of growth:
              </p>
            </div>

            {/* Interactive Step Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter Waters Philippines distributor career steps"
              className="flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_8px_24px_-12px_rgba(15,35,85,0.12)] no-scrollbar dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.75)]"
            >
              {CAREER_STEP_FILTERS.map((tab) => {
                const active = selectedStep === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => setSelectedStep(tab.id)}
                    className={`relative min-h-[40px] shrink-0 overflow-hidden whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-white dark:text-slate-950'
                        : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion
                            ? undefined
                            : 'stories-career-step-tab'
                        }
                        transition={tabIndicatorTransition(
                          prefersReducedMotion
                        )}
                        className="absolute inset-0 rounded-lg bg-[#0B4DA2] dark:bg-sky-400"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {visibleSteps.length === 1 ? (
              <motion.article
                key={visibleSteps[0].id}
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,35,85,0.16)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] sm:rounded-3xl"
              >
                <span aria-hidden="true" className="studio-rim-top" />
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative flex flex-col items-center justify-center overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#EAF3FF] via-[#F5FAFF] to-[#E2EEFF] p-8 text-center dark:border-white/10 dark:from-[#0C1423] dark:via-[#0F1829] dark:to-[#070B13] lg:col-span-4 lg:border-b-0 lg:border-r">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 left-1/2 h-48 w-44 -translate-x-1/2 -rotate-12 bg-gradient-to-b from-sky-300/30 via-transparent to-transparent blur-2xl dark:from-sky-400/20"
                    />
                    <p className="relative tabular-nums text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                      Career Milestone {visibleSteps[0].stepNumber} &middot;{' '}
                      {visibleSteps[0].stageRole}
                    </p>
                    <div className="relative my-5 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-full border border-[#0B4DA2]/12 dark:border-sky-400/20"
                      />
                      <img
                        src={getProductImage(visibleSteps[0].productId)}
                        alt={visibleSteps[0].productName}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="cf-product-img relative h-full w-auto object-contain"
                      />
                    </div>
                    <p className="relative text-xs font-bold text-slate-950 dark:text-white">
                      {visibleSteps[0].productName}
                    </p>
                    <motion.button
                      type="button"
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() => onBrowseShop(visibleSteps[0].shopCategory)}
                      className="relative mt-2 inline-flex min-h-[34px] items-center gap-1 text-[11px] font-semibold text-[#0B4DA2] hover:underline dark:text-sky-400 cursor-pointer"
                    >
                      <ShoppingBag className="h-3 w-3" />
                      <span>Inspect in Shop</span>
                    </motion.button>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="tabular-nums text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                          {visibleSteps[0].shortLabel} of 4 &middot;{' '}
                          {visibleSteps[0].stageRole}
                        </p>
                        <div className="flex items-center gap-1">
                          <motion.button
                            type="button"
                            disabled={focusedStepIdx <= 0}
                            {...studioIconTapProps(prefersReducedMotion)}
                            onClick={() =>
                              focusedStepIdx > 0 &&
                              setSelectedStep(
                                CAREER_STEPS[focusedStepIdx - 1].id
                              )
                            }
                            aria-label="Previous career step"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] disabled:opacity-35 dark:border-white/12 dark:text-slate-300 dark:hover:border-sky-400/45 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </motion.button>
                          <motion.button
                            type="button"
                            disabled={
                              focusedStepIdx < 0 ||
                              focusedStepIdx >= CAREER_STEPS.length - 1
                            }
                            {...studioIconTapProps(prefersReducedMotion)}
                            onClick={() =>
                              focusedStepIdx < CAREER_STEPS.length - 1 &&
                              setSelectedStep(
                                CAREER_STEPS[focusedStepIdx + 1].id
                              )
                            }
                            aria-label="Next career step"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] disabled:opacity-35 dark:border-white/12 dark:text-slate-300 dark:hover:border-sky-400/45 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 [text-wrap:balance] dark:text-white">
                        {visibleSteps[0].title}
                      </h3>
                      <p className="mt-5 border-t border-slate-200/80 pt-5 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300 sm:text-[15px]">
                        {visibleSteps[0].description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-white/10">
                      <motion.button
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => setSelectedStep('all')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-sky-400 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>View All 4 Career Steps</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        {...studioButtonMotionProps(prefersReducedMotion)}
                        onClick={onNavigateRegistration}
                        className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                      >
                        <span>Join a BOSS Orientation</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
                <span aria-hidden="true" className="studio-rim-bottom" />
              </motion.article>
            ) : (
              <motion.div
                key="all-career-steps-grid"
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="grid grid-cols-1 gap-6 lg:grid-cols-2"
              >
                {visibleSteps.map((step, idx) => (
                  <motion.article
                    key={step.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: -3,
                            transition: { duration: 0.15, ease: STUDIO_EASE },
                          }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.16,
                      delay: prefersReducedMotion ? 0 : Math.min(idx * 0.025, 0.05),
                      ease: STUDIO_EASE,
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-28px_rgba(15,35,85,0.14)] transition-[border-color,box-shadow] duration-200 hover:border-[#0B4DA2]/40 hover:shadow-[0_28px_64px_-24px_rgba(11,77,162,0.22)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] dark:hover:border-sky-400/45 dark:hover:shadow-[0_28px_68px_-22px_rgba(56,189,248,0.2)] sm:rounded-3xl"
                  >
                    <span aria-hidden="true" className="studio-rim-top" />
                    <div className="grid h-full grid-cols-1 items-stretch sm:grid-cols-12">
                      {/* Left Hardware Studio Stage */}
                      <div className="relative flex flex-col items-center justify-between overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#EAF3FF] via-[#F6FAFF] to-[#DCEBFF] px-5 py-5 text-center dark:border-white/10 dark:from-[#0C1423] dark:via-[#0F1829] dark:to-[#070B13] sm:col-span-4 sm:border-b-0 sm:border-r">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-10 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-sky-300/30 blur-2xl dark:bg-sky-400/20"
                        />
                        <div className="relative flex w-full items-center justify-between text-[11px] font-bold text-[#0B4DA2] dark:text-sky-400 sm:justify-center">
                          <span className="tabular-nums">
                            {step.stepNumber} &middot; {step.shortLabel}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 sm:hidden">
                            {step.productName}
                          </span>
                        </div>

                        <div className="relative my-4 flex h-28 w-28 items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-32 sm:w-32">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-1 rounded-full border border-[#0B4DA2]/12 dark:border-sky-400/20"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-1 h-4 w-20 rounded-full bg-[#0B4DA2]/15 blur-lg dark:bg-sky-400/20"
                          />
                          <img
                            src={getProductImage(step.productId)}
                            alt={step.productName}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="cf-product-img relative h-full w-auto object-contain"
                          />
                        </div>

                        <p className="relative hidden text-[11px] font-semibold text-slate-700 dark:text-slate-200 sm:block">
                          {step.productName}
                        </p>
                      </div>

                      {/* Right Spacious Editorial Copy & Studio Footer */}
                      <div className="flex flex-col justify-between p-5 sm:col-span-8 sm:p-6">
                        <div>
                          <p className="tabular-nums text-[11px] font-semibold tracking-[0.03em] text-[#0B4DA2] dark:text-sky-400">
                            Stage {step.stepNumber} of 04 &middot;{' '}
                            {step.stageRole}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.18rem]">
                            {step.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-[1.65] text-slate-600 dark:text-slate-300">
                            {step.description}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                          <motion.button
                            type="button"
                            {...studioTapProps(prefersReducedMotion)}
                            onClick={() => onBrowseShop(step.shopCategory)}
                            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-slate-500 transition-colors hover:text-[#0B4DA2] dark:text-slate-400 dark:hover:text-sky-300 cursor-pointer"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>View {step.productName}</span>
                          </motion.button>

                          <motion.button
                            type="button"
                            {...studioTapProps(prefersReducedMotion)}
                            onClick={() => setSelectedStep(step.id)}
                            className="inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#0B4DA2] transition-colors hover:text-[#083B7E] dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                          >
                            <span>Focus {step.shortLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                    <span aria-hidden="true" className="studio-rim-bottom" />
                  </motion.article>
                ))}
              </motion.div>
            )}
        </div>

        {/* 4. Why Everyday Breadwinners Succeed with Waters Philippines */}
        <motion.article
          id="winning-model-section"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-14 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Intro */}
            <div className="flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-[#F4F8FF] via-[#FAFBFD] to-[#EEF5FF] p-6 dark:border-white/10 dark:from-[#0C1423] dark:via-[#0B101A] dark:to-[#0A101B] sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                  Why Everyday Breadwinners Succeed
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.8rem]">
                  A Business Model Designed to Help Distributors Win
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Every part of the Waters Philippines operating model removes
                  traditional barriers—replacing heavy stock, difficult billing,
                  and high capital risk with head-office backing and 31 years of
                  proven household demand.
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <motion.div
                  key={activeModelPillar.number}
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                >
                  <p className="tabular-nums text-[11px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                    Selected Pillar {activeModelPillar.number} of 04
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                    {activeModelPillar.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {activeModelPillar.signal}
                  </p>
                </motion.div>

                <div className="border-t border-slate-200/70 pt-3.5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <span>
                      Head Office: No. 14 Ilang-Ilang Street, New Manila, Quezon
                      City
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right 4 Winning Model Pillars */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="divide-y divide-slate-200/80 dark:divide-white/10">
                {WINNING_MODEL_PILLARS.map((item, idx) => {
                  const isActive = idx === activeModelIdx;
                  return (
                    <motion.button
                      key={item.number}
                      type="button"
                      aria-pressed={isActive}
                      {...studioTapProps(prefersReducedMotion)}
                      onMouseEnter={() => setActiveModelIdx(idx)}
                      onClick={() => setActiveModelIdx(idx)}
                      className={`grid w-full grid-cols-1 gap-2 rounded-xl py-5 text-left transition-colors first:mt-0 last:mb-0 cursor-pointer sm:grid-cols-12 sm:gap-4 ${
                        isActive
                          ? 'bg-sky-50/75 dark:bg-sky-400/[0.06]'
                          : 'hover:bg-slate-50/70 dark:hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="px-3 sm:col-span-5">
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`tabular-nums font-display text-sm font-bold transition-colors ${
                              isActive
                                ? 'text-[#0B4DA2] dark:text-sky-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {item.number}.
                          </span>
                          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1 pl-6 text-[11px] font-medium text-[#0B4DA2] dark:text-sky-400/90">
                          {item.signal}
                        </p>
                      </div>
                      <p className="px-3 pl-9 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:col-span-7 sm:pl-3">
                        {item.description}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* Executive Continuity: Founder & President/CEO */}
        <motion.div
          id="leadership-continuity"
          {...inViewRevealProps(prefersReducedMotion)}
          className="mb-14"
        >
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="tabular-nums text-xs font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                31 Years of Continuity &middot; 1995–2026
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.8rem]">
                Guided by Leadership &amp; Mentorship
              </h2>
            </div>
            <p className="tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
              Founder Josiah Go &amp; President &amp; CEO Calel Gosingtian
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {LEADERSHIP_PROFILES.map((leader, idx) => {
              const hasFailed = Boolean(portraitLoadFailed[leader.id]);
              return (
                <motion.article
                  key={leader.id}
                  {...inViewRevealProps(prefersReducedMotion, idx * 0.06)}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -3,
                          transition: { duration: 0.22, ease: STUDIO_EASE },
                        }
                  }
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,35,85,0.16)] transition-[border-color,box-shadow] duration-200 hover:border-[#0B4DA2]/40 hover:shadow-[0_28px_72px_-24px_rgba(11,77,162,0.2)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] dark:hover:border-sky-400/45 sm:rounded-3xl"
                >
                  <span aria-hidden="true" className="studio-rim-top" />
                  <div className="grid h-full grid-cols-1 items-stretch sm:grid-cols-12">
                    <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-slate-200/80 bg-[#0B1322] dark:border-white/10 sm:col-span-5 sm:aspect-auto sm:h-full sm:border-b-0 sm:border-r">
                      {hasFailed ? (
                        <div className="flex h-full min-h-[240px] w-full items-center justify-center bg-gradient-to-br from-[#0F1B2E] to-[#080E1A] font-display text-3xl font-bold text-sky-300">
                          {leader.initials}
                        </div>
                      ) : (
                        <img
                          src={leader.imageSrc}
                          alt={`${leader.name}, ${leader.role} of Waters Philippines`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setPortraitLoadFailed((prev) => ({
                              ...prev,
                              [leader.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810]/75 via-transparent to-transparent sm:from-[#050810]/55"
                      />
                      <div className="pointer-events-none absolute inset-x-4 bottom-3 sm:hidden">
                        <p className="text-[11px] font-semibold text-sky-300">
                          {leader.role}
                        </p>
                        <p className="font-display text-lg font-bold text-white">
                          {leader.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-7">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-[#0B4DA2] dark:text-sky-400">
                          {leader.role}
                        </span>{' '}
                        &middot;{' '}
                        <span className="tabular-nums">{leader.tenure}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {leader.subtitle}
                      </p>
                      <p className="mt-4 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                        {leader.summary}
                      </p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="studio-rim-bottom" />
                </motion.article>
              );
            })}
          </div>
        </motion.div>

        {/* 5. Obsidian Cinema Conversion Stage */}
        <motion.div
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-[#0A1324] via-[#0B111E] to-[#050810] p-6 text-white shadow-[0_32px_84px_-24px_rgba(6,12,26,0.65)] dark:border-white/14 dark:shadow-[0_36px_96px_-22px_rgba(0,0,0,0.94)] sm:rounded-3xl sm:p-9"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-sky-400/18 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.02em] text-sky-300">
                Waters Philippines Inc. &middot; 1995–2026
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white [text-wrap:balance] sm:text-[1.85rem]">
                Building Dreams. Changing Lives. Together.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                Take your first step from Sales Consultant toward financial
                freedom—attend a free Business Opportunity Service Seminar
                (BOSS) or connect with Waters Philippines today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                {...studioButtonMotionProps(prefersReducedMotion)}
                onClick={onNavigateRegistration}
                className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] transition-colors duration-150 hover:bg-sky-100 cursor-pointer"
              >
                <UserPlus className="h-4 w-4 text-[#0B4DA2]" />
                <span>Join a BOSS Orientation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
              <motion.button
                type="button"
                {...studioButtonMotionProps(prefersReducedMotion)}
                onClick={() => {
                  setSelectedStep('all');
                  smoothScrollToSection('division-presidents-spotlight');
                }}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/18 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400/55 hover:bg-white/[0.1] cursor-pointer"
              >
                <Award className="h-4 w-4 text-sky-300" />
                <span>Explore Success Stories</span>
              </motion.button>
            </div>
          </div>

          <div className="relative mt-6 border-t border-white/12 pt-4 text-xs text-slate-400">
            Waters Philippines, Inc. &bull; No. 14 Ilang-Ilang Street, Barangay
            Mariana, New Manila, Quezon City &bull; Official Stories:{' '}
            <span className="font-semibold text-slate-200">
              waters.com.ph/success-stories
            </span>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.div>
      </div>

      {/* Full-Resolution Studio Portrait Lightbox */}
      <AnimatePresence>
        {portraitLightboxOpen && (
          <motion.div
            key="division-presidents-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Division Presidents & Distributors Studio Portrait"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setPortraitLightboxOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md dark:bg-black/88 sm:p-6"
          >
            <motion.div
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/14 bg-[#070B14] text-white shadow-[0_36px_100px_-20px_rgba(0,0,0,0.95)] sm:rounded-3xl"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-6">
                <div>
                  <p className="text-xs font-semibold text-sky-300">
                    Celebrating Financial Freedom &middot; 1995–2026
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Waters Philippines Inc. &middot; Division Presidents &amp;
                    Distributors
                  </p>
                </div>
                <motion.button
                  type="button"
                  {...studioIconTapProps(prefersReducedMotion)}
                  onClick={() => setPortraitLightboxOpen(false)}
                  aria-label="Close studio portrait"
                  className="grid min-h-[40px] min-w-[40px] shrink-0 place-items-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </motion.button>
              </div>

              <div className="relative aspect-[4/3] max-h-[75dvh] w-full bg-[#050810]">
                <img
                  src={divisionPresidentsImg}
                  alt="Waters Philippines Inc. Division Presidents and Distributors editorial studio portrait"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain object-center"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3 text-[11px] text-slate-300 sm:px-6">
                <span>
                  Official Division President &amp; distributor archive
                </span>
                <span className="font-semibold text-sky-300">
                  waters.com.ph/success-stories
                </span>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
