import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  Quote,
  Send,
  ShoppingBag,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { WATERS_PRODUCTS, type ShopCategory } from '../data/products';
import {
  STUDIO_EASE,
  backdropMotionProps,
  fadeSwapMotionProps,
  inViewRevealProps,
  modalPanelMotionProps,
  tabIndicatorTransition,
} from '../utils/motion';

type StoryCategory =
  | 'All Stories'
  | 'Family Wellness'
  | 'Distributor Growth'
  | 'Office & Clinic';

interface SuccessStory {
  id: string;
  name: string;
  role: string;
  location: string;
  category: Exclude<StoryCategory, 'All Stories'>;
  sinceYear: string;
  productId: string;
  productName: string;
  headline: string;
  quote: string;
  fullStory: string[];
  highlights: string[];
  featured?: boolean;
}

const STORY_CATEGORIES: StoryCategory[] = [
  'All Stories',
  'Family Wellness',
  'Distributor Growth',
  'Office & Clinic',
];

const INITIAL_STORIES: SuccessStory[] = [
  {
    id: 'story-reyes-qc',
    name: 'Maricel & Enrico Reyes',
    role: 'Regional Team Leaders · Quezon City',
    location: 'Quezon City, Metro Manila',
    category: 'Distributor Growth',
    sinceYear: 'Since 2019',
    productId: 'bmp-1000',
    productName: 'BMP 1000 Noah+',
    headline: 'From a single kitchen pot to a 40-household wellness network across NCR',
    quote:
      'We started because we were tired of hauling five-gallon jugs up to our third-floor unit. Six months later, neighbors who tasted our water were asking how to get their own.',
    fullStory: [
      'In 2019, Enrico and Maricel were spending over ₱1,800 every month on delivered purified water jugs for a family of five, while worrying about plastic storage in warm weather and late weekend deliveries.',
      'After attending a Waters demo in Ortigas, they brought home a BMP 1000 Noah+ on installment. Within two weeks, their children noticed the crisp taste immediately, and Maricel began bringing bottled samples to her school PTA meetings.',
      'By registering as official Waters members and hosting small living-room water comparison demos on Saturdays, they turned word-of-mouth referrals into a steady secondary income that paid off their unit early and grew into an active team across Quezon City, Marikina, and Antipolo.',
    ],
    highlights: [
      'Replaced 18+ refilling-station jugs per month',
      'Paid off installment plan ahead of schedule',
      'Mentors 40+ active households in Metro Manila',
    ],
    featured: true,
  },
  {
    id: 'story-villanueva-cebu',
    name: 'Dr. Clarissa Villanueva',
    role: 'Dental Clinic Director · Cebu City',
    location: 'Cebu City, Cebu',
    category: 'Office & Clinic',
    sinceYear: 'Since 2021',
    productId: 'bmp-1100a',
    productName: 'BMP 1100A H/C',
    headline: 'Hot and cold alkaline hydration for patients and a 12-person clinical team',
    quote:
      'Having instant hot tea water and crisp cold alkaline water in our patient lounge eliminated single-use bottles across all three treatment rooms.',
    fullStory: [
      'Before installing the Waters BMP 1100A Hot & Cold Dispenser, our clinic went through cases of disposable bottled water every week for waiting patients and staff.',
      'Switching to the BMP 1100A gave our reception area a clean, clinical centerpiece with continuous multi-stage purification and zero reliance on plastic jug deliveries.',
      'Our staff uses more water throughout long shifts, and patients regularly ask what system we use in the lobby.',
    ],
    highlights: [
      'Zero single-use plastic water bottles in clinic',
      'Instant hot & cold dispense for staff breaks',
      'Scheduled filter upkeep twice a year',
    ],
  },
  {
    id: 'story-santos-pampanga',
    name: 'Noel & Teresa Pangilinan',
    role: 'Homeowners & Parents · San Fernando',
    location: 'San Fernando, Pampanga',
    category: 'Family Wellness',
    sinceYear: 'Since 2020',
    productId: 'bmp-2000',
    productName: 'BMP 2000 Noah+',
    headline: 'Reliable clean mineral water through typhoons and brownouts in Pampanga',
    quote:
      'When power goes out during monsoon season, our BMP 2000 keeps filtering tap water with zero electricity and enough tank capacity for the whole family.',
    fullStory: [
      'Living with elderly parents and two teenagers meant water consumption at home was nonstop, especially during hot summer months in Central Luzon.',
      'We chose the large-capacity BMP 2000 Noah+ because it works purely by gravity without needing a wall outlet. Even during week-long storm outages, we never had to line up for emergency bottled water.',
      'Cooking rice, soups, and baby formula with clean mineral-enriched water became part of our daily routine.',
    ],
    highlights: [
      '100% non-electric gravity filtration during outages',
      'High-capacity glass lower tank for 7 family members',
      'Consistent taste for cooking and daily hydration',
    ],
  },
  {
    id: 'story-dizon-davao',
    name: 'Jayson Dizon',
    role: 'Independent Waters Distributor · Davao',
    location: 'Davao City, Davao del Sur',
    category: 'Distributor Growth',
    sinceYear: 'Since 2022',
    productId: 'bmp-400',
    productName: 'BMP 400',
    headline: 'Building a part-time Mindanao business while keeping a full-time engineering job',
    quote:
      'People do not need hard selling when they can taste the difference and see the mineral clarity side by side in five minutes.',
    fullStory: [
      'Jayson started with a compact BMP 400 in his Davao apartment because it fit cleanly beside his coffee setup without taking up counter space.',
      'After colleagues at his civil engineering firm noticed him bringing mineral water in reusable flasks every morning, three coworkers ordered units for their parents in Digos and Tagum.',
      'Using Waters online credit and cash forms made submitting orders simple even while traveling across project sites in Mindanao.',
    ],
    highlights: [
      'Started with a compact BMP 400 starter unit',
      'Expanded referrals across Davao, Digos, and Tagum',
      'Seamless online member & credit processing',
    ],
  },
  {
    id: 'story-mendoza-makati',
    name: 'Atty. Bianca Mendoza',
    role: 'Boutique Law Office · Makati',
    location: 'Makati City, Metro Manila',
    category: 'Office & Clinic',
    sinceYear: 'Since 2023',
    productId: 'nicc-a-plus',
    productName: 'NICC-A+ Dispenser',
    headline: 'Modern countertop hydration for client briefings and late-night case prep',
    quote:
      'Clients always comment on how smooth the water tastes in our conference room, and our paralegal team no longer waits on lobby delivery permits.',
    fullStory: [
      'In a high-rise Makati office tower, coordinating external water jug deliveries through building security was a weekly headache.',
      'Installing the Waters dispenser resolved building logistics completely while giving our partners and guests pure, chilled and hot mineral water on demand.',
    ],
    highlights: [
      'Eliminated building delivery gate passes',
      'Clean modern footprint in client lounge',
      'Significant annual savings vs. bottled service',
    ],
  },
  {
    id: 'story-bautista-iloilo',
    name: 'Lourdes Bautista',
    role: 'Retired Teacher · Iloilo City',
    location: 'Iloilo City, Iloilo',
    category: 'Family Wellness',
    sinceYear: 'Since 2018',
    productId: 'waters-compact',
    productName: 'Waters Compact',
    headline: 'Seven years of dependable daily hydration and genuine filter support',
    quote:
      'My unit from 2018 still looks brand new on our dining sideboard—every replacement cartridge arrives right on schedule.',
    fullStory: [
      'After retiring from teaching in Iloilo, Lourdes wanted a low-maintenance purifier that did not require heavy lifting or complicated plumbing.',
      'Her Waters Compact has served her household for over seven years, with genuine replacement ceramic domes and main filter cartridges keeping water fresh year after year.',
    ],
    highlights: [
      '7+ years of reliable everyday operation',
      'Simple lift-and-pour countertop ergonomics',
      'Backed by genuine Waters filter replacements',
    ],
  },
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
  const [stories, setStories] = useState<SuccessStory[]>(INITIAL_STORIES);
  const [selectedCategory, setSelectedCategory] =
    useState<StoryCategory>('All Stories');
  const [activeStory, setActiveStory] = useState<SuccessStory | null>(null);
  const [shareOpen, setShareOpen] = useState(false);

  const [shareName, setShareName] = useState('');
  const [shareLocation, setShareLocation] = useState('');
  const [shareCategory, setShareCategory] =
    useState<Exclude<StoryCategory, 'All Stories'>>('Family Wellness');
  const [shareProductId, setShareProductId] = useState(WATERS_PRODUCTS[1].id);
  const [shareHeadline, setShareHeadline] = useState('');
  const [shareText, setShareText] = useState('');
  const [shareError, setShareError] = useState('');
  const [shareSuccess, setShareSuccess] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveStory(null);
        setShareOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const productImageById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of WATERS_PRODUCTS) {
      map[p.id] = p.image;
    }
    return map;
  }, []);

  const filteredStories = useMemo(() => {
    if (selectedCategory === 'All Stories') return stories;
    return stories.filter((s) => s.category === selectedCategory);
  }, [stories, selectedCategory]);

  const spotlightStory =
    filteredStories.find((s) => s.featured) ?? filteredStories[0] ?? null;

  const gridStories = useMemo(() => {
    if (!spotlightStory) return [];
    return filteredStories.filter((s) => s.id !== spotlightStory.id);
  }, [filteredStories, spotlightStory]);

  const handleShareSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!shareName.trim()) {
      setShareError('Please enter your name.');
      return;
    }
    if (!shareLocation.trim()) {
      setShareError('Please enter your city or province.');
      return;
    }
    if (!shareHeadline.trim()) {
      setShareError('Please enter a brief headline for your story.');
      return;
    }
    if (!shareText.trim() || shareText.trim().length < 20) {
      setShareError('Please share at least a couple of sentences about your experience.');
      return;
    }

    const chosenProduct =
      WATERS_PRODUCTS.find((p) => p.id === shareProductId) ?? WATERS_PRODUCTS[0];

    const newStory: SuccessStory = {
      id: `story-user-${Date.now()}`,
      name: shareName.trim(),
      role: `Waters Community Member · ${shareLocation.trim()}`,
      location: shareLocation.trim(),
      category: shareCategory,
      sinceYear: '2026 Member',
      productId: chosenProduct.id,
      productName: chosenProduct.title,
      headline: shareHeadline.trim(),
      quote: shareText.trim(),
      fullStory: [shareText.trim()],
      highlights: [
        `Uses ${chosenProduct.title}`,
        `Based in ${shareLocation.trim()}`,
        'Submitted by Waters Philippines community',
      ],
    };

    setStories((prev) => [newStory, ...prev]);
    setSelectedCategory('All Stories');
    setShareError('');
    setShareSuccess(true);
    setShareName('');
    setShareLocation('');
    setShareHeadline('');
    setShareText('');
  };

  return (
    <section
      id="success-stories-page"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] pb-20 pt-8 text-slate-900 dark:from-[#06080D] dark:via-[#090D16] dark:to-[#06080D] dark:text-slate-100 sm:pt-10"
    >
      {/* Ambient Background Grid & Soft Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-45 dark:opacity-65" />
        <div className="absolute -right-20 top-6 h-[460px] w-[460px] rounded-full bg-sky-300/25 blur-[130px] dark:bg-sky-500/12" />
        <div className="absolute left-1/4 top-1/3 h-[360px] w-[420px] rounded-full bg-cyan-200/25 blur-[120px] dark:bg-cyan-500/8" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="mb-8 flex flex-col gap-6 border-b border-slate-200/80 pb-7 dark:border-white/10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4DA2] transition-colors hover:text-[#083B7E] dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </button>
            <p className="mt-3 text-[13px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
              Waters Philippines Community
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[2.65rem]">
              Success Stories
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
              Real Filipino households, clinics, and independent distributors building healthier daily hydration and lasting community impact with Waters Bio-Mineral systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setShareSuccess(false);
                setShareError('');
                setShareOpen(true);
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0B4DA2] dark:text-sky-400" />
              <span>Share Your Story</span>
            </button>
            <button
              type="button"
              onClick={onNavigateRegistration}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.5)] transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Become a Member</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter stories by category"
            className="flex flex-wrap items-center gap-2"
          >
            {STORY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[38px] overflow-hidden rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-[#0B4DA2]/35 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : 'stories-active-category'
                      }
                      transition={tabIndicatorTransition(prefersReducedMotion)}
                      className="absolute inset-0 rounded-xl bg-[#0B4DA2] shadow-sm dark:bg-sky-400"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
          <p className="tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing {filteredStories.length}{' '}
            {filteredStories.length === 1 ? 'story' : 'stories'}
          </p>
        </div>

        {/* Featured Spotlight Story */}
        <AnimatePresence mode="wait">
          {spotlightStory && (
            <motion.article
              key={spotlightStory.id}
              {...fadeSwapMotionProps(prefersReducedMotion)}
              className="relative mb-10 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(15,35,85,0.14)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.8)]"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative flex flex-col items-center justify-center border-b border-slate-200/80 bg-gradient-to-br from-[#EAF3FF] via-[#F5FAFF] to-[#E2EEFF] p-8 dark:border-white/10 dark:from-[#0C1423] dark:via-[#0F1829] dark:to-[#0A101B] lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
                  <Award className="h-3.5 w-3.5" />
                  Featured Story
                </span>

                <div className="my-4 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                  <img
                    src={
                      productImageById[spotlightStory.productId] ??
                      WATERS_PRODUCTS[1].image
                    }
                    alt={spotlightStory.productName}
                    referrerPolicy="no-referrer"
                    className="cf-product-img h-full w-auto object-contain"
                  />
                </div>

                <div className="mt-2 text-center">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    {spotlightStory.productName}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {spotlightStory.sinceYear}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-[#0B4DA2] dark:text-sky-400">
                      {spotlightStory.category}
                    </span>
                    <span className="text-slate-300 dark:text-white/20">•</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {spotlightStory.location}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-[1.75rem]">
                    {spotlightStory.headline}
                  </h2>

                  <blockquote className="mt-4 flex gap-3 rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                    <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <p>&ldquo;{spotlightStory.quote}&rdquo;</p>
                  </blockquote>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                    {spotlightStory.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-lg border border-slate-200/70 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <div>
                    <p className="text-sm font-bold text-slate-950 dark:text-white">
                      {spotlightStory.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {spotlightStory.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveStory(spotlightStory)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Stories Grid */}
        {gridStories.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridStories.map((story, idx) => (
              <motion.article
                key={story.id}
                layout={prefersReducedMotion ? false : 'position'}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  delay: prefersReducedMotion ? 0 : Math.min(idx, 5) * 0.05,
                  ease: STUDIO_EASE,
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-colors duration-200 hover:-translate-y-0.5 hover:border-[#0B4DA2]/35 hover:shadow-[0_18px_40px_-22px_rgba(11,77,162,0.2)] dark:border-white/12 dark:bg-[#0B101A] dark:hover:border-sky-400/35"
              >
                <span aria-hidden="true" className="studio-rim-top" />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                      {story.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {story.sinceYear}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-slate-950 dark:text-white">
                    {story.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#EDF5FF] p-1 dark:bg-[#11192A]">
                      <img
                        src={
                          productImageById[story.productId] ??
                          WATERS_PRODUCTS[0].image
                        }
                        alt={story.productName}
                        referrerPolicy="no-referrer"
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-950 dark:text-white">
                        {story.name}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {story.productName} · {story.location}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveStory(story)}
                    className="mt-4 inline-flex w-full min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors group-hover:border-[#0B4DA2]/40 group-hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-200 dark:group-hover:border-sky-400/45 dark:group-hover:text-sky-300 cursor-pointer"
                  >
                    <span>Read Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Bottom CTA Band */}
        <motion.div
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-white/12 dark:bg-[#0B101A] sm:p-8 lg:flex-row lg:items-center"
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div>
            <p className="text-xs font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
              Start Your Own Chapter
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Ready to bring Waters into your home or community?
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-400">
              Register as an official Waters Philippines member or browse our Bio-Mineral Pot and Dispenser lineup.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onBrowseShop('All Products')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Browse Shop</span>
            </button>
            <button
              type="button"
              onClick={onNavigateRegistration}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              <span>Member Registration</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full Story Reader Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            key="story-reader-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-modal-title"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveStory(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm dark:bg-black/80 sm:p-4"
          >
            <motion.div
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-x-hidden overflow-y-auto rounded-2xl border border-slate-200/90 bg-white/97 p-5 text-slate-900 shadow-2xl backdrop-blur-2xl dark:border-white/14 dark:bg-[#0B101A]/97 dark:text-slate-100 sm:p-7"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#0B4DA2] dark:text-sky-400">
                    {activeStory.category}
                  </span>
                  <span className="text-slate-300 dark:text-white/20">•</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {activeStory.location}
                  </span>
                  <span className="text-slate-300 dark:text-white/20">•</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {activeStory.sinceYear}
                  </span>
                </div>
                <h3
                  id="story-modal-title"
                  className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl"
                >
                  {activeStory.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story"
                className="grid min-h-[40px] min-w-[40px] shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-4 rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#EDF5FF] p-1.5 dark:bg-[#11192A]">
                <img
                  src={
                    productImageById[activeStory.productId] ??
                    WATERS_PRODUCTS[0].image
                  }
                  alt={activeStory.productName}
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-950 dark:text-white">
                  {activeStory.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeStory.role}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                  System: {activeStory.productName}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeStory.fullStory.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-white/10 dark:bg-white/[0.02]">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Key Highlights
              </p>
              <ul className="mt-2.5 space-y-2">
                {activeStory.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  setActiveStory(null);
                  onBrowseShop('All Products');
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                Explore {activeStory.productName}
              </button>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
              >
                Close
              </button>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Your Story Modal */}
      <AnimatePresence>
        {shareOpen && (
          <motion.div
            key="share-story-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-story-title"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShareOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm dark:bg-black/80 sm:p-4"
          >
            <motion.div
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative max-h-[90dvh] w-full max-w-lg overflow-x-hidden overflow-y-auto rounded-2xl border border-slate-200/90 bg-white/97 p-5 text-slate-900 shadow-2xl backdrop-blur-2xl dark:border-white/14 dark:bg-[#0B101A]/97 dark:text-slate-100 sm:p-6"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
              <div>
                <p className="text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                  Waters Community
                </p>
                <h3
                  id="share-story-title"
                  className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  Share Your Waters Story
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                aria-label="Close form"
                className="grid min-h-[38px] min-w-[38px] shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {shareSuccess ? (
                <motion.div
                  key="share-story-success"
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-400/30 dark:bg-emerald-500/10"
                >
                  <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <p className="font-display text-base font-bold text-slate-950 dark:text-white">
                      Your story has been added
                    </p>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Thank you for sharing how Waters Philippines supports your household or team. It is now visible in the stories list.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShareOpen(false)}
                    className="mt-4 w-full rounded-xl bg-[#0B4DA2] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="share-story-form"
                  onSubmit={handleShareSubmit}
                  {...fadeSwapMotionProps(prefersReducedMotion)}
                  className="mt-5 space-y-4"
                >
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="story-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="story-name"
                      type="text"
                      value={shareName}
                      onChange={(e) => setShareName(e.target.value)}
                      placeholder="e.g. Elena Cruz"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="story-location"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      City / Province
                    </label>
                    <input
                      id="story-location"
                      type="text"
                      value={shareLocation}
                      onChange={(e) => setShareLocation(e.target.value)}
                      placeholder="e.g. Pasig City"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="story-category"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Story Type
                    </label>
                    <select
                      id="story-category"
                      value={shareCategory}
                      onChange={(e) =>
                        setShareCategory(
                          e.target.value as Exclude<StoryCategory, 'All Stories'>
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-950 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#111827] dark:text-white dark:focus:border-sky-400"
                    >
                      <option value="Family Wellness">Family Wellness</option>
                      <option value="Distributor Growth">Distributor Growth</option>
                      <option value="Office & Clinic">Office &amp; Clinic</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="story-product"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Waters System
                    </label>
                    <select
                      id="story-product"
                      value={shareProductId}
                      onChange={(e) => setShareProductId(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-950 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#111827] dark:text-white dark:focus:border-sky-400"
                    >
                      {WATERS_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="story-headline"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Story Title
                  </label>
                  <input
                    id="story-headline"
                    type="text"
                    value={shareHeadline}
                    onChange={(e) => setShareHeadline(e.target.value)}
                    placeholder="e.g. Clean mineral water for our growing family"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="story-body"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Experience
                  </label>
                  <textarea
                    id="story-body"
                    rows={3}
                    value={shareText}
                    onChange={(e) => setShareText(e.target.value)}
                    placeholder="Share how Waters helped your family, workplace, or business..."
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                  />
                </div>

                {shareError && (
                  <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                    {shareError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 pt-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setShareOpen(false)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Publish Story</span>
                  </button>
                </div>
                </motion.form>
              )}
            </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
