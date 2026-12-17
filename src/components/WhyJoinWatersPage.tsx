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
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  MapPin,
  Maximize2,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import waterClarityImg from '../assets/images/why_join_water_clarity_studio_1797327767338.jpg';
import hqCommunityImg from '../assets/images/why_join_hq_community_studio_1797327768530.jpg';
import homeKitchenImg from '../assets/images/why_join_home_kitchen_studio_1797327768727.jpg';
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

type ReasonFilter = 'all' | 'stability' | 'logistics' | 'mentorship';

interface WhyReasonItem {
  id: string;
  number: string;
  group: Exclude<ReasonFilter, 'all'>;
  shortLabel: string;
  tag: string;
  title: string;
  answer: string;
  proofPoints: string[];
  productId: string;
  shopCategory: ShopCategory;
}

interface TrustSafeguard {
  number: string;
  title: string;
  tag: string;
  description: string;
}

interface LegacyMilestone {
  year: string;
  milestone: string;
}

interface JoinProfile {
  id: string;
  tabLabel: string;
  headline: string;
  summary: string;
  weeklyRhythm: string;
  keyAdvantage: string;
  firstMilestone: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
}

const HERO_ANCHORS = [
  {
    index: '01',
    metric: 'Feb 10, 1995',
    title: '31-Year Proven Company',
    detail:
      'Philippine home water purifier leader since 1996, #1 in Southeast Asia (1996–1997), and #1 in Asia starting 1998.',
  },
  {
    index: '02',
    metric: '₱1,650 Down',
    title: 'Installment-Backed Closing',
    detail:
      'WPI in-house financing lets Filipino households start with ₱1,650–₱3,500 down and ₱1,120+/mo instead of upfront cash.',
  },
  {
    index: '03',
    metric: '10–20+ Years',
    title: 'Built-In Filter Renewals',
    detail:
      'Long-lived Bio Mineral Pot units generate repeat customer relationships and filter replacements roughly every 2 years.',
  },
  {
    index: '04',
    metric: 'Zero Stock',
    title: 'Head-Office Logistics',
    detail:
      'No warehouse hoarding or chasing monthly payments—New Manila HQ handles credit approval, dispatch, and billing.',
  },
];

const REASON_FILTERS: { id: ReasonFilter; label: string }[] = [
  { id: 'all', label: 'All 6 Answers' },
  { id: 'stability', label: '01–02 Stability & Credit' },
  { id: 'logistics', label: '03–04 Product & Logistics' },
  { id: 'mentorship', label: '05–06 Ethics & Mentorship' },
];

const WHY_REASONS: WhyReasonItem[] = [
  {
    id: 'reason-1',
    number: '01',
    group: 'stability',
    shortLabel: '31-Year Track Record',
    tag: 'Institutional Longevity',
    title: 'Join a 31-Year Philippine Market Leader—Not a Passing Trend',
    answer:
      'Launched on February 10, 1995 in Makati City by founder Josiah Go after a 6-month 1994 pilot test, Waters Philippines has operated continuously for over three decades and is led today in 2026 by President & CEO Calel Gosingtian.',
    proofPoints: [
      'Became the #1 Philippine home water purifier market leader in 1996.',
      'Ranked #1 Waters selling company in Southeast Asia (1996–1997) and Asia (1998 onward).',
      'Backed by a permanent headquarters at No. 14 Ilang-Ilang St., New Manila, Quezon City.',
    ],
    productId: 'bmp-1000',
    shopCategory: 'Table Top',
  },
  {
    id: 'reason-2',
    number: '02',
    group: 'stability',
    shortLabel: 'In-House Financing',
    tag: 'Closing Advantage',
    title: 'In-House Installments Make Every Household Conversation Easier',
    answer:
      'Most direct-selling companies require full cash upfront on high-ticket appliances. Waters Philippines provides in-house installment plans with low downpayments so everyday households can afford safe drinking water immediately.',
    proofPoints: [
      'BMP 400 starts at ₱1,650 downpayment · ₱1,120/mo (vs. ₱22,800 cash).',
      'BMP 1000 Noah+ starts at ₱1,888 downpayment · ₱1,250/mo (vs. ₱25,800 cash).',
      'Distributors earn on verified cash and installment closes without financing buyers personally.',
    ],
    productId: 'bmp-400',
    shopCategory: 'Table Top',
  },
  {
    id: 'reason-3',
    number: '03',
    group: 'logistics',
    shortLabel: 'Essential 3-in-1 Tech',
    tag: 'Everyday Necessity',
    title: 'Demonstrate a Daily Essential Every Filipino Family Already Buys',
    answer:
      'Clean drinking water is non-negotiable for every home. During a 45-minute live water demo, families test their own tap or refilling-station water side-by-side against Waters’ 3-in-1 purified, mineralized, and alkaline water.',
    proofPoints: [
      'Visual taste and water-quality comparisons turn skeptical homeowners into confident buyers.',
      'Eliminates heavy weekly 5-gallon jug deliveries and recurring refilling bills.',
      'Families use their Bio Mineral Pot for 10 to 20+ years, creating ~2-year filter renewals.',
    ],
    productId: 'bmp-2000',
    shopCategory: 'Table Top',
  },
  {
    id: 'reason-4',
    number: '04',
    group: 'logistics',
    shortLabel: 'Zero Inventory Risk',
    tag: 'Low Capital Entry',
    title: 'Start with Minimal Capital and Zero Warehouse Hoarding',
    answer:
      'You never need to rent a storefront, buy crates of unsold inventory, or act as a personal debt collector. Waters Philippines centralizes credit evaluation, warehouse dispatch, and monthly customer billing.',
    proofPoints: [
      'Submit verified customer applications directly to WPI Head Office for fulfillment.',
      'After Sales Group supports long-term filter servicing and spare parts availability.',
      'Start part-time alongside an existing job before expanding at your own pace.',
    ],
    productId: 'bmp-1100a',
    shopCategory: 'Dispensers',
  },
  {
    id: 'reason-5',
    number: '05',
    group: 'mentorship',
    shortLabel: 'Ethical 8-Point DNA',
    tag: 'Verified Legitimacy',
    title: 'Build Proudly Under DSAP / DTI 8-Point Ethical Standards',
    answer:
      'Founded by respected marketing leader Josiah Go—author of the DSAP/DTI 8-Point Test distinguishing legitimate direct selling from pyramiding—Waters Philippines pays strictly on real consumer product value.',
    proofPoints: [
      'No compensation for empty recruitment—earnings require verified purifier or filter sales.',
      'Products carry genuine household utility at transparent cash and installment pricing.',
      'A reputation you can proudly share with family members, colleagues, and church communities.',
    ],
    productId: 'bmp-1100',
    shopCategory: 'Table Top',
  },
  {
    id: 'reason-6',
    number: '06',
    group: 'mentorship',
    shortLabel: 'Guided Mentorship',
    tag: 'No Degree Required',
    title: 'Step-by-Step Training Where Character Beats Corporate Resumes',
    answer:
      'For 31 years, Waters Philippines has helped everyday Filipinos—even without college diplomas or prior sales backgrounds—advance from entry-level Sales Consultants to respected Division Presidents.',
    proofPoints: [
      'Free Business Opportunity Service Seminars (BOSS) introduce the entire model transparently.',
      'Experienced Team Leaders co-present your early Home Detox Parties as you learn.',
      'Clear rank ladder unlocks higher retail brackets, team overrides, travel, and car programs.',
    ],
    productId: 'bmp-1000',
    shopCategory: 'Table Top',
  },
];

const TRUST_SAFEGUARDS: TrustSafeguard[] = [
  {
    number: '01',
    title: 'DSAP / DTI 8-Point Ethical Standard',
    tag: 'Product-Driven Integrity',
    description:
      'Guided by Chairman Josiah Go’s 8-Point Test, distributor income is tied strictly to real household purifier and replacement filter demand—never recruitment-only schemes.',
  },
  {
    number: '02',
    title: '31 Years of Uninterrupted Operations (1995–2026)',
    tag: 'Continuity Under CEO Calel Gosingtian',
    description:
      'Over three decades of continuous service, product warranties, and active New Manila headquarters operations ensure your customers remain supported years after purchase.',
  },
  {
    number: '03',
    title: 'Centralized Credit Vetting & Collection',
    tag: 'Distributor Protection',
    description:
      'WPI’s head office evaluates installment applications, schedules unit delivery, and manages monthly customer billing—protecting distributors from collection headaches.',
  },
  {
    number: '04',
    title: 'Dedicated After-Sales Filter & Parts Support',
    tag: '10–20+ Year Unit Longevity',
    description:
      'From replacement main cartridges and ceramic domes to mineral pads and taps, households rely on authentic parts—keeping customer goodwill and repeat orders intact.',
  },
];

const LEGACY_TIMELINE: LegacyMilestone[] = [
  { year: '1994', milestone: '6-Month Direct-Selling Pilot Test' },
  { year: 'Feb 10, 1995', milestone: 'Official Makati City Launch' },
  { year: '1996', milestone: '#1 Philippine Home Purifier Leader' },
  { year: '1998', milestone: '#1 Waters Company in Asia' },
  { year: '2026', milestone: '31st Year · CEO Calel Gosingtian' },
];

const WHO_JOINS_PROFILES: JoinProfile[] = [
  {
    id: 'employed',
    tabLabel: 'Employed Professional',
    headline: 'Build a Weekend Livelihood Without Quitting Your Day Job',
    summary:
      'Use evenings and weekends to run 1 or 2 casual Home Detox Parties with coworkers, neighbors, or relatives—turning spare hours into meaningful supplemental PHP income.',
    weeklyRhythm:
      '1–2 hosted living-room demos on Saturdays or Sundays (45 mins each)',
    keyAdvantage:
      'Zero warehouse rent, minimal startup capital, and HQ-handled delivery',
    firstMilestone: 'First 2–4 closes/month as an accredited Sales Consultant',
  },
  {
    id: 'parent',
    tabLabel: 'Parent / Homemaker',
    headline: 'Flexible Household-First Schedule Built Around Family Life',
    summary:
      'Share an appliance you genuinely trust in your own kitchen. Parents naturally connect with other families concerned about children’s daily drinking water safety and monthly jug budgets.',
    weeklyRhythm:
      'Flexible daytime or weekend neighborhood kitchen demonstrations',
    keyAdvantage:
      'Low ₱1,650–₱1,888 installment entries resonate immediately with family budgets',
    firstMilestone: 'Consistent personal closes + long-term 2-year filter clients',
  },
  {
    id: 'ofw',
    tabLabel: 'Returning OFW / Seafarer',
    headline:
      'A Lower-Risk Philippine Business Than Inventory-Heavy Franchises',
    summary:
      'Instead of sinking hard-earned remittances into high-rent leases or perishable inventory, partner with an established 31-year Philippine brand where Head Office handles credit and warehousing.',
    weeklyRhythm:
      'Full-time or structured weekly demo calendar across your home province',
    keyAdvantage:
      'No expensive store overhead or upfront bulk stock tie-up required',
    firstMilestone: 'Senior Consultant volume + provincial customer base',
  },
  {
    id: 'builder',
    tabLabel: 'Aspiring Team Leader',
    headline: 'Scale Beyond Solo Hours into a Multi-Tier Sales Organization',
    summary:
      'Mentor motivated Sales Consultants, co-present weekly BOSS orientations, and progress along the official rank ladder toward Team Leader and Division President milestones.',
    weeklyRhythm:
      'Weekly BOSS co-hosting, field coaching, and division unit tracking',
    keyAdvantage:
      'Group overrides, quarterly/annual bonuses, travel, and car programs',
    firstMilestone:
      'Team Leader overrides → Division President executive leadership',
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question:
      'Do I need a college degree or prior sales background to join WatersPH?',
    answer:
      'No. For 31 years, everyday Filipino breadwinners—including applicants without college diplomas or formal corporate sales backgrounds—have succeeded at Waters Philippines because onboarding includes live demo training, BOSS orientations, and co-presented first demos with experienced mentors.',
  },
  {
    id: 'faq-2',
    question:
      'Do I have to buy bulky stock or pay high warehouse fees upfront?',
    answer:
      'No. Waters Philippines does not require you to hoard large inventories in your home. Customer orders—both cash and approved installment applications—are processed and dispatched through our New Manila headquarters.',
  },
  {
    id: 'faq-3',
    question:
      'How does in-house installment financing help me close more families?',
    answer:
      'Many families want cleaner mineral water but hesitate at ₱22,800–₱46,800+ upfront cash. Because WPI finances approved installments starting at ₱1,650 down and ₱1,120/month (BMP 400) or ₱1,888 down and ₱1,250/month (BMP 1000 Noah+), households compare it directly against their current weekly refilling-jug spending.',
  },
  {
    id: 'faq-4',
    question:
      'How do I know Waters Philippines is legitimate and product-backed?',
    answer:
      'Waters Philippines Inc. launched on February 10, 1995 and is built around the DSAP/DTI 8-Point Test authored by Founder & Chairman Josiah Go. Compensation is generated strictly from verified water purifier and replacement filter sales to real end-user households—never from empty recruitment fees.',
  },
  {
    id: 'faq-5',
    question:
      'What happens when I register for a free BOSS seminar or 1-on-1 orientation?',
    answer:
      'You get a transparent walkthrough of the 3-in-1 purification, mineralization, and alkaline technology, taste live water comparisons, review official Sales Consultant to Division President commission brackets, and decide without pressure whether it fits your goals.',
  },
];

const QUICK_JUMP_LINKS = [
  { label: '6 Core Answers', targetId: 'why-core-answers' },
  { label: 'Household Water Math', targetId: 'why-water-math' },
  { label: '31-Year Proof', targetId: 'why-proof-trust' },
  { label: 'Who Thrives Here', targetId: 'why-who-joins' },
  { label: 'Honest Q&A', targetId: 'why-faq' },
];

interface WhyJoinWatersPageProps {
  onBackHome: () => void;
  onNavigateRegistration: () => void;
  onNavigateEarning: () => void;
  onNavigateContact: () => void;
  onBrowseShop: (category?: ShopCategory) => void;
}

export function WhyJoinWatersPage({
  onBackHome,
  onNavigateRegistration,
  onNavigateEarning,
  onNavigateContact,
  onBrowseShop,
}: WhyJoinWatersPageProps) {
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
  const [heroIdx, setHeroIdx] = useState(0);
  const [reasonFilter, setReasonFilter] = useState<ReasonFilter>('all');
  const [selectedReasonId, setSelectedReasonId] = useState('reason-1');
  const [jugsPerWeek, setJugsPerWeek] = useState<4 | 6 | 8>(6);
  const [pricePerJug, setPricePerJug] = useState<30 | 40 | 50>(40);
  const [activeProfileId, setActiveProfileId] = useState('employed');
  const [openFaqId, setOpenFaqId] = useState('faq-1');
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

  const getProduct = (id: string) =>
    WATERS_PRODUCTS.find((p) => p.id === id) ?? WATERS_PRODUCTS[1];

  const heroReason = WHY_REASONS[heroIdx] ?? WHY_REASONS[0];
  const heroProduct = getProduct(heroReason.productId);

  const visibleReasons =
    reasonFilter === 'all'
      ? WHY_REASONS
      : WHY_REASONS.filter((r) => r.group === reasonFilter);

  const activeReason =
    visibleReasons.find((r) => r.id === selectedReasonId) ??
    visibleReasons[0] ??
    WHY_REASONS[0];
  const activeReasonProduct = getProduct(activeReason.productId);

  const activeProfile =
    WHO_JOINS_PROFILES.find((p) => p.id === activeProfileId) ??
    WHO_JOINS_PROFILES[0];

  const cycleHero = (delta: number) => {
    setHeroIdx(
      (prev) => (prev + delta + WHY_REASONS.length) % WHY_REASONS.length
    );
  };

  // Real household jug refill spend comparison (4.33 weeks/mo & 5-year cumulative comparison)
  const monthlyJugSpendPhp = Math.round(jugsPerWeek * 4.33 * pricePerJug);
  const annualJugSpendPhp = jugsPerWeek * 52 * pricePerJug;
  const fiveYearJugSpendPhp = annualJugSpendPhp * 5;
  const bmp1000MonthlyPhp = 1250;
  const bmp400MonthlyPhp = 1120;
  const bmp1000CashPhp = 25800;
  const maxFiveYearChart = Math.max(fiveYearJugSpendPhp, bmp1000CashPhp, 1);
  const jugBarPct = Math.round((fiveYearJugSpendPhp / maxFiveYearChart) * 100);
  const purifierBarPct = Math.max(
    18,
    Math.round((bmp1000CashPhp / maxFiveYearChart) * 100)
  );

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="why-join-watersph-page"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EAF3FF] via-[#F7FAFF] to-[#FFFFFF] pb-20 pt-6 text-slate-900 dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] dark:text-slate-100 sm:pt-8"
    >
      {/* Higgsfield-Inspired Studio Light Beams & Architectural Grid */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: beamDriftY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <div className="grid-tex absolute inset-0 opacity-60 dark:opacity-90" />
        <div className="studio-beam-sky absolute -left-24 -top-28 h-[580px] w-96 -rotate-18" />
        <div className="studio-beam-soft absolute left-1/3 -top-32 h-[600px] w-88 -rotate-18" />
        <div className="studio-beam-cyan absolute -right-12 -top-24 h-[580px] w-96 -rotate-18" />
        <div className="aurora-mid opacity-90" />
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
            Waters Philippines Inc. &middot; 31 Years Strong (1995–2026) &middot;
            Company Guide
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
                31 Years of Ethical Philippine Direct Selling (1995–2026)
              </p>
              <h1 className="mt-3 max-w-[16ch] font-display text-[clamp(2.35rem,4.3vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-slate-950 [text-wrap:balance] dark:text-white">
                Why Join{' '}
                <span className="text-[#0B4DA2] dark:bg-gradient-to-r dark:from-sky-300 dark:via-sky-400 dark:to-cyan-300 dark:bg-clip-text dark:text-transparent">
                  WatersPH?
                </span>
              </h1>
              <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
                Because Waters Philippines turns a daily household
                necessity—pure, mineralized alkaline drinking water—into a
                low-capital, installment-backed livelihood designed for everyday
                Filipino breadwinners, supported by head-office logistics and 31
                years of market leadership.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={onNavigateRegistration}
                  className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_32px_-10px_rgba(11,77,162,0.55)] transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_32px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Register for Free BOSS Seminar</span>
                </motion.button>
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={onNavigateEarning}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
                >
                  <TrendingUp className="h-4 w-4 text-[#0B4DA2] dark:text-sky-400" />
                  <span>Explore Earning Opportunity</span>
                </motion.button>
              </div>

              <nav
                aria-label="Why Join WatersPH sections"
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

            {/* Right Monolith Obsidian 6-Answer Optical Studio Stage */}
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
              className="relative overflow-hidden rounded-2xl border border-slate-800/85 bg-[#070B13] text-white shadow-[0_36px_92px_-24px_rgba(7,15,34,0.52)] dark:border-white/14 dark:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.96)] sm:rounded-3xl lg:col-span-5"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="relative flex flex-col items-center overflow-hidden bg-gradient-to-br from-[#0D1628] via-[#09101E] to-[#050810] px-5 pb-6 pt-5 text-center sm:px-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle 250px at ${stageTilt.gx}% ${stageTilt.gy}%, rgba(56, 189, 248, 0.24), transparent 72%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-1/2 h-64 w-56 -translate-x-1/2 -rotate-12 bg-gradient-to-b from-sky-400/22 via-cyan-400/8 to-transparent blur-2xl"
                />

                <div className="relative flex w-full items-center justify-between gap-2">
                  <span className="tabular-nums text-xs font-semibold tracking-[0.02em] text-sky-300">
                    Answer {heroReason.number} &middot; {heroReason.tag}
                  </span>
                  <div className="flex items-center gap-1">
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleHero(-1)}
                      aria-label="Previous reason to join WatersPH"
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </motion.button>
                    <span className="tabular-nums min-w-[2.75rem] text-center text-[11px] font-semibold text-slate-300">
                      {heroReason.number} / 0{WHY_REASONS.length}
                    </span>
                    <motion.button
                      type="button"
                      {...studioIconTapProps(prefersReducedMotion)}
                      onClick={() => cycleHero(1)}
                      aria-label="Next reason to join WatersPH"
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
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
                    className="pointer-events-none absolute inset-1 rounded-full border border-sky-400/20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full border border-white/[0.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 h-6 w-32 rounded-full bg-sky-400/25 blur-xl"
                  />
                  <motion.img
                    key={heroProduct.id}
                    src={heroProduct.image}
                    alt={heroProduct.title}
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
                  key={heroReason.id}
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="relative min-h-[4.75rem] max-w-sm"
                >
                  <p className="font-display text-sm font-bold text-white">
                    {heroReason.shortLabel}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {heroReason.answer}
                  </p>
                </motion.div>
              </div>

              <div
                role="tablist"
                aria-label="Quick answer selector"
                className="grid grid-cols-6 divide-x divide-white/10 border-t border-white/10 bg-[#050810]"
              >
                {WHY_REASONS.map((r, idx) => {
                  const active = idx === heroIdx;
                  return (
                    <motion.button
                      key={r.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={r.shortLabel}
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() => setHeroIdx(idx)}
                      className={`relative flex min-h-[48px] flex-col items-center justify-center px-1 py-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-400/14 text-sky-300'
                          : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion
                              ? undefined
                              : 'why-hero-answer-bar'
                          }
                          transition={tabIndicatorTransition(
                            prefersReducedMotion
                          )}
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-sky-400"
                        />
                      )}
                      <span className="tabular-nums font-display text-xs font-bold">
                        {r.number}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </div>

          {/* Full-Width 4-Column Verified Proof Strip */}
          <motion.div
            {...inViewRevealProps(prefersReducedMotion, 0.04)}
            className="relative mt-9 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_54px_-26px_rgba(15,35,85,0.15)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl"
          >
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {HERO_ANCHORS.map((item) => (
                <div
                  key={item.index}
                  className="p-5 transition-colors hover:bg-sky-50/40 dark:hover:bg-white/[0.02] sm:p-6"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="tabular-nums font-display text-xl font-extrabold tracking-tight text-[#0B4DA2] dark:text-sky-400">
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

        {/* 1. Unified Editorial Ledger + Cinema Proof Stage ("Six Verified Reasons") */}
        <motion.div
          id="why-core-answers"
          {...inViewRevealProps(prefersReducedMotion)}
          className="mb-16"
        >
          <div className="mb-7 flex flex-col gap-5 border-b border-slate-200/80 pb-6 dark:border-white/10 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                01 &middot; The 6 Definitive Reasons
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.03em] text-slate-950 [text-wrap:balance] dark:text-white">
                Six Verified Reasons Filipinos Choose Waters Philippines
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300">
                Select any pillar in the editorial index to inspect why
                WatersPH outperforms inventory-heavy retail side-hustles:
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter reasons to join WatersPH"
              className="flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_8px_24px_-12px_rgba(15,35,85,0.12)] no-scrollbar dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.75)]"
            >
              {REASON_FILTERS.map((tab) => {
                const active = reasonFilter === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => setReasonFilter(tab.id)}
                    className={`relative min-h-[40px] shrink-0 overflow-hidden whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-white dark:text-slate-950'
                        : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : 'why-filter-tab'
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
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_28px_72px_-28px_rgba(15,35,85,0.18)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_32px_84px_-24px_rgba(0,0,0,0.92)] sm:rounded-3xl">
            <span aria-hidden="true" className="studio-rim-top" />
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left Unified Architectural Index Ledger (Zero Repetitive Cloned Cards) */}
              <div className="divide-y divide-slate-200/80 border-b border-slate-200/80 dark:divide-white/10 dark:border-white/10 lg:col-span-6 lg:border-b-0 lg:border-r">
                {visibleReasons.map((reason) => {
                  const isSelected = activeReason.id === reason.id;
                  return (
                    <motion.button
                      key={reason.id}
                      type="button"
                      aria-pressed={isSelected}
                      {...studioTapProps(prefersReducedMotion)}
                      onMouseEnter={() => setSelectedReasonId(reason.id)}
                      onClick={() => setSelectedReasonId(reason.id)}
                      className={`group relative block w-full px-6 py-5 text-left transition-colors duration-150 sm:px-7 cursor-pointer ${
                        isSelected
                          ? 'bg-sky-50/85 dark:bg-sky-400/[0.08]'
                          : 'hover:bg-slate-50/75 dark:hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`tabular-nums font-display text-xs font-bold ${
                              isSelected
                                ? 'text-[#0B4DA2] dark:text-sky-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {reason.number}.
                          </span>
                          <span className="text-[11px] font-semibold text-[#0B4DA2] dark:text-sky-400">
                            {reason.tag}
                          </span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                          {reason.shortLabel}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-slate-950 [text-wrap:balance] dark:text-white">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[13px]">
                        {reason.answer}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              {/* Right Dark Obsidian Cinema Proof Stage */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#0A1324] via-[#0B111E] to-[#050810] p-6 text-white sm:p-8 lg:col-span-6 lg:p-9">
                <div>
                  <div className="group relative overflow-hidden rounded-xl border border-white/14 bg-[#060911]">
                    {!failedImages['waterClarity'] ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={waterClarityImg}
                          alt="Purified mineralized alkaline water pouring cleanly into a glass tumbler"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed('waterClarity')}
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/92 via-[#050811]/25 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                          <p className="tabular-nums text-[11px] font-semibold text-sky-300">
                            Pillar {activeReason.number} &middot;{' '}
                            {activeReason.shortLabel}
                          </p>
                          <motion.button
                            type="button"
                            {...studioIconTapProps(prefersReducedMotion)}
                            onClick={() =>
                              setLightboxPhoto({
                                src: waterClarityImg,
                                title:
                                  'Waters 3-in-1 Purification, Mineralization & Alkaline Clarity',
                                caption:
                                  'A daily household necessity that families immediately recognize during live water-quality demonstrations.',
                              })
                            }
                            aria-label="Inspect water clarity studio photo"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#080D18] p-6 text-center">
                        <Droplets className="h-7 w-7 text-sky-400" />
                        <p className="mt-2 text-xs font-semibold text-white">
                          3-in-1 Purified Mineral Alkaline Water
                        </p>
                      </div>
                    )}
                  </div>

                  <motion.div
                    key={activeReason.id}
                    {...fadeSwapMotionProps(prefersReducedMotion)}
                    className="mt-6"
                  >
                    <p className="tabular-nums text-[11px] font-semibold text-sky-300">
                      Verified Proof &middot; Answer {activeReason.number} of
                      06
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white [text-wrap:balance]">
                      {activeReason.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5 border-t border-white/12 pt-4">
                      {activeReason.proofPoints.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Live Product Anchor + Action Row */}
                <div className="mt-6 border-t border-white/12 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={activeReasonProduct.image}
                        alt={activeReasonProduct.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 object-contain"
                      />
                      <div>
                        <p className="text-xs font-bold text-white">
                          {activeReasonProduct.title}
                        </p>
                        <p className="tabular-nums text-[11px] text-slate-400">
                          {activeReasonProduct.priceLabel} &middot;{' '}
                          {activeReasonProduct.monthly}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <motion.button
                        type="button"
                        {...studioTapProps(prefersReducedMotion)}
                        onClick={() => onBrowseShop(activeReason.shopCategory)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-sky-300 transition-colors hover:text-white cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Shop Model</span>
                      </motion.button>
                      <motion.button
                        type="button"
                        {...studioButtonMotionProps(prefersReducedMotion)}
                        onClick={onNavigateEarning}
                        className="studio-btn-glint inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-100 cursor-pointer"
                      >
                        <span>Income Streams</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <span aria-hidden="true" className="studio-rim-bottom" />
          </div>
        </motion.div>

        {/* 2. Interactive "Why Customers Say Yes" Household Water Budget Comparison */}
        <motion.article
          id="why-water-math"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-16 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-28px_rgba(15,35,85,0.16)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.9)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Household Kitchen Portrait */}
            <div className="flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-[#F4F8FF] via-[#FAFBFD] to-[#EEF5FF] p-6 dark:border-white/10 dark:from-[#0C1423] dark:via-[#0B101A] dark:to-[#0A101B] sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
              <div>
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  02 &middot; Why Product Demand Feels Natural
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white sm:text-[1.75rem]">
                  Families Already Pay for Water Every Week
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  You never have to invent an artificial need. Every household
                  already budgets weekly for 5-gallon refilling jugs—making the
                  installment math of a Waters Bio Mineral Pot effortless to
                  explain in any living room.
                </p>
              </div>

              <div className="group relative mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-[#0A1220] dark:border-white/12">
                {!failedImages['homeKitchen'] ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={homeKitchenImg}
                      alt="Filipino parents pouring fresh mineralized drinking water from a countertop purifier pot at home"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed('homeKitchen')}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/88 via-[#050811]/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                      <p className="text-xs font-medium text-white">
                        10–20+ years of clean water on your kitchen counter
                      </p>
                      <motion.button
                        type="button"
                        {...studioIconTapProps(prefersReducedMotion)}
                        onClick={() =>
                          setLightboxPhoto({
                            src: homeKitchenImg,
                            title:
                              'Everyday Kitchen Convenience for Filipino Homes',
                            caption:
                              'Instead of hauling weekly plastic jugs, households enjoy crisp purified mineral water at home on flexible monthly terms.',
                          })
                        }
                        aria-label="Inspect kitchen lifestyle photo"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#080D18] p-6 text-center">
                    <Droplets className="h-7 w-7 text-sky-400" />
                    <p className="mt-2 text-xs font-semibold text-white">
                      Everyday Household Water Security
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Interactive Refill Jug vs Installment Comparison + 5-Year Outflow Bars */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    Household Budget &amp; 5-Year Outflow Comparison (PHP ₱)
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Adjust typical 5-gallon jug consumption to see what a
                    homeowner realizes during a live demo:
                  </p>
                </div>

                {/* Controls */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Weekly 5-Gallon Jugs Bought
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-1">
                      {([4, 6, 8] as const).map((j) => (
                        <motion.button
                          key={j}
                          type="button"
                          {...studioTapProps(prefersReducedMotion)}
                          onClick={() => setJugsPerWeek(j)}
                          className={`tabular-nums min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            jugsPerWeek === j
                              ? 'bg-[#0B4DA2] text-white dark:bg-sky-400 dark:text-slate-950'
                              : 'bg-white text-slate-600 hover:text-slate-950 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                          }`}
                        >
                          {j} Jugs/wk
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Local Refill Cost per Jug
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-1">
                      {([30, 40, 50] as const).map((p) => (
                        <motion.button
                          key={p}
                          type="button"
                          {...studioTapProps(prefersReducedMotion)}
                          onClick={() => setPricePerJug(p)}
                          className={`tabular-nums min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            pricePerJug === p
                              ? 'bg-[#0B4DA2] text-white dark:bg-sky-400 dark:text-slate-950'
                              : 'bg-white text-slate-600 hover:text-slate-950 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                          }`}
                        >
                          ₱{p} / jug
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comparison Numbers */}
                <div className="mt-5 grid grid-cols-1 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-[#F7FAFF] dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="p-4 sm:p-5">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Ongoing Refill Jug Spend
                    </p>
                    <p className="tabular-nums mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                      ₱{monthlyJugSpendPhp.toLocaleString('en-PH')}/mo
                    </p>
                    <p className="tabular-nums mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      ₱{annualJugSpendPhp.toLocaleString('en-PH')} / year forever
                    </p>
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      BMP 400 Installment
                    </p>
                    <p className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#0B4DA2] dark:text-sky-400">
                      ₱{bmp400MonthlyPhp.toLocaleString('en-PH')}/mo
                    </p>
                    <p className="tabular-nums mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      ₱1,650 down &middot; Own forever
                    </p>
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      BMP 1000 Noah+ Installment
                    </p>
                    <p className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#0B4DA2] dark:text-sky-400">
                      ₱{bmp1000MonthlyPhp.toLocaleString('en-PH')}/mo
                    </p>
                    <p className="tabular-nums mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      ₱1,888 down &middot; Family flagship
                    </p>
                  </div>
                </div>

                {/* 5-Year Cumulative Visual Outflow Bars */}
                <div className="mt-5 space-y-3 rounded-2xl border border-slate-200/80 p-4 dark:border-white/10 sm:p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      5-Year Refill Jug Outflow ({jugsPerWeek} jugs/wk @ ₱
                      {pricePerJug})
                    </span>
                    <span className="tabular-nums font-bold text-slate-950 dark:text-white">
                      ₱{fiveYearJugSpendPhp.toLocaleString('en-PH')}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: jugBarPct / 100 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.34,
                        ease: STUDIO_EASE,
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full rounded-full bg-slate-400 dark:bg-slate-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="font-semibold text-[#0B4DA2] dark:text-sky-300">
                      BMP 1000 Noah+ Unit Cash Value (Plus ~2-Yr Filters)
                    </span>
                    <span className="tabular-nums font-bold text-[#0B4DA2] dark:text-sky-400">
                      ₱{bmp1000CashPhp.toLocaleString('en-PH')}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: purifierBarPct / 100 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.34,
                        ease: STUDIO_EASE,
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full rounded-full bg-[#0B4DA2] dark:bg-sky-400"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <p className="max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {monthlyJugSpendPhp >= bmp400MonthlyPhp
                    ? 'At this household’s refill pace, monthly Waters installments sit right beside—or below—what they already spend buying plastic jugs.'
                    : 'Even for lighter households, installment payments build equity in a 10–20+ year home purifier instead of renting plastic jugs indefinitely.'}
                </p>
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={() => onBrowseShop('Table Top')}
                  className="studio-btn-glint inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                >
                  <span>Compare Models in Shop</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* 3. 31-Year Proof, Leadership & Ethical Safeguards + Verified Timeline Rail */}
        <motion.article
          id="why-proof-trust"
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mb-16 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-28px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] sm:rounded-3xl"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-[#0A1324] via-[#0D182C] to-[#060A13] p-6 text-white dark:border-white/10 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
              <div>
                <p className="text-xs font-semibold tracking-[0.02em] text-sky-300">
                  03 &middot; Trust &amp; Institutional Stability
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-[1.75rem]">
                  Backed by 31 Years of Continuity &amp; Proven Leadership
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Founded by{' '}
                  <strong className="font-semibold text-white">
                    Josiah Go
                  </strong>{' '}
                  (CEO 1995–2021, now Chairman) and led in 2026 by President
                  &amp; CEO{' '}
                  <strong className="font-semibold text-white">
                    Calel Gosingtian
                  </strong>
                  , Waters Philippines pairs decades of leadership with full
                  head-office support.
                </p>

                <div className="group relative mt-5 overflow-hidden rounded-xl border border-white/14 bg-[#070B13]">
                  {!failedImages['hqCommunity'] ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={hqCommunityImg}
                        alt="Waters Philippines New Manila headquarters collaboration lounge and product pedestals"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('hqCommunity')}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/88 via-[#050811]/20 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                        <p className="text-[11px] font-semibold text-sky-300">
                          New Manila HQ &amp; After-Sales Hub
                        </p>
                        <motion.button
                          type="button"
                          {...studioIconTapProps(prefersReducedMotion)}
                          onClick={() =>
                            setLightboxPhoto({
                              src: hqCommunityImg,
                              title: 'Waters Philippines Inc. — New Manila HQ',
                              caption:
                                'Located at No. 14 Ilang-Ilang Street, Barangay Mariana, New Manila, Quezon City—supporting distributors and households since 1995.',
                            })
                          }
                          aria-label="Inspect headquarters lounge photo"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex aspect-[16/9] flex-col items-center justify-center bg-[#080D18] p-6 text-center">
                      <Award className="h-7 w-7 text-sky-400" />
                      <p className="mt-2 text-xs font-semibold text-white">
                        New Manila Headquarters
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-white/12 pt-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                  <span>No. 14 Ilang-Ilang Street, New Manila, Quezon City</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-7">
              {TRUST_SAFEGUARDS.map((item, idx) => (
                <div
                  key={item.number}
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    idx >= 2
                      ? 'sm:border-t sm:border-slate-200/80 dark:sm:border-white/10'
                      : ''
                  }`}
                >
                  <div>
                    <p className="tabular-nums text-xs font-bold text-[#0B4DA2] dark:text-sky-400">
                      {item.number} &middot; {item.tag}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[13.5px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified 31-Year Continuity Timeline Strip */}
          <div className="grid grid-cols-1 divide-y divide-slate-200/80 border-t border-slate-200/80 bg-[#F7FAFF] dark:divide-white/10 dark:border-white/10 dark:bg-[#080C15] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {LEGACY_TIMELINE.map((node) => (
              <div key={node.year} className="px-5 py-4">
                <p className="tabular-nums font-display text-sm font-extrabold text-[#0B4DA2] dark:text-sky-400">
                  {node.year}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {node.milestone}
                </p>
              </div>
            ))}
          </div>
          <span aria-hidden="true" className="studio-rim-bottom" />
        </motion.article>

        {/* 4. Interactive "Who Thrives at WatersPH?" Path Matcher */}
        <motion.div
          id="why-who-joins"
          {...inViewRevealProps(prefersReducedMotion)}
          className="mb-16"
        >
          <div className="mb-7 flex flex-col gap-5 border-b border-slate-200/80 pb-6 dark:border-white/10 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                04 &middot; Matching Your Goals
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.03em] text-slate-950 [text-wrap:balance] dark:text-white">
                Who Thrives as a WatersPH Distributor?
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300">
                Choose the profile closest to your current schedule to see how
                distributors begin without sacrificing work or family priorities:
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Distributor background profiles"
              className="flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_8px_24px_-12px_rgba(15,35,85,0.12)] no-scrollbar dark:border-white/12 dark:bg-[#0B101A]"
            >
              {WHO_JOINS_PROFILES.map((profile) => {
                const active = activeProfileId === profile.id;
                return (
                  <motion.button
                    key={profile.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={() => setActiveProfileId(profile.id)}
                    className={`relative min-h-[40px] shrink-0 overflow-hidden whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-white dark:text-slate-950'
                        : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : 'why-profile-tab'
                        }
                        transition={tabIndicatorTransition(
                          prefersReducedMotion
                        )}
                        className="absolute inset-0 rounded-lg bg-[#0B4DA2] dark:bg-sky-400"
                      />
                    )}
                    <span className="relative z-10">{profile.tabLabel}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <motion.article
            key={activeProfile.id}
            {...fadeSwapMotionProps(prefersReducedMotion)}
            className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)] sm:rounded-3xl"
          >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <div className="flex flex-col justify-between bg-gradient-to-br from-[#0A1324] via-[#0D182C] to-[#060A13] p-6 text-white sm:p-8 lg:col-span-6 lg:p-9">
                  <div>
                    <p className="text-xs font-semibold text-sky-300">
                      Path Focus &middot; {activeProfile.tabLabel}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white [text-wrap:balance]">
                      {activeProfile.headline}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {activeProfile.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                    <motion.button
                      type="button"
                      {...studioButtonMotionProps(prefersReducedMotion)}
                      onClick={onNavigateRegistration}
                      className="studio-btn-glint inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-100 cursor-pointer"
                    >
                      <span>Start via Free BOSS</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </motion.button>
                    <motion.button
                      type="button"
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={onNavigateEarning}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-sky-300 transition-colors hover:text-white cursor-pointer"
                    >
                      <span>View Income Scenarios</span>
                    </motion.button>
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 lg:col-span-6">
                  <div className="p-5 sm:p-6">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Typical Weekly Rhythm
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                      {activeProfile.weeklyRhythm}
                    </p>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Core Structural Advantage
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                      {activeProfile.keyAdvantage}
                    </p>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      First Milestone Target
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B4DA2] dark:text-sky-400">
                      {activeProfile.firstMilestone}
                    </p>
                  </div>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.article>
        </motion.div>

        {/* 5. Two-Column Editorial Q&A Before Your First BOSS Seminar */}
        <motion.div
          id="why-faq"
          {...inViewRevealProps(prefersReducedMotion)}
          className="mb-16"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                  05 &middot; Transparent Answers
                </p>
                <h2 className="mt-1.5 font-display text-[clamp(1.65rem,2.4vw,2.15rem)] font-extrabold tracking-[-0.03em] text-slate-950 [text-wrap:balance] dark:text-white">
                  Common Questions Before You Attend BOSS
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Clear, straightforward facts about credentials, inventory,
                  financing, and what actually happens during an orientation.
                </p>
                <div className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-white/12 dark:bg-[#0B101A]">
                  <span aria-hidden="true" className="studio-rim-top" />
                  <p className="text-xs font-bold text-slate-950 dark:text-white">
                    Prefer a Direct Conversation?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Speak directly with our New Manila team for schedule options
                    and starter packages.
                  </p>
                  <motion.button
                    type="button"
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={onNavigateContact}
                    className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#0B4DA2] transition-colors hover:underline dark:text-sky-400 cursor-pointer"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" />
                    <span>Schedule 1-on-1 Orientation</span>
                  </motion.button>
                  <span aria-hidden="true" className="studio-rim-bottom" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white divide-y divide-slate-200/80 shadow-[0_20px_54px_-28px_rgba(15,35,85,0.14)] dark:divide-white/10 dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl">
                <span aria-hidden="true" className="studio-rim-top" />
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) =>
                            prev === item.id ? '' : item.id
                          )
                        }
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-sky-50/45 dark:hover:bg-white/[0.02] cursor-pointer"
                      >
                        <span className="font-display text-sm font-bold text-slate-950 dark:text-white sm:text-base">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0B4DA2] transition-transform duration-200 dark:text-sky-400 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={
                              prefersReducedMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.22,
                              ease: STUDIO_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="max-w-[68ch] px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
                <span aria-hidden="true" className="studio-rim-bottom" />
              </div>
            </div>
          </div>
        </motion.div>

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
                06 &middot; Take Your First Look with Zero Obligation
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white [text-wrap:balance] sm:text-[1.85rem]">
                Experience a Live Water Demo &amp; BOSS Orientation
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Register for a free Business Opportunity Service Seminar (BOSS),
                inspect our 5 income streams in detail, or book a 1-on-1
                orientation with our New Manila team.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                {...studioButtonMotionProps(prefersReducedMotion)}
                onClick={onNavigateRegistration}
                className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] transition-colors duration-150 hover:bg-sky-100 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-[#0B4DA2]" />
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

          <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs text-slate-400">
            <span>
              Waters Philippines, Inc. &bull; No. 14 Ilang-Ilang Street,
              Barangay Mariana, New Manila, Quezon City &bull; 1995–2026
            </span>
            <motion.button
              type="button"
              {...studioTapProps(prefersReducedMotion)}
              onClick={onNavigateEarning}
              className="inline-flex items-center gap-1 font-semibold text-sky-300 transition-colors hover:text-white cursor-pointer"
            >
              <Users className="h-3.5 w-3.5" />
              <span>View Earning Opportunity Guide</span>
            </motion.button>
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
