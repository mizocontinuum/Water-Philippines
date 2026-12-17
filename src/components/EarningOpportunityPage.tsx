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
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  MapPin,
  Maximize2,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import homeDetoxDemoImg from '../assets/images/home_detox_demo_studio_1797324577989.jpg';
import bossSeminarImg from '../assets/images/boss_seminar_studio_1797324578728.jpg';
import mentorshipStudioImg from '../assets/images/filipino_leadership_mentorship_1797324580480.jpg';
import {
  SHOP_CATALOG,
  WATERS_PRODUCTS,
  type ShopCategory,
} from '../data/products';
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

type StreamFilter =
  | 'all'
  | 'stream-1'
  | 'stream-2'
  | 'stream-3'
  | 'stream-4'
  | 'stream-5';

interface CorePillar {
  id: string;
  index: string;
  shortTab: string;
  title: string;
  headline: string;
  summary: string;
  mechanicPoints: string[];
  productId: string;
}

interface IncomeStreamItem {
  id: Exclude<StreamFilter, 'all'>;
  number: string;
  shortLabel: string;
  tag: string;
  title: string;
  howItWorks: string;
  mechanics: string[];
  productId: string;
  productName: string;
  shopCategory: ShopCategory;
}

interface DemoStep {
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  outcome: string;
}

interface SupportPillar {
  number: string;
  title: string;
  role: string;
  description: string;
}

interface RankTier {
  step: string;
  rank: string;
  focus: string;
  unlocks: string;
  scope: string;
}

interface InstallmentBenchmark {
  id: 'bmp-400' | 'bmp-1000' | 'bmp-2000';
  name: string;
  shortName: string;
  cashPrice: number;
  downpayment: number;
  monthly: number;
}

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
}

const INSTALLMENT_BENCHMARKS: InstallmentBenchmark[] = [
  {
    id: 'bmp-400',
    name: 'BMP 400 Compact',
    shortName: 'BMP 400',
    cashPrice: 22800,
    downpayment: 1650,
    monthly: 1120,
  },
  {
    id: 'bmp-1000',
    name: 'BMP 1000 Noah+',
    shortName: 'BMP 1000 Noah+',
    cashPrice: 25800,
    downpayment: 1888,
    monthly: 1250,
  },
  {
    id: 'bmp-2000',
    name: 'BMP 2000 Noah+',
    shortName: 'BMP 2000 Noah+',
    cashPrice: 46800,
    downpayment: 3500,
    monthly: 2300,
  },
];

const HERO_BENCHMARKS = [
  {
    index: '01',
    metric: '₱1,650 Down',
    title: 'In-House Installment Access',
    detail:
      'Low downpayments (₱1,650–₱3,500) and monthly plans starting at ₱1,120/mo help families choose clean mineralized water over ongoing jug refills.',
  },
  {
    index: '02',
    metric: '5 Layers',
    title: 'Multi-Stream Compensation',
    detail:
      'Combine direct retail & installment commissions, team overrides, rank bracket upgrades, repeat filter renewals, and performance incentives.',
  },
  {
    index: '03',
    metric: '~2 Years',
    title: 'Recurring Filter Pipeline',
    detail:
      'Because Bio Mineral Pot units serve Filipino kitchens for 10 to 20+ years, every household closed generates repeat cartridge & mineral renewals.',
  },
];

const CORE_MODEL_PILLARS: CorePillar[] = [
  {
    id: 'direct-selling',
    index: '01',
    shortTab: 'Direct Selling',
    title: 'Person-to-Person Direct Selling',
    headline: 'High-trust kitchen demonstrations over shelf guesswork',
    summary:
      'Instead of paying supermarket listing fees or waiting for cold foot traffic, independent distributors demonstrate Waters purifiers directly inside Filipino homes where clean drinking water is a daily priority.',
    mechanicPoints: [
      'Live side-by-side tap water testing proves mineral & alkaline performance visually.',
      'Replaces ongoing 5-gallon refilling jug expenses with a durable household appliance.',
      'Warm referrals from satisfied households fuel steady personal retail closes.',
    ],
    productId: 'bmp-1000',
  },
  {
    id: 'mlm-leverage',
    index: '02',
    shortTab: 'Team Leverage',
    title: 'Multi-Level Team Duplication (MLM)',
    headline: 'Scale beyond solo hours by mentoring active builders',
    summary:
      'Distributors can stay solo sellers or build an accredited sales organization. As you recruit, train, and coach Sales Consultants, group volume unlocks structured override commissions across leadership tiers.',
    mechanicPoints: [
      'Product-backed compensation aligned with ethical DSAP / DTI 8-Point Test standards.',
      'Overrides reward real unit volume and genuine field coaching—never recruitment fees alone.',
      'Clear progression from Sales Consultant to Team Leader and Division President.',
    ],
    productId: 'bmp-2000',
  },
  {
    id: 'installment-financing',
    index: '03',
    shortTab: 'In-House Credit',
    title: 'In-House Installment Financing',
    headline: 'Low downpayment removes the full-cash barrier for families',
    summary:
      'Requiring ₱22,800 to ₱46,800+ cash upfront stalls household decisions. Waters Philippines provides in-house installment plans with low downpayments and manageable monthly terms—making closing dramatically easier.',
    mechanicPoints: [
      'BMP 400 starts at ₱1,650 downpayment · ₱1,120/mo (vs. ₱22,800 cash).',
      'BMP 1000 Noah+ starts at ₱1,888 downpayment · ₱1,250/mo (vs. ₱25,800 cash).',
      'WPI Head Office handles credit vetting, delivery, and monthly billing—zero chasing payments.',
    ],
    productId: 'bmp-400',
  },
];

const STREAM_FILTERS: { id: StreamFilter; label: string }[] = [
  { id: 'all', label: 'All 5 Income Streams' },
  { id: 'stream-1', label: '01 · Direct & Installment' },
  { id: 'stream-2', label: '02 · Team Overrides' },
  { id: 'stream-3', label: '03 · Rank Ladder' },
  { id: 'stream-4', label: '04 · Repeat Filters' },
  { id: 'stream-5', label: '05 · Incentives' },
];

const INCOME_STREAMS: IncomeStreamItem[] = [
  {
    id: 'stream-1',
    number: '01',
    shortLabel: 'Stream 01',
    tag: 'Cash & Financed Sales',
    title: 'Direct Retail & Installment Commissions',
    howItWorks:
      'Earn direct commission on every personal unit closed—whether the household pays full cash or chooses an in-house monthly installment plan.',
    mechanics: [
      'Full cash transactions deliver immediate retail commission upon verified payment and release.',
      'On approved installment orders, WPI finances the balance while you earn direct commission without personally fronting stock or waiting 24 months to collect.',
      'Low downpayments (₱1,650–₱3,500) let breadwinners convert prospects faster than cash-only competitors.',
    ],
    productId: 'bmp-1000',
    productName: 'BMP 1000 NOAH+',
    shopCategory: 'Table Top',
  },
  {
    id: 'stream-2',
    number: '02',
    shortLabel: 'Stream 02',
    tag: 'Group Volume Leverage',
    title: 'Team Overrides & Leadership Bonuses',
    howItWorks:
      'Recruit, train, and duplicate independent Sales Consultants so your earnings grow from your team’s collective product sales volume.',
    mechanics: [
      'When consultants you mentor close cash or installment units, you earn structured override differentials on group volume.',
      'Weekly BOSS sessions and demo coaching accelerate how quickly new recruits record their first closes.',
      'Bonuses remain strictly anchored to verified unit deliveries and active organizational mentorship.',
    ],
    productId: 'bmp-2000',
    productName: 'BMP 2000 NOAH+',
    shopCategory: 'Table Top',
  },
  {
    id: 'stream-3',
    number: '03',
    shortLabel: 'Stream 03',
    tag: 'Career Progression',
    title: 'Rank Advancement Ladder',
    howItWorks:
      'Advance through structured performance milestones—from entry-level Sales Consultant up to Division President—unlocking higher brackets at each rank.',
    mechanics: [
      'Each promotion raises your personal commission bracket and deepens multi-tier group override percentages.',
      'Advancement criteria combine sustained personal/group unit volume with leadership development.',
      'Reaching Division President positions you at the top distributor leadership tier in Waters Philippines.',
    ],
    productId: 'bmp-1100a',
    productName: 'BMP 1100A H/C',
    shopCategory: 'Dispensers',
  },
  {
    id: 'stream-4',
    number: '04',
    shortLabel: 'Stream 04',
    tag: 'Recurring Servicing',
    title: 'Repeat Consumables & Maintenance Income',
    howItWorks:
      'Because Waters units stay in Filipino kitchens for 10 to 20+ years, every closed purifier creates long-term recurring replacement filter demand.',
    mechanics: [
      'Main filter cartridges, ceramic domes, and mineral media require periodic replacement roughly every 2 years.',
      'Consistent after-sales follow-up builds trusted household relationships that yield repeat consumable commissions.',
      'Satisfied long-term filter clients frequently upgrade to hot & cold dispensers or gift units to relatives.',
    ],
    productId: 'bmp-1000-main-filter',
    productName: 'BMP 1000 Main Filter',
    shopCategory: 'Replacement Filters',
  },
  {
    id: 'stream-5',
    number: '05',
    shortLabel: 'Stream 05',
    tag: 'Milestones & Rewards',
    title: 'Performance, Travel & Lifestyle Incentives',
    howItWorks:
      'Top-performing consultants and leadership builders qualify for company-sponsored bonuses, travel awards, and long-term asset programs.',
    mechanics: [
      'Quarterly and annual production qualifiers unlock additional cash performance bonuses.',
      'Local and international travel incentives recognize consistent personal and division milestones.',
      'Long-term car and housing support programs reward sustained executive-tier leadership growth.',
    ],
    productId: 'bmp-1100',
    productName: 'BMP 1100 NOAH',
    shopCategory: 'Table Top',
  },
];

const RANK_LADDER: RankTier[] = [
  {
    step: '01',
    rank: 'Sales Consultant',
    focus: 'Personal Demos & First Closes',
    unlocks:
      'Entry direct retail & installment commission bracket with full access to WPI in-house credit financing.',
    scope: 'Individual households via Home Detox Parties',
  },
  {
    step: '02',
    rank: 'Senior Consultant',
    focus: 'Consistent Monthly Volume',
    unlocks:
      'Higher personal commission bracket plus eligibility to sponsor and mentor new field trainees.',
    scope: 'Personal production + early apprentice coaching',
  },
  {
    step: '03',
    rank: 'Team Leader / Manager',
    focus: 'Duplicating an Active Group',
    unlocks:
      'Group sales volume override bonuses, leadership recognition, and travel incentive qualifiers.',
    scope: 'Coordinating weekly demos across multiple consultants',
  },
  {
    step: '04',
    rank: 'Division President',
    focus: 'Multi-Tier Sales Organization',
    unlocks:
      'Top commission and deep override brackets alongside executive car, housing, and annual bonus programs.',
    scope: 'Leading regional divisions across Metro Manila & provinces',
  },
];

const DEMO_WORKFLOW: DemoStep[] = [
  {
    number: '01',
    title: 'Invite via Warm Host — Zero Cold-Calling',
    subtitle: 'Home Detox Party Setup',
    detail:
      'Instead of knocking on strangers’ doors, distributors partner with a satisfied customer or relative to host a casual 45-minute gathering of neighbors, coworkers, or church friends.',
    outcome: 'Warm living-room audience',
  },
  {
    number: '02',
    title: 'Run Free In-Home Water Quality Tests',
    subtitle: 'Visible Kitchen Proof',
    detail:
      'Using simple side-by-side water testing on the family’s tap water and refilling-station jug water, homeowners see dissolved impurities, chlorine reaction, and mineral balance with their own eyes.',
    outcome: 'Skepticism turns into curiosity',
  },
  {
    number: '03',
    title: 'Live Bio Mineral Pot Noah+ Demonstration',
    subtitle: 'Taste & Cost Comparison',
    detail:
      'Pour crisp mineralized alkaline water straight from the demo pot and compare ₱1,120–₱1,250 monthly installment terms against what the family already spends buying 5-gallon jugs every week.',
    outcome: 'Immediate household affordability',
  },
  {
    number: '04',
    title: 'Close via WPI Credit & Book Next Host',
    subtitle: 'Built-In Referral Engine',
    detail:
      'Submit the buyer’s cash or installment form directly to WPI Head Office for delivery—and invite attendees who want to earn or host to schedule the next Home Detox Party.',
    outcome: 'Self-sustaining lead pipeline',
  },
];

const SUPPORT_PILLARS: SupportPillar[] = [
  {
    number: '01',
    title: 'Business Opportunity Service Seminar (BOSS)',
    role: 'Transparent First Look',
    description:
      'Every prospective distributor starts by attending a free BOSS orientation—seeing the 3-in-1 water science, live product demonstrations, and official WPI compensation structure with zero obligation.',
  },
  {
    number: '02',
    title: 'Sales Consultant Orientation & Field Workshops',
    role: 'Practical Sales Readiness',
    description:
      'Structured onboarding trains you step-by-step on setting up Home Detox Parties, running water quality tests, presenting cash vs. installment options, and submitting clean credit applications.',
  },
  {
    number: '03',
    title: 'Hands-On Mentorship from Active Leaders',
    role: 'Guided First Closes',
    description:
      'New Sales Consultants never walk into their first living-room demo alone—experienced Team Leaders and Division Presidents co-present your early demos while you build confidence.',
  },
  {
    number: '04',
    title: 'Head-Office Financing, Delivery & Logistics',
    role: 'No Bulky Inventory Required',
    description:
      'Because Waters Philippines’ New Manila headquarters handles installment credit evaluation, warehouse dispatch, monthly customer billing, and After-Sales servicing, you avoid costly stock hoarding.',
  },
];

const QUICK_JUMP_LINKS = [
  { label: 'Core Model', targetId: 'earning-core-model' },
  { label: '5 Income Streams', targetId: 'earning-income-streams' },
  { label: 'Rank Ladder', targetId: 'earning-rank-ladder' },
  { label: 'Home Detox Demo', targetId: 'earning-sales-system' },
  { label: 'Support & BOSS', targetId: 'earning-support-ecosystem' },
  { label: 'PHP Scenarios', targetId: 'earning-scenarios' },
];

interface EarningOpportunityPageProps {
  onBackHome: () => void;
  onNavigateRegistration: () => void;
  onNavigateContact: () => void;
  onBrowseShop: (category?: ShopCategory) => void;
}

export function EarningOpportunityPage({
  onBackHome,
  onNavigateRegistration,
  onNavigateContact,
  onBrowseShop,
}: EarningOpportunityPageProps) {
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
  const [activeCoreIdx, setActiveCoreIdx] = useState(0);
  const [selectedStream, setSelectedStream] = useState<StreamFilter>('all');
  const [activeRankIdx, setActiveRankIdx] = useState(0);
  const [activeDemoIdx, setActiveDemoIdx] = useState(0);
  const [activeSupportIdx, setActiveSupportIdx] = useState(0);
  const [partTimeUnits, setPartTimeUnits] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [partTimeModelId, setPartTimeModelId] =
    useState<InstallmentBenchmark['id']>('bmp-1000');
  const [builderPersonalUnits, setBuilderPersonalUnits] = useState<
    3 | 4 | 5 | 6
  >(4);
  const [teamBuilders, setTeamBuilders] = useState<3 | 6 | 10>(6);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 45 });
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const tiltRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto]);

  const activeCore = CORE_MODEL_PILLARS[activeCoreIdx] ?? CORE_MODEL_PILLARS[0];
  const activeRank = RANK_LADDER[activeRankIdx] ?? RANK_LADDER[0];
  const activeDemo = DEMO_WORKFLOW[activeDemoIdx] ?? DEMO_WORKFLOW[0];
  const activeSupport =
    SUPPORT_PILLARS[activeSupportIdx] ?? SUPPORT_PILLARS[0];

  const getProduct = (id: string) =>
    [...WATERS_PRODUCTS, ...SHOP_CATALOG].find((p) => p.id === id) ??
    WATERS_PRODUCTS[1];

  const coreProduct = getProduct(activeCore.productId);

  const visibleStreams =
    selectedStream === 'all'
      ? INCOME_STREAMS
      : INCOME_STREAMS.filter((s) => s.id === selectedStream);

  const focusedStreamIdx =
    visibleStreams.length === 1
      ? INCOME_STREAMS.findIndex((s) => s.id === visibleStreams[0].id)
      : -1;

  const cycleCore = (delta: number) => {
    setActiveCoreIdx(
      (prev) =>
        (prev + delta + CORE_MODEL_PILLARS.length) % CORE_MODEL_PILLARS.length
    );
  };

  const cycleDemo = (delta: number) => {
    setActiveDemoIdx(
      (prev) => (prev + delta + DEMO_WORKFLOW.length) % DEMO_WORKFLOW.length
    );
  };

  const selectedModel =
    INSTALLMENT_BENCHMARKS.find((m) => m.id === partTimeModelId) ??
    INSTALLMENT_BENCHMARKS[1];
  const partTimeGrossPhp = partTimeUnits * selectedModel.cashPrice;
  const partTimeDownpaymentPhp = partTimeUnits * selectedModel.downpayment;
  const partTimeAnnualHouseholds = partTimeUnits * 12;

  const builderTeamUnits =
    teamBuilders === 3 ? 8 : teamBuilders === 6 ? 16 : 26;
  const builderTotalUnits = builderPersonalUnits + builderTeamUnits;
  const builderPersonalGrossPhp = builderPersonalUnits * 25800;
  const builderGroupGrossPhp = builderTeamUnits * 25800;
  const builderTotalGrossPhp = builderTotalUnits * 25800;
  const personalSharePercent = Math.round(
    (builderPersonalUnits / builderTotalUnits) * 100
  );
  const alignedRankLabel =
    teamBuilders === 3
      ? 'Senior Consultant -> Team Leader'
      : teamBuilders === 6
        ? 'Team Leader / Manager'
        : 'Division President Trajectory';

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="earning-opportunity-page"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EAF3FF] via-[#F6FAFF] to-[#FFFFFF] pb-20 pt-6 text-slate-900 dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] dark:text-slate-100 sm:pt-8"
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
            Waters Philippines Inc. (WPI) &middot; Distributor Earning Guide
            &middot; PHP (₱)
          </p>
        </div>

        {/* Hero Section */}
        <div className="mb-16 pt-6 sm:pt-8">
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
              <p className="tabular-nums text-[13px] font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                Waters Philippines Distributor Career &amp; Compensation Guide
              </p>
              <h1 className="mt-3 max-w-[19ch] font-display text-[clamp(2.2rem,4vw,3.65rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-slate-950 [text-wrap:balance] dark:text-white">
                How Distributors Earn with{' '}
                <span className="text-[#0B4DA2] dark:bg-gradient-to-r dark:from-sky-300 dark:via-sky-400 dark:to-cyan-300 dark:bg-clip-text dark:text-transparent">
                  Waters Philippines Inc.
                </span>
              </h1>
              <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
                A transparent, 31-year livelihood built for the Philippine
                market—pairing direct-selling commissions, structured team
                overrides, and 2-year repeat filter renewals with company-backed
                in-house installment financing so households say yes without
                upfront cash shock.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={onNavigateRegistration}
                  className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_32px_-10px_rgba(11,77,162,0.55)] transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_32px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Register for BOSS Seminar</span>
                </motion.button>
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={onNavigateContact}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
                >
                  <CalendarCheck className="h-4 w-4 text-[#0B4DA2] dark:text-sky-400" />
                  <span>Schedule 1-on-1 Orientation</span>
                </motion.button>
              </div>

              <nav
                aria-label="Earning Opportunity sections"
                className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/75 pt-4 dark:border-white/10"
              >
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  Guide Index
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

            {/* Right Interactive Hybrid Model Studio Stage */}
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
                    background: `radial-gradient(circle 260px at ${stageTilt.gx}% ${stageTilt.gy}%, rgba(56, 189, 248, 0.24), transparent 72%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-1/2 h-64 w-56 -translate-x-1/2 -rotate-12 bg-gradient-to-b from-sky-300/35 via-sky-200/10 to-transparent blur-2xl dark:from-sky-400/22 dark:via-cyan-400/8"
                />

                <div className="relative flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                    Hybrid Engine &middot; Pillar {activeCore.index}
                  </span>
                  <div className="flex items-center gap-1">
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleCore(-1)}
                      aria-label="Previous business pillar"
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-white/80 hover:text-[#0B4DA2] dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </motion.button>
                    <span className="tabular-nums min-w-[2.75rem] text-center text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {activeCore.index} / 0{CORE_MODEL_PILLARS.length}
                    </span>
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleCore(1)}
                      aria-label="Next business pillar"
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-white/80 hover:text-[#0B4DA2] dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </div>

                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { rotateX: stageTilt.rx, rotateY: stageTilt.ry }
                  }
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative my-4 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-[#0B4DA2]/14 dark:border-sky-400/20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full border border-[#0B4DA2]/8 dark:border-white/[0.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 h-6 w-32 rounded-full bg-[#0B4DA2]/18 blur-xl dark:bg-sky-400/25"
                  />
                  <motion.img
                    key={coreProduct.id}
                    src={coreProduct.image}
                    alt={coreProduct.title}
                    referrerPolicy="no-referrer"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.14, ease: STUDIO_EASE }}
                    className="cf-product-img relative h-full w-auto object-contain"
                  />
                </motion.div>

                <motion.div
                  key={activeCore.id}
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="relative min-h-[4.5rem] max-w-sm"
                >
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {activeCore.title}
                  </p>
                  <p className="tabular-nums mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {coreProduct.title} &middot; {coreProduct.downpayment}{' '}
                    &middot; {coreProduct.monthly}
                  </p>
                </motion.div>
              </div>

              <div
                role="tablist"
                aria-label="Waters hybrid model pillars"
                className="grid grid-cols-3 divide-x divide-slate-200/80 border-t border-slate-200/80 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#090D16]"
              >
                {CORE_MODEL_PILLARS.map((pillar, idx) => {
                  const active = idx === activeCoreIdx;
                  return (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() => setActiveCoreIdx(idx)}
                      className={`relative flex min-h-[54px] flex-col items-center justify-center px-2 py-2.5 transition-colors cursor-pointer ${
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
                              : 'earning-hero-pillar-bar'
                          }
                          transition={tabIndicatorTransition(
                            prefersReducedMotion
                          )}
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-[#0B4DA2] dark:bg-sky-400"
                        />
                      )}
                      <span className="tabular-nums font-display text-[11px] font-bold">
                        {pillar.index}
                      </span>
                      <span className="mt-0.5 truncate text-[11px] font-medium">
                        {pillar.shortTab}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </div>

          {/* Full-Width 3-Column Studio Benchmark Strip */}
          <motion.div
            {...inViewRevealProps(prefersReducedMotion, 0.04)}
            className="relative mt-9 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_18px_48px_-26px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl"
          >
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {HERO_BENCHMARKS.map((item) => (
                <div
                  key={item.index}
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
                  <h2 className="mt-1.5 font-display text-sm font-bold text-slate-950 dark:text-white">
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

        {/* 1. The Core Business Model (Why It Works) */}
        <motion.article
          id="earning-core-model"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-16 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-28px_rgba(15,35,85,0.16)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.9)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Strategic Rationale + Mentorship Cinema Frame */}
            <div className="flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-[#F4F8FF] via-[#FAFBFD] to-[#EEF5FF] p-6 dark:border-white/10 dark:from-[#0C1423] dark:via-[#0B101A] dark:to-[#0A101B] sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
              <div>
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  01 &middot; The Core Business Model
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.75rem]">
                  Why Hybrid Direct-Selling + MLM + In-House Financing Works
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Asking everyday Filipino households for{' '}
                  <strong className="font-semibold text-slate-950 dark:text-white">
                    ₱22,800 to ₱46,800+ cash upfront
                  </strong>{' '}
                  stalls decisions. Waters Philippines replaces upfront friction
                  with low downpayments and monthly plans comparable to weekly
                  refilling jug budgets.
                </p>
              </div>

              {/* Documentary Studio Leadership Image */}
              <div className="group relative mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-[#0A1220] dark:border-white/12">
                {!failedImages['mentorship'] ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={mentorshipStudioImg}
                      alt="Waters Philippines field mentorship and consultant coaching around water demonstrations"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed('mentorship')}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-[#050811]/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div>
                        <p className="text-[11px] font-semibold text-sky-300">
                          Field Mentorship &amp; Credit Support
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-white">
                          Distributors close &amp; coach; Head Office handles
                          credit &amp; delivery
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        {...studioIconTapProps(prefersReducedMotion)}
                        onClick={() =>
                          setLightboxPhoto({
                            src: mentorshipStudioImg,
                            title: 'Waters Philippines Mentorship & Field Coaching',
                            caption:
                              'Consultants build steady personal sales and duplicate team habits with active leadership guidance.',
                          })
                        }
                        aria-label="Inspect mentorship photo"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-[#0D1628] to-[#070B14] p-6 text-center">
                    <Users className="h-7 w-7 text-sky-400" />
                    <p className="mt-2 text-xs font-semibold text-white">
                      Mentorship &amp; In-House Credit Support
                    </p>
                  </div>
                )}
              </div>

              {/* Clean Tabular Closing Advantage Comparison */}
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  Household Closing Advantage (Cash vs. Installment)
                </p>
                <div className="mt-3 space-y-2.5 text-xs">
                  {INSTALLMENT_BENCHMARKS.map((m, idx) => (
                    <div
                      key={m.id}
                      className={`flex items-center justify-between gap-2 ${
                        idx < INSTALLMENT_BENCHMARKS.length - 1
                          ? 'border-b border-slate-200/60 pb-2 dark:border-white/[0.07]'
                          : ''
                      }`}
                    >
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {m.shortName}{' '}
                        <span className="tabular-nums text-slate-400 dark:text-slate-500">
                          (₱{m.cashPrice.toLocaleString('en-PH')})
                        </span>
                      </span>
                      <span className="tabular-nums font-bold text-[#0B4DA2] dark:text-sky-400">
                        ₱{m.downpayment.toLocaleString('en-PH')} down &middot;
                        ₱{m.monthly.toLocaleString('en-PH')}/mo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive Three-Engine Breakdown */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="divide-y divide-slate-200/80 dark:divide-white/10">
                {CORE_MODEL_PILLARS.map((pillar, idx) => {
                  const isActive = idx === activeCoreIdx;
                  return (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      aria-pressed={isActive}
                      {...studioTapProps(prefersReducedMotion)}
                      onMouseEnter={() => setActiveCoreIdx(idx)}
                      onClick={() => setActiveCoreIdx(idx)}
                      className={`w-full rounded-xl px-4 py-5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-sky-50/85 dark:bg-sky-400/[0.07]'
                          : 'hover:bg-slate-50/75 dark:hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="flex items-baseline gap-2.5 font-display text-base font-bold text-slate-950 dark:text-white">
                          <span
                            className={`tabular-nums text-sm font-bold ${
                              isActive
                                ? 'text-[#0B4DA2] dark:text-sky-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {pillar.index}.
                          </span>
                          <span>{pillar.title}</span>
                        </h3>
                        <span className="text-[11px] font-semibold text-[#0B4DA2] dark:text-sky-400">
                          {pillar.shortTab}
                        </span>
                      </div>

                      <p className="mt-2 pl-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pillar.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 pl-6">
                        {pillar.mechanicPoints.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* 2. The 5 Primary Streams of Income */}
        <div id="earning-income-streams" className="mb-16">
          <motion.div
            {...inViewRevealProps(prefersReducedMotion)}
            className="mb-7 flex flex-col gap-5 border-b border-slate-200/80 pb-6 dark:border-white/10 xl:flex-row xl:items-end xl:justify-between"
          >
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                02 &middot; Compensation Architecture
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.03em] text-slate-950 [text-wrap:balance] dark:text-white">
                The 5 Primary Streams of Income
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300">
                Distributors earn across five complementary layers—from
                immediate personal closes to team overrides, rank bracket
                upgrades, and repeat 2-year filter servicing:
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter Waters Philippines 5 income streams"
              className="flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_8px_24px_-12px_rgba(15,35,85,0.12)] no-scrollbar dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.75)]"
            >
              {STREAM_FILTERS.map((tab) => {
                const active = selectedStream === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => setSelectedStream(tab.id)}
                    className={`relative min-h-[40px] shrink-0 overflow-hidden whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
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
                            : 'earning-stream-tab'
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

          {visibleStreams.length === 1 ? (
              <motion.article
                key={visibleStreams[0].id}
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,35,85,0.16)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] sm:rounded-3xl"
              >
                <span aria-hidden="true" className="studio-rim-top" />
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative flex flex-col items-center justify-center overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#EAF3FF] via-[#F5FAFF] to-[#E2EEFF] p-8 text-center dark:border-white/10 dark:from-[#0C1423] dark:via-[#0F1829] dark:to-[#070B13] lg:col-span-4 lg:border-b-0 lg:border-r">
                    <p className="relative tabular-nums text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                      {visibleStreams[0].shortLabel} &middot;{' '}
                      {visibleStreams[0].tag}
                    </p>
                    <div className="relative my-5 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-full border border-[#0B4DA2]/12 dark:border-sky-400/20"
                      />
                      <img
                        src={getProduct(visibleStreams[0].productId).image}
                        alt={visibleStreams[0].productName}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="cf-product-img relative h-full w-auto object-contain"
                      />
                    </div>
                    <p className="relative text-xs font-bold text-slate-950 dark:text-white">
                      {visibleStreams[0].productName}
                    </p>
                    <motion.button
                      type="button"
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() =>
                        onBrowseShop(visibleStreams[0].shopCategory)
                      }
                      className="relative mt-2 inline-flex min-h-[36px] items-center gap-1 text-[11px] font-semibold text-[#0B4DA2] hover:underline dark:text-sky-400 cursor-pointer"
                    >
                      <ShoppingBag className="h-3 w-3" />
                      <span>View in Shop</span>
                    </motion.button>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="tabular-nums text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                          Income Stream {visibleStreams[0].number} of 05
                        </p>
                        <div className="flex items-center gap-1">
                          <motion.button
                            type="button"
                            disabled={focusedStreamIdx <= 0}
                            {...studioIconTapProps(prefersReducedMotion)}
                            onClick={() =>
                              focusedStreamIdx > 0 &&
                              setSelectedStream(
                                INCOME_STREAMS[focusedStreamIdx - 1].id
                              )
                            }
                            aria-label="Previous income stream"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] disabled:opacity-35 dark:border-white/12 dark:text-slate-300 dark:hover:border-sky-400/45 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </motion.button>
                          <motion.button
                            type="button"
                            disabled={
                              focusedStreamIdx < 0 ||
                              focusedStreamIdx >= INCOME_STREAMS.length - 1
                            }
                            {...studioIconTapProps(prefersReducedMotion)}
                            onClick={() =>
                              focusedStreamIdx < INCOME_STREAMS.length - 1 &&
                              setSelectedStream(
                                INCOME_STREAMS[focusedStreamIdx + 1].id
                              )
                            }
                            aria-label="Next income stream"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] disabled:opacity-35 dark:border-white/12 dark:text-slate-300 dark:hover:border-sky-400/45 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 [text-wrap:balance] dark:text-white">
                        {visibleStreams[0].title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                        {visibleStreams[0].howItWorks}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                        {visibleStreams[0].mechanics.map((m) => (
                          <li
                            key={m}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-white/10">
                      <motion.button
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => setSelectedStream('all')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-sky-400 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>View All 5 Income Streams</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        {...studioButtonMotionProps(prefersReducedMotion)}
                        onClick={onNavigateRegistration}
                        className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                      >
                        <span>Review Official Brackets at BOSS</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
                <span aria-hidden="true" className="studio-rim-bottom" />
              </motion.article>
            ) : (
              <motion.div
                key="all-income-streams-grid"
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="grid grid-cols-1 gap-6 lg:grid-cols-2"
              >
                {visibleStreams.map((stream, idx) => {
                  const isWideMarquee = idx === 4;
                  const prod = getProduct(stream.productId);
                  return (
                    <motion.article
                      key={stream.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 8 }
                      }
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
                      className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-28px_rgba(15,35,85,0.14)] transition-[border-color,box-shadow] duration-200 hover:border-[#0B4DA2]/40 hover:shadow-[0_28px_64px_-24px_rgba(11,77,162,0.22)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] dark:hover:border-sky-400/45 sm:rounded-3xl ${
                        isWideMarquee ? 'lg:col-span-2' : ''
                      }`}
                    >
                      <span aria-hidden="true" className="studio-rim-top" />
                      <div
                        className={`grid h-full grid-cols-1 items-stretch ${
                          isWideMarquee ? 'lg:grid-cols-12' : 'sm:grid-cols-12'
                        }`}
                      >
                        <div
                          className={`relative flex flex-col items-center justify-between overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#EAF3FF] via-[#F6FAFF] to-[#DCEBFF] px-5 py-5 text-center dark:border-white/10 dark:from-[#0C1423] dark:via-[#0F1829] dark:to-[#070B13] sm:border-b-0 sm:border-r ${
                            isWideMarquee ? 'lg:col-span-3' : 'sm:col-span-4'
                          }`}
                        >
                          <span className="tabular-nums text-[11px] font-bold text-[#0B4DA2] dark:text-sky-400">
                            {stream.number} &middot; {stream.tag}
                          </span>
                          <div className="relative my-4 flex h-24 w-24 items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-28 sm:w-28">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-1 rounded-full border border-[#0B4DA2]/10 dark:border-sky-400/15"
                            />
                            <img
                              src={prod.image}
                              alt={stream.productName}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="cf-product-img relative h-full w-auto object-contain"
                            />
                          </div>
                          <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                            {stream.productName}
                          </p>
                        </div>

                        <div
                          className={`flex flex-col justify-between p-5 sm:p-6 ${
                            isWideMarquee ? 'lg:col-span-9' : 'sm:col-span-8'
                          }`}
                        >
                          <div>
                            <h3 className="font-display text-lg font-bold leading-snug text-slate-950 [text-wrap:balance] dark:text-white">
                              {stream.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {stream.howItWorks}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {stream.mechanics.map((m) => (
                                <li
                                  key={m}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                  <span>{m}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                            <span className="tabular-nums text-[11px] font-medium text-slate-400 dark:text-slate-500">
                              Stream {stream.number} / 05
                            </span>
                            <motion.button
                              type="button"
                              {...studioTapProps(prefersReducedMotion)}
                              onClick={() => setSelectedStream(stream.id)}
                              className="inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#0B4DA2] transition-colors hover:text-[#083B7E] dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                            >
                              <span>Focus {stream.shortLabel}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                      <span aria-hidden="true" className="studio-rim-bottom" />
                    </motion.article>
                  );
                })}
              </motion.div>
            )}

          {/* Interactive Rank Advancement Stepper */}
          <motion.div
            id="earning-rank-ladder"
            {...inViewRevealProps(prefersReducedMotion)}
            className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_54px_-28px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl"
          >
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-6 py-4 dark:border-white/10">
              <div>
                <p className="text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                  Interactive Rank Advancement Ladder
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Select a rank tier to inspect how commission brackets and
                  team override depths scale:
                </p>
              </div>
              <span className="tabular-nums text-xs font-semibold text-slate-600 dark:text-slate-300">
                Tier {activeRank.step} of 0{RANK_LADDER.length}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Distributor career ranks"
              className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
            >
              {RANK_LADDER.map((tier, idx) => {
                const isSelected = idx === activeRankIdx;
                return (
                  <motion.button
                    key={tier.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => setActiveRankIdx(idx)}
                    className={`relative p-5 text-left transition-colors sm:p-6 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50/80 dark:bg-sky-400/[0.08]'
                        : 'hover:bg-slate-50/75 dark:hover:bg-white/[0.02]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion
                            ? undefined
                            : 'earning-rank-bar'
                        }
                        transition={tabIndicatorTransition(
                          prefersReducedMotion
                        )}
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[2px] bg-[#0B4DA2] dark:bg-sky-400"
                      />
                    )}
                    <p
                      className={`tabular-nums text-xs font-bold ${
                        isSelected
                          ? 'text-[#0B4DA2] dark:text-sky-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      Rank {tier.step}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                      {tier.rank}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {tier.focus}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <motion.div
              key={activeRank.step}
              {...fadeSwapMotionProps(prefersReducedMotion)}
              className="grid grid-cols-1 gap-4 border-t border-slate-200/80 bg-[#F7FAFF] px-6 py-5 dark:border-white/10 dark:bg-[#080C15] lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <p className="tabular-nums text-[11px] font-semibold text-[#0B4DA2] dark:text-sky-400">
                  Rank {activeRank.step} Bracket Focus &middot;{' '}
                  {activeRank.rank}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeRank.unlocks}
                </p>
              </div>
              <div className="border-t border-slate-200/70 pt-3 dark:border-white/10 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Operational Scope
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-white">
                  {activeRank.scope}
                </p>
              </div>
            </motion.div>
            <span aria-hidden="true" className="studio-rim-bottom" />
          </motion.div>
        </div>

        {/* 3. The Proven Sales System ("Home Detox Party" & Demo Method) */}
        <motion.article
          id="earning-sales-system"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-16 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-28px_rgba(15,35,85,0.16)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.9)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Obsidian Cinema Stage with Documentary Home Demo Photo */}
            <div className="flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-[#0A1324] via-[#0D182C] to-[#060A13] p-6 text-white dark:border-white/10 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-[0.02em] text-sky-300">
                    03 &middot; The Proven Sales System
                  </p>
                  <div className="flex items-center gap-1">
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleDemo(-1)}
                      aria-label="Previous demo step"
                      className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </motion.button>
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleDemo(1)}
                      aria-label="Next demo step"
                      className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </div>

                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-[1.75rem]">
                  The &ldquo;Home Detox Party&rdquo; &amp; Live Water Demo
                  Method
                </h2>

                {/* Locked Uncropped 4:3 Home Demo Documentary Frame */}
                <div className="group relative mt-5 overflow-hidden rounded-xl border border-white/14 bg-[#070B13]">
                  {!failedImages['homeDemo'] ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={homeDetoxDemoImg}
                        alt="Filipino family experiencing a live Waters Bio Mineral Pot water quality demonstration in their dining room"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('homeDemo')}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-[#050811]/25 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                        <p className="tabular-nums text-[11px] font-semibold text-sky-300">
                          Stage {activeDemo.number} / 04 &middot;{' '}
                          {activeDemo.subtitle}
                        </p>
                        <motion.button
                          type="button"
                          {...studioIconTapProps(prefersReducedMotion)}
                          onClick={() =>
                            setLightboxPhoto({
                              src: homeDetoxDemoImg,
                              title: 'Home Detox Party — Live Kitchen Water Demo',
                              caption:
                                'Side-by-side water quality testing turns skeptical household guests into customers and repeat party hosts without cold-calling.',
                            })
                          }
                          aria-label="Inspect home demo photo"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#080D18] p-6 text-center">
                      <ShoppingBag className="h-7 w-7 text-sky-400" />
                      <p className="mt-2 text-xs font-semibold text-white">
                        Live In-Home Water Quality Demo
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <motion.div
                key={activeDemo.number}
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="mt-5 border-t border-white/12 pt-4"
              >
                <p className="font-display text-base font-bold text-white">
                  {activeDemo.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {activeDemo.detail}
                </p>
                <p className="mt-2.5 text-[11px] font-semibold text-emerald-300">
                  Field Result: {activeDemo.outcome}
                </p>
              </motion.div>
            </div>

            {/* Right Interactive 4-Step Sales System Ledger */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="divide-y divide-slate-200/80 dark:divide-white/10">
                {DEMO_WORKFLOW.map((step, idx) => {
                  const isActive = idx === activeDemoIdx;
                  return (
                    <motion.button
                      key={step.number}
                      type="button"
                      aria-pressed={isActive}
                      {...studioTapProps(prefersReducedMotion)}
                      onMouseEnter={() => setActiveDemoIdx(idx)}
                      onClick={() => setActiveDemoIdx(idx)}
                      className={`grid w-full grid-cols-1 gap-2 rounded-xl py-4.5 text-left transition-colors cursor-pointer sm:grid-cols-12 sm:gap-4 ${
                        isActive
                          ? 'bg-sky-50/85 dark:bg-sky-400/[0.07]'
                          : 'hover:bg-slate-50/75 dark:hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="px-3 sm:col-span-5">
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`tabular-nums font-display text-sm font-bold ${
                              isActive
                                ? 'text-[#0B4DA2] dark:text-sky-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {step.number}.
                          </span>
                          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-1 pl-6 text-[11px] font-medium text-[#0B4DA2] dark:text-sky-400/90">
                          {step.outcome}
                        </p>
                      </div>
                      <p className="px-3 pl-9 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:col-span-7 sm:pl-3">
                        {step.detail}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* 4. Support, Training & Low Barrier to Entry */}
        <motion.article
          id="earning-support-ecosystem"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-16 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-28px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-[#F4F8FF] via-[#FAFBFD] to-[#EEF5FF] p-6 dark:border-white/10 dark:from-[#0C1423] dark:via-[#0B101A] dark:to-[#0A101B] sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
              <div>
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  04 &middot; Onboarding &amp; Infrastructure
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.75rem]">
                  Support, Training &amp; Low Barrier to Entry
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Structured so everyday Filipino breadwinners—with zero prior
                  sales background and minimal capital—can launch without
                  warehouse rent or inventory hoarding.
                </p>

                {/* 16:9 BOSS Seminar Architectural Photo */}
                <div className="group relative mt-5 overflow-hidden rounded-xl border border-slate-200/80 bg-[#0A1220] dark:border-white/12">
                  {!failedImages['bossSeminar'] ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={bossSeminarImg}
                        alt="Waters Philippines Business Opportunity Service Seminar theater presentation"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('bossSeminar')}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-[#050811]/25 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                        <p className="text-[11px] font-semibold text-sky-300">
                          BOSS Orientation &amp; Weekly Workshops
                        </p>
                        <motion.button
                          type="button"
                          {...studioIconTapProps(prefersReducedMotion)}
                          onClick={() =>
                            setLightboxPhoto({
                              src: bossSeminarImg,
                              title:
                                'Business Opportunity Service Seminar (BOSS)',
                              caption:
                                'Weekly transparent orientations introducing 3-in-1 water science, live product demos, and official WPI compensation brackets.',
                            })
                          }
                          aria-label="Inspect BOSS seminar photo"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex aspect-[16/9] flex-col items-center justify-center bg-gradient-to-br from-[#0D1628] to-[#070B14] p-6 text-center">
                      <Award className="h-7 w-7 text-sky-400" />
                      <p className="mt-2 text-xs font-semibold text-white">
                        BOSS Orientation &amp; Weekly Workshops
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-3.5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <motion.div
                  key={activeSupport.number}
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                >
                  <p className="tabular-nums text-[11px] font-semibold text-[#0B4DA2] dark:text-sky-400">
                    Pillar {activeSupport.number} &middot; {activeSupport.role}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-slate-950 dark:text-white">
                    {activeSupport.title}
                  </p>
                </motion.div>

                <div className="border-t border-slate-200/70 pt-3 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <span>
                      WPI Support Center: No. 14 Ilang-Ilang St., New Manila, QC
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-7">
              {SUPPORT_PILLARS.map((item, idx) => {
                const isActive = idx === activeSupportIdx;
                return (
                  <motion.button
                    key={item.number}
                    type="button"
                    aria-pressed={isActive}
                    {...studioTapProps(prefersReducedMotion)}
                    onMouseEnter={() => setActiveSupportIdx(idx)}
                    onClick={() => setActiveSupportIdx(idx)}
                    className={`relative flex flex-col justify-between p-6 text-left transition-colors cursor-pointer sm:p-8 ${
                      idx >= 2
                        ? 'sm:border-t sm:border-slate-200/80 dark:sm:border-white/10'
                        : ''
                    } ${
                      isActive
                        ? 'bg-sky-50/75 dark:bg-sky-400/[0.06]'
                        : 'hover:bg-slate-50/75 dark:hover:bg-white/[0.02]'
                    }`}
                  >
                    <div>
                      <p className="tabular-nums text-xs font-bold text-[#0B4DA2] dark:text-sky-400">
                        {item.number} &middot; {item.role}
                      </p>
                      <h3 className="mt-2.5 font-display text-base font-bold text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* 5. Interactive Philippine Peso (₱) Earning & Volume Scenarios */}
        <div id="earning-scenarios" className="mb-16">
          <motion.div
            {...inViewRevealProps(prefersReducedMotion)}
            className="mb-7 max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
              05 &middot; Interactive Field Planning Scenarios (PHP ₱)
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.03em] text-slate-950 [text-wrap:balance] dark:text-white">
              Realistic Earning Scenarios: Part-Time vs. Full-Time Builder
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300">
              Adjust monthly closes, purifier model mix, and active builder count
              using real Waters catalog pricing in Philippine Pesos (₱):
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Scenario A: Part-Time Distributor */}
            <motion.article
              {...inViewRevealProps(prefersReducedMotion)}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.22, ease: STUDIO_EASE } }
              }
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(15,35,85,0.16)] transition-[border-color,box-shadow] duration-200 hover:border-[#0B4DA2]/35 dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] dark:hover:border-sky-400/35 sm:rounded-3xl sm:p-8"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                      Scenario A &middot; Side Income Schedule
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
                      Part-Time Distributor
                    </h3>
                  </div>

                  {/* Unit Count Selector */}
                  <div
                    role="group"
                    aria-label="Select monthly part-time units"
                    className="flex items-center gap-1 rounded-lg border border-slate-200/90 bg-slate-50 p-1 dark:border-white/12 dark:bg-white/[0.04]"
                  >
                    {([1, 2, 3, 4, 5] as const).map((n) => (
                      <motion.button
                        key={n}
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => setPartTimeUnits(n)}
                        className={`tabular-nums min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          partTimeUnits === n
                            ? 'bg-[#0B4DA2] text-white dark:bg-sky-400 dark:text-slate-950'
                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        {n}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Ideal for employed professionals, parents, or returning OFWs
                  hosting 1 to 2 weekend Home Detox Parties alongside an
                  existing job.
                </p>

                {/* Model Mix Selector */}
                <div
                  role="group"
                  aria-label="Select catalog purifier model"
                  className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-200/80 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  {INSTALLMENT_BENCHMARKS.map((m) => {
                    const activeModel = partTimeModelId === m.id;
                    return (
                      <motion.button
                        key={m.id}
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => setPartTimeModelId(m.id)}
                        className={`relative min-h-[36px] truncate rounded-lg px-2 text-xs font-semibold transition-colors cursor-pointer ${
                          activeModel
                            ? 'text-[#0B4DA2] dark:text-sky-300'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {activeModel && (
                          <motion.span
                            layoutId={
                              prefersReducedMotion
                                ? undefined
                                : 'earning-scenario-model-pill'
                            }
                            transition={tabIndicatorTransition(
                              prefersReducedMotion
                            )}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-white shadow-2xs dark:bg-[#111A2B]"
                          />
                        )}
                        <span className="relative z-10">{m.shortName}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Live PHP Tabular Readout */}
                <div className="mt-4 grid grid-cols-2 divide-x divide-slate-200/80 rounded-xl border border-slate-200/80 bg-[#F7FAFF] dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="p-4">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Monthly Retail Volume ({partTimeUnits} &times;{' '}
                      {selectedModel.shortName})
                    </p>
                    <p className="tabular-nums mt-1 font-display text-xl font-extrabold text-[#0B4DA2] dark:text-sky-400 sm:text-2xl">
                      ₱{partTimeGrossPhp.toLocaleString('en-PH')}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Buyer Downpayments Collected
                    </p>
                    <p className="tabular-nums mt-1 font-display text-xl font-extrabold text-slate-950 dark:text-white sm:text-2xl">
                      ₱{partTimeDownpaymentPhp.toLocaleString('en-PH')}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <span>
                      Earns direct retail &amp; installment commission on{' '}
                      <strong className="tabular-nums font-semibold text-slate-900 dark:text-white">
                        {partTimeUnits}{' '}
                        {partTimeUnits === 1 ? 'verified close' : 'verified closes'}
                      </strong>{' '}
                      at current Consultant bracket rates ({selectedModel.shortName}:{' '}
                      ₱{selectedModel.monthly.toLocaleString('en-PH')}/mo client
                      term).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      Builds an annual household footprint of{' '}
                      <strong className="tabular-nums font-semibold text-slate-900 dark:text-white">
                        {partTimeAnnualHouseholds} kitchens/year
                      </strong>{' '}
                      entering the ~2-year repeat replacement filter cycle.
                    </span>
                  </li>
                </ul>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.article>

            {/* Scenario B: Full-Time Team Builder */}
            <motion.article
              {...inViewRevealProps(prefersReducedMotion, 0.06)}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.22, ease: STUDIO_EASE } }
              }
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(15,35,85,0.16)] transition-[border-color,box-shadow] duration-200 hover:border-[#0B4DA2]/35 dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] dark:hover:border-sky-400/35 sm:rounded-3xl sm:p-8"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                      Scenario B &middot; Leadership Multiplication
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
                      Full-Time Team Builder
                    </h3>
                  </div>

                  {/* Active Team Selector */}
                  <div
                    role="group"
                    aria-label="Select active team builders"
                    className="flex items-center gap-1 rounded-lg border border-slate-200/90 bg-slate-50 p-1 dark:border-white/12 dark:bg-white/[0.04]"
                  >
                    {([3, 6, 10] as const).map((b) => (
                      <motion.button
                        key={b}
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => setTeamBuilders(b)}
                        className={`tabular-nums min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          teamBuilders === b
                            ? 'bg-[#0B4DA2] text-white dark:bg-sky-400 dark:text-slate-950'
                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        {b} Builders
                      </motion.button>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Full-time leaders pair steady personal demos with coaching an
                  active sales group—stacking direct commissions, override
                  differentials, and rank incentives.
                </p>

                {/* Personal Close Stepper */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Personal Monthly Closes (Noah+)
                  </span>
                  <div className="flex items-center gap-1">
                    {([3, 4, 5, 6] as const).map((u) => (
                      <motion.button
                        key={u}
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => setBuilderPersonalUnits(u)}
                        className={`tabular-nums min-h-[30px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          builderPersonalUnits === u
                            ? 'bg-white text-[#0B4DA2] shadow-2xs dark:bg-[#111A2B] dark:text-sky-300'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {u} Units
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Live PHP Tabular Readout */}
                <div className="mt-4 grid grid-cols-2 divide-x divide-slate-200/80 rounded-xl border border-slate-200/80 bg-[#F7FAFF] dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="p-4">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Personal Volume ({builderPersonalUnits} Units)
                    </p>
                    <p className="tabular-nums mt-1 font-display text-xl font-extrabold text-slate-950 dark:text-white sm:text-2xl">
                      ₱{builderPersonalGrossPhp.toLocaleString('en-PH')}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Group Team Volume ({builderTeamUnits} Units)
                    </p>
                    <p className="tabular-nums mt-1 font-display text-xl font-extrabold text-[#0B4DA2] dark:text-sky-400 sm:text-2xl">
                      ₱{builderGroupGrossPhp.toLocaleString('en-PH')}
                    </p>
                  </div>
                </div>

                {/* Personal vs Team Volume Proportion Bar */}
                <div className="mt-4 rounded-xl border border-slate-200/70 px-3.5 py-2.5 dark:border-white/10">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="tabular-nums text-slate-600 dark:text-slate-300">
                      Combined Monthly Volume: ₱
                      {builderTotalGrossPhp.toLocaleString('en-PH')}
                    </span>
                    <span className="tabular-nums text-[#0B4DA2] dark:text-sky-400">
                      {personalSharePercent}% Personal /{' '}
                      {100 - personalSharePercent}% Team
                    </span>
                  </div>
                  <div className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-[#0B4DA2] dark:bg-sky-400">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: personalSharePercent / 100 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.34,
                        ease: STUDIO_EASE,
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full bg-slate-900 dark:bg-white"
                    />
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <span>
                      Stacks personal direct commissions with group override
                      bonuses across{' '}
                      <strong className="tabular-nums font-semibold text-slate-900 dark:text-white">
                        {builderTotalUnits} total units/month
                      </strong>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      Aligned Career Focus:{' '}
                      <strong className="font-semibold text-slate-900 dark:text-white">
                        {alignedRankLabel}
                      </strong>{' '}
                      brackets, quarterly bonuses, and travel qualifiers.
                    </span>
                  </li>
                </ul>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.article>
          </div>

          {/* Transparent Non-Guarantee Disclaimer */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white/95 px-5 py-4 text-xs leading-relaxed text-slate-600 dark:border-white/12 dark:bg-[#0B101A]/95 dark:text-slate-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
            <p>
              <strong className="font-semibold text-slate-950 dark:text-white">
                Illustrative Disclaimer:
              </strong>{' '}
              The unit counts and gross retail volume figures above are sample
              planning scenarios based on current catalog pricing—not guaranteed
              income promises. Actual distributor earnings depend strictly on
              individual sales effort, credit-approved deliveries, active team
              mentorship, and current official Waters Philippines Inc. (WPI)
              commission and override brackets.
            </p>
          </div>
        </div>

        {/* 6. Obsidian Cinema Conversion Stage */}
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
                06 &middot; Next Steps with Waters Philippines Inc.
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white [text-wrap:balance] sm:text-[1.85rem]">
                Review Official Commission Tables &amp; Starter Packages
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Attend a free Waters Philippines Business Opportunity Service
                Seminar (BOSS) or schedule a 1-on-1 orientation to inspect live
                product demos, official commission brackets, and current starter
                packages.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                {...studioButtonMotionProps(prefersReducedMotion)}
                onClick={onNavigateRegistration}
                className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] transition-colors duration-150 hover:bg-sky-100 cursor-pointer"
              >
                <Award className="h-4 w-4 text-[#0B4DA2]" />
                <span>Register for BOSS Seminar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
              <motion.button
                type="button"
                {...studioButtonMotionProps(prefersReducedMotion)}
                onClick={onNavigateContact}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/18 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400/55 hover:bg-white/[0.1] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4 text-sky-300" />
                <span>Schedule 1-on-1 Orientation</span>
              </motion.button>
            </div>
          </div>

          <div className="relative mt-6 border-t border-white/12 pt-4 text-xs text-slate-400">
            Waters Philippines, Inc. &bull; No. 14 Ilang-Ilang Street, Barangay
            Mariana, New Manila, Quezon City &bull; Celebrating 31 Years
            (1995–2026)
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.div>
      </div>

      {/* Cinema Studio Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              {...modalPanelMotionProps(prefersReducedMotion)}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#090D16] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)] sm:rounded-3xl"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <p className="font-display text-sm font-bold text-white">
                  {lightboxPhoto.title}
                </p>
                <motion.button
                  type="button"
                  {...studioIconTapProps(prefersReducedMotion)}
                  onClick={() => setLightboxPhoto(null)}
                  aria-label="Close studio photo viewer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
              <div className="max-h-[75vh] overflow-hidden bg-[#050811]">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.title}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="border-t border-white/10 px-5 py-3 text-xs leading-relaxed text-slate-300">
                {lightboxPhoto.caption}
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
