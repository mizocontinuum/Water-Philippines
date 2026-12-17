import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Layers,
  SlidersHorizontal,
} from 'lucide-react';
import { getCircularDiff } from '../utils/carousel';
import {
  CAROUSEL_DRAG_SPRING,
  CAROUSEL_SETTLE_SPRING,
  STUDIO_EASE,
  inViewRevealProps,
  studioIconTapProps,
  studioTapProps,
  tabIndicatorTransition,
} from '../utils/motion';

type PackageItemStatus = 'Included' | 'Optional';
export type PackageFilterMode = 'all' | 'included' | 'optional';
type ViewportSize = 'mobile' | 'tablet' | 'desktop';

interface PackageItem {
  id: string;
  index: string;
  quantity: number;
  status: PackageItemStatus;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  footerLabel?: string;
  actionLabel?: string;
  actionType?: 'shop' | 'service' | 'installment';
}

const PACKAGE_ITEMS: PackageItem[] = [
  {
    id: 'cotton-sediment',
    index: '01',
    quantity: 80,
    status: 'Included',
    category: 'Pre-Filtration',
    title: 'Cotton Sediment Pre-Filters',
    description: 'Removes suspended solids from water.',
    image: '/assets/aistudio/image_b7e2539c.png',
    imageAlt: '80 Cotton Sediment Pre-Filter pads for Waters Bio Mineral Pot',
    footerLabel: 'Included with BMP Noah+',
  },
  {
    id: 'carbon-prefilter',
    index: '02',
    quantity: 4,
    status: 'Included',
    category: 'Carbon Stage',
    title: 'Granular Activated Carbon Pre-Filters',
    description: 'Reduces chlorine and unwanted substances.',
    image: '/assets/aistudio/image_1eed9d08.png',
    imageAlt: 'Granular Activated Carbon Pre-Filter cartridge',
    footerLabel: 'Included with BMP Noah+',
  },
  {
    id: 'main-filter',
    index: '03',
    quantity: 1,
    status: 'Included',
    category: 'Core Cartridge',
    title: 'Multi-Stage Main Filter',
    description: 'Filters residual impurities and heavy metals.',
    image: '/assets/aistudio/image_20755b51.png',
    imageAlt:
      'Multi-Stage Main Filter cartridge showing mineral and carbon layers',
    footerLabel: 'Included with BMP Noah+',
  },
  {
    id: 'glass-pot',
    index: '04',
    quantity: 1,
    status: 'Included',
    category: 'Storage Vessel',
    title: 'Glass Pot',
    description: 'Stores purified water in glass, not plastic.',
    image: '/assets/aistudio/image_8f0fe17d.png',
    imageAlt: 'Blue tinted Glass Pot reservoir for clean water storage',
    footerLabel: 'Zero-plastic storage',
  },
  {
    id: 'sub-mineral',
    index: '05',
    quantity: 1,
    status: 'Included',
    category: 'Mineral Enrichment',
    title: 'Sub-Mineral Freshness Filter',
    description: 'Adds 20+ minerals and preserves freshness and taste.',
    image: '/assets/aistudio/image_e4deed0c.png',
    imageAlt: 'Sub-Mineral Freshness Filter filled with natural mineral stones',
    footerLabel: 'Mineral replenishment',
  },
  {
    id: 'dual-magnet',
    index: '06',
    quantity: 2,
    status: 'Included',
    category: 'Magnetic Conditioning',
    title: 'Dual Magnet',
    description: 'Magnetic components integrated into the system.',
    image: '/assets/aistudio/image_bd552030.png',
    imageAlt: 'Dual Magnet ring components for Waters Bio Mineral Pot',
    footerLabel: 'Integrated ring pair',
  },
  {
    id: 'steel-faucet',
    index: '07',
    quantity: 1,
    status: 'Included',
    category: 'Dispense Hardware',
    title: 'Steel Faucet',
    description: 'Durable, non-plastic steel faucet.',
    image: '/assets/aistudio/image_3a54d4e7.png',
    imageAlt: 'Chrome-plated stainless steel faucet tap',
    footerLabel: 'Non-plastic dispense tap',
  },
  {
    id: 'free-delivery',
    index: '08',
    quantity: 1,
    status: 'Included',
    category: 'Fulfillment',
    title: 'FREE Delivery',
    description: 'Delivery included with your Waters system.',
    image: '/assets/aistudio/image_ad3ee406.png',
    imageAlt: 'Waters Philippines doorstep delivery courier and delivery truck',
    footerLabel: 'Nationwide dispatch',
  },
  {
    id: 'parts-filters',
    index: '09',
    quantity: 1,
    status: 'Optional',
    category: 'Aftercare',
    title: 'Parts & Filters Available',
    description: 'Replacement parts and filters available when needed.',
    image: '/assets/aistudio/image_609ae994.png',
    imageAlt: 'Waters BMP 1000 Noah replacement parts and filtration diagram',
    actionLabel: 'Shop replacement filters',
    actionType: 'shop',
  },
  {
    id: 'home-detox',
    index: '10',
    quantity: 1,
    status: 'Included',
    category: 'Live Onboarding',
    title: 'Home Detox Party',
    description: 'Complimentary Waters home product demonstration.',
    image: '/assets/aistudio/image_10e68a3d.png',
    imageAlt: 'Complimentary Waters Home Detox Party wellness demonstration',
    footerLabel: 'Complimentary session',
  },
  {
    id: 'field-service',
    index: '11',
    quantity: 1,
    status: 'Optional',
    category: 'Care & Support',
    title: 'Field Service',
    description: 'Lifetime field service access available.',
    image: '/assets/aistudio/image_37ff8460.png',
    imageAlt: 'Waters Philippines customer support and field service specialist',
    actionLabel: 'Ask about service',
    actionType: 'service',
  },
  {
    id: 'installment',
    index: '12',
    quantity: 1,
    status: 'Optional',
    category: 'Flexible Payment',
    title: 'In-House Installment',
    description: 'In-house installment options available.',
    image: '/assets/aistudio/image_64c32cb8.png',
    imageAlt: 'Flexible monthly installment schedule and payment planner',
    actionLabel: 'Apply for installment',
    actionType: 'installment',
  },
];

const AUTO_SLIDE_MS = 4400;

interface CompletePackageSectionProps {
  isDark: boolean;
  focusTrigger?: number;
  requestedFilter?: PackageFilterMode;
  onApplyInstallment: () => void;
  onShopReplacementFilters: () => void;
  onAskAboutService: () => void;
}

export function CompletePackageSection({
  isDark,
  focusTrigger = 0,
  requestedFilter = 'all',
  onApplyInstallment,
  onShopReplacementFilters,
  onAskAboutService,
}: CompletePackageSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filterMode, setFilterMode] = useState<PackageFilterMode>('all');
  const [viewportSize, setViewportSize] = useState<ViewportSize>('desktop');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isSpotlight, setIsSpotlight] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [tilt, setTilt] = useState<{ rx: number; ry: number; gx: number; gy: number }>({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 35,
  });

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const didDragRef = useRef<boolean>(false);
  const tiltRafRef = useRef<number | null>(null);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelStepAtRef = useRef<number>(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (filterMode === 'included') {
      return PACKAGE_ITEMS.filter((item) => item.status === 'Included');
    }
    if (filterMode === 'optional') {
      return PACKAGE_ITEMS.filter((item) => item.status === 'Optional');
    }
    return PACKAGE_ITEMS;
  }, [filterMode]);

  useEffect(() => {
    const syncViewport = () => {
      const w = window.innerWidth;
      if (w < 640) setViewportSize('mobile');
      else if (w < 1024) setViewportSize('tablet');
      else setViewportSize('desktop');
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  const totalItems = filteredItems.length;
  const clampedIndex = Math.min(activeIndex, Math.max(0, totalItems - 1));
  const activeItem = filteredItems[clampedIndex];

  const stepToIndex = useCallback(
    (nextIndex: number) => {
      if (totalItems <= 1) return;
      const wrapped = ((nextIndex % totalItems) + totalItems) % totalItems;
      setActiveIndex(wrapped);
    },
    [totalItems]
  );

  useEffect(() => {
    setActiveIndex(0);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  }, [filterMode]);

  // Direct consistent reset & arrival focus when triggered from CTAs or quick links
  useEffect(() => {
    if (focusTrigger <= 0) return;
    setFilterMode(requestedFilter);
    setActiveIndex(0);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
    setIsSpotlight(true);
    const t = window.setTimeout(() => setIsSpotlight(false), 1200);
    return () => window.clearTimeout(t);
  }, [focusTrigger, requestedFilter]);

  // Smooth continuous 3D rotation (no clickable Auto-Slide toggle)
  useEffect(() => {
    if (prefersReducedMotion || isPaused || totalItems <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalItems);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, totalItems, clampedIndex]);

  // Laptop two-finger trackpad swipe (horizontal wheel) & Shift+Scroll support
  useEffect(() => {
    const el = stageRef.current;
    if (!el || totalItems <= 1) return;

    const onWheel = (e: WheelEvent) => {
      const horizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;

      if (Math.abs(horizontalDelta) < 4) return;

      e.preventDefault();

      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);

      const now = performance.now();
      if (now - lastWheelStepAtRef.current < 360) {
        return;
      }

      wheelAccumRef.current += horizontalDelta;
      if (Math.abs(wheelAccumRef.current) >= 24) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastWheelStepAtRef.current = now;
        setActiveIndex((prev) => (prev + dir + totalItems) % totalItems);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, [totalItems]);

  // Real-time mouse/trackpad drag tracking & smooth release snap
  useEffect(() => {
    if (!isDragging) return;

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (pointerStartX.current === null) return;
      const rawDelta = e.clientX - pointerStartX.current;
      if (Math.abs(rawDelta) > 6) didDragRef.current = true;
      if (!prefersReducedMotion) {
        setDragOffset(Math.max(-96, Math.min(96, rawDelta * 0.45)));
      }
    };

    const handleWindowPointerUp = (e: PointerEvent) => {
      if (pointerStartX.current !== null) {
        const delta = e.clientX - pointerStartX.current;
        pointerStartX.current = null;
        if (delta > 28) stepToIndex(clampedIndex - 1);
        else if (delta < -28) stepToIndex(clampedIndex + 1);
      }
      setDragOffset(0);
      setIsDragging(false);
      window.requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    };

    const handleWindowPointerCancel = () => {
      pointerStartX.current = null;
      setDragOffset(0);
      setIsDragging(false);
      window.requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerCancel);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerCancel);
    };
  }, [isDragging, clampedIndex, stepToIndex, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current);
      }
    };
  }, []);

  const handleAction = (actionType?: PackageItem['actionType']) => {
    if (actionType === 'shop') onShopReplacementFilters();
    else if (actionType === 'service') onAskAboutService();
    else if (actionType === 'installment') onApplyInstallment();
  };

  const handleCenterTiltMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || viewportSize === 'mobile') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current);
    }
    tiltRafRef.current = window.requestAnimationFrame(() => {
      setTilt({
        rx: (0.5 - py) * 5.5,
        ry: (px - 0.5) * 7,
        gx: Math.round(px * 100),
        gy: Math.round(py * 100),
      });
    });
  };

  const resetCenterTilt = () => {
    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  };

  const includedCount = PACKAGE_ITEMS.filter(
    (item) => item.status === 'Included'
  ).length;
  const optionalCount = PACKAGE_ITEMS.filter(
    (item) => item.status === 'Optional'
  ).length;

  const get3DTransform = (offset: number) => {
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    const xStep1 =
      viewportSize === 'mobile' ? 104 : viewportSize === 'tablet' ? 235 : 318;
    const xStep2 =
      viewportSize === 'mobile' ? 180 : viewportSize === 'tablet' ? 395 : 548;

    if (offset === 0) {
      return {
        x: 0,
        z: 0,
        scale: 1,
        rotateY: prefersReducedMotion ? 0 : tilt.ry,
        rotateX: prefersReducedMotion ? 0 : tilt.rx,
        opacity: 1,
        zIndex: 30,
        visible: true,
      };
    }

    if (abs === 1) {
      return {
        x: sign * xStep1,
        z: -110,
        scale: viewportSize === 'mobile' ? 0.84 : 0.86,
        rotateY: prefersReducedMotion ? 0 : sign * -27,
        rotateX: 0,
        opacity: viewportSize === 'mobile' ? 0.45 : 0.78,
        zIndex: 20,
        visible: true,
      };
    }

    if (abs === 2) {
      const showOuter = viewportSize !== 'mobile';
      return {
        x: sign * xStep2,
        z: -220,
        scale: 0.71,
        rotateY: prefersReducedMotion ? 0 : sign * -41,
        rotateX: 0,
        opacity: showOuter ? 0.42 : 0,
        zIndex: 10,
        visible: showOuter,
      };
    }

    return {
      x: sign * (xStep2 + 120),
      z: -310,
      scale: 0.6,
      rotateY: prefersReducedMotion ? 0 : sign * -48,
      rotateX: 0,
      opacity: 0,
      zIndex: 0,
      visible: false,
    };
  };

  return (
    <section
      id="complete-package"
      data-section="Section 4: One Complete Package 3D Carousel"
      aria-labelledby="complete-package-heading"
      className="relative w-full scroll-mt-[64px] overflow-hidden border-b border-slate-200/75 bg-gradient-to-b from-[#F4F8FF] via-[#FFFFFF] to-[#F4F8FF] py-14 dark:border-white/[0.08] dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] sm:scroll-mt-[72px] sm:py-16 lg:scroll-mt-[76px] lg:py-20"
    >
      {/* Atmospheric architectural grid & 3D studio stage lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-45 dark:opacity-75" />
        <div className="studio-beam-sky absolute -left-20 -top-24 h-[500px] w-88 -rotate-18" />
        <div
          className="absolute left-1/2 top-24 h-[460px] w-[720px] -translate-x-1/2 rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(11, 77, 162, 0.1) 44%, transparent 72%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(11, 77, 162, 0.07) 44%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          {...inViewRevealProps(prefersReducedMotion)}
          className="grid grid-cols-1 items-end gap-6 border-b border-slate-200/80 pb-8 dark:border-white/10 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-8">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
              Complete System Package · 12-Element Kit
            </p>
            <h2
              id="complete-package-heading"
              className="mt-2.5 max-w-[24ch] text-balance font-extrabold leading-[1.06] tracking-[-0.032em] text-slate-950 dark:text-white text-[clamp(1.75rem,3.2vw,2.85rem)]"
            >
              One System. Everything Included.
            </h2>
            <p className="mt-3.5 max-w-[64ch] text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
              Every Bio-Mineral Pot Noah+ ships ready for daily use—complete
              with multi-stage filtration cartridges, non-plastic glass storage,
              and ongoing service support.
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 lg:col-span-4 lg:items-end lg:text-right">
            <span className="tabular-nums font-grotesk text-2xl font-extrabold tracking-tight text-[#0B4DA2] dark:text-sky-400 sm:text-[26px]">
              {PACKAGE_ITEMS.length} Package Elements
            </span>
            <span className="tabular-nums text-[13px] font-medium text-slate-500 dark:text-slate-400">
              {includedCount} Included · {optionalCount} Optional Services
            </span>
          </div>
        </motion.div>

        {/* Precision Filter Deck + Slide Telemetry & Controls */}
        <motion.div
          id="complete-package-interactive"
          {...inViewRevealProps(prefersReducedMotion, 0.04)}
          className={`relative mt-7 flex scroll-mt-[80px] flex-col items-stretch justify-between gap-3.5 overflow-hidden rounded-2xl border bg-white/95 p-2 transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0D131F]/95 sm:scroll-mt-[88px] sm:flex-row sm:items-center sm:p-2.5 lg:scroll-mt-[94px] ${
            isSpotlight
              ? 'border-[#0B4DA2]/55 ring-2 ring-[#0B4DA2]/20 shadow-[0_18px_40px_-20px_rgba(11,77,162,0.34)] dark:border-sky-400/55 dark:ring-sky-400/20 dark:shadow-[0_22px_52px_-20px_rgba(56,189,248,0.28)]'
              : 'border-slate-200/90 shadow-[0_14px_34px_-24px_rgba(11,77,162,0.18)] dark:border-white/12 dark:shadow-[0_20px_48px_-24px_rgba(0,0,0,0.8)]'
          }`}
        >
          <span aria-hidden="true" className="studio-rim-top" />
          <div
            role="tablist"
            aria-label="Filter package components"
            className="inline-flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/70 bg-slate-100/85 p-1 dark:border-white/[0.06] dark:bg-white/[0.03] sm:w-auto"
          >
            {(
              [
                {
                  id: 'all',
                  label: 'All',
                  count: PACKAGE_ITEMS.length,
                  Icon: Layers,
                },
                {
                  id: 'included',
                  label: 'Included',
                  count: includedCount,
                  Icon: CheckCircle2,
                },
                {
                  id: 'optional',
                  label: 'Optional',
                  count: optionalCount,
                  Icon: SlidersHorizontal,
                },
              ] as const
            ).map((tab) => {
              const isSelected = filterMode === tab.id;
              const TabIcon = tab.Icon;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilterMode(tab.id)}
                  {...studioTapProps(prefersReducedMotion)}
                  className={`relative flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer sm:flex-initial sm:px-3.5 ${
                    isSelected
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : 'packageFilterActiveBg'
                      }
                      transition={tabIndicatorTransition(prefersReducedMotion)}
                      className="absolute inset-0 rounded-lg bg-[#0B4DA2] shadow-2xs dark:bg-white"
                    />
                  )}
                  <TabIcon className="relative z-10 h-3.5 w-3.5 shrink-0 opacity-85" />
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 tabular-nums font-grotesk text-[11px] ${
                      isSelected
                        ? 'text-sky-100 dark:text-slate-600'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3.5 px-1 sm:justify-end sm:px-0.5">
            {/* Active Item Readout & Passive Auto-Rotation Progress Bar */}
            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <div
                aria-live="polite"
                className="flex items-center gap-2 text-[11.5px] font-semibold text-slate-500 dark:text-slate-400"
              >
                <motion.span
                  key={activeItem?.id ?? 'none'}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.13, ease: STUDIO_EASE }}
                  className="max-w-[170px] truncate text-slate-800 dark:text-slate-200 sm:max-w-[230px]"
                >
                  {activeItem?.title}
                </motion.span>
                <span
                  aria-hidden="true"
                  className="text-slate-300 dark:text-slate-600"
                >
                  ·
                </span>
                <span className="tabular-nums shrink-0">
                  <span className="text-slate-950 dark:text-white">
                    {String(clampedIndex + 1).padStart(2, '0')}
                  </span>{' '}
                  / {String(totalItems).padStart(2, '0')}
                </span>
              </div>

              {totalItems > 1 && (
                <div aria-hidden="true" className="flex items-center gap-1">
                  {filteredItems.map((item, idx) => {
                    const isCurrent = idx === clampedIndex;
                    const isDone = idx < clampedIndex;
                    return (
                      <div
                        key={item.id}
                        className={`relative h-[3px] overflow-hidden rounded-full bg-slate-200/90 transition-[width,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-white/10 ${
                          isCurrent ? 'w-6 sm:w-7' : 'w-2'
                        }`}
                      >
                        {isDone && (
                          <div className="h-full w-full rounded-full bg-[#0B4DA2]/45 dark:bg-sky-400/50" />
                        )}
                        {isCurrent && (
                          <motion.div
                            key={`${filterMode}-${clampedIndex}-${isPaused ? 'paused' : 'run'}`}
                            initial={{
                              scaleX: prefersReducedMotion || isPaused ? 1 : 0,
                            }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration:
                                prefersReducedMotion || isPaused
                                  ? 0
                                  : AUTO_SLIDE_MS / 1000,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left center' }}
                            className={`h-full w-full rounded-full ${
                              isPaused
                                ? 'bg-[#0B4DA2]/60 dark:bg-sky-400/65'
                                : 'bg-[#0B4DA2] dark:bg-sky-400'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Unified Tactile Arrow Controls */}
            <div className="inline-flex shrink-0 items-center divide-x divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-2xs dark:divide-white/10 dark:border-white/12 dark:bg-white/[0.04]">
              <motion.button
                type="button"
                disabled={totalItems <= 1}
                onClick={() => stepToIndex(clampedIndex - 1)}
                aria-label="Rotate to previous package item"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid h-10 w-10 place-items-center text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B4DA2] active:bg-slate-100 disabled:pointer-events-none disabled:opacity-35 dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                disabled={totalItems <= 1}
                onClick={() => stepToIndex(clampedIndex + 1)}
                aria-label="Rotate to next package item"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid h-10 w-10 place-items-center text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B4DA2] active:bg-slate-100 disabled:pointer-events-none disabled:opacity-35 dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* 3D Perspective Coverflow Carousel Stage */}
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Bio Mineral Pot Noah+ 3D package showcase"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              stepToIndex(clampedIndex - 1);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              stepToIndex(clampedIndex + 1);
            }
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            resetCenterTilt();
          }}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
          onPointerDown={(e) => {
            pointerStartX.current = e.clientX;
            didDragRef.current = false;
            setIsDragging(true);
          }}
          onPointerMove={(e) => {
            if (pointerStartX.current !== null) {
              if (Math.abs(e.clientX - pointerStartX.current) > 8) {
                didDragRef.current = true;
              }
            }
          }}
          className={`relative mt-6 h-[395px] w-full touch-pan-y select-none rounded-[28px] outline-none transition-shadow duration-300 focus-visible:ring-2 focus-visible:ring-[#0B4DA2]/40 dark:focus-visible:ring-sky-400/50 sm:h-[420px] lg:h-[435px] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${
            isSpotlight
              ? 'ring-1 ring-[#0B4DA2]/25 dark:ring-sky-400/30'
              : ''
          }`}
          style={{ perspective: '1400px' }}
        >
          {/* Studio Stage Horizon & Reflection Disc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 bottom-3 h-12 rounded-[100%] blur-2xl"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.22) 0%, rgba(11, 77, 162, 0.14) 45%, transparent 75%)'
                : 'radial-gradient(ellipse at center, rgba(11, 77, 162, 0.16) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 75%)',
            }}
          />

          <div
            className="relative h-full w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {filteredItems.map((item, idx) => {
              const offset = getCircularDiff(idx, clampedIndex, totalItems);
              const pose = get3DTransform(offset);
              const isCenter = offset === 0;
              const isIncluded = item.status === 'Included';
              const imgFailed = Boolean(failedImages[item.id]);

              return (
                <motion.article
                  key={item.id}
                  aria-hidden={!pose.visible}
                  initial={false}
                  animate={{
                    x: pose.x + dragOffset,
                    z: pose.z,
                    scale: pose.scale,
                    rotateY:
                      pose.rotateY +
                      (prefersReducedMotion ? 0 : dragOffset * 0.12),
                    rotateX: pose.rotateX,
                    opacity: pose.opacity,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : isDragging
                        ? CAROUSEL_DRAG_SPRING
                        : CAROUSEL_SETTLE_SPRING
                  }
                  onPointerMove={isCenter ? handleCenterTiltMove : undefined}
                  onPointerLeave={isCenter ? resetCenterTilt : undefined}
                  onClick={() => {
                    if (didDragRef.current) return;
                    if (!isCenter && pose.visible) {
                      stepToIndex(idx);
                    }
                  }}
                  style={{
                    zIndex: pose.zIndex,
                    transformStyle: 'preserve-3d',
                    pointerEvents: pose.visible ? 'auto' : 'none',
                  }}
                  className={`group absolute inset-0 m-auto flex h-[356px] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border p-4 transition-colors duration-300 sm:h-[372px] sm:w-[440px] sm:max-w-none sm:p-5 lg:h-[382px] lg:w-[465px] ${
                    isCenter
                      ? 'border-[#0B4DA2]/40 bg-white shadow-[0_32px_70px_-24px_rgba(11,77,162,0.34),0_12px_28px_-14px_rgba(15,23,42,0.12)] dark:border-sky-400/40 dark:bg-[#0D131F] dark:shadow-[0_34px_80px_-22px_rgba(0,0,0,0.95),0_0_48px_-18px_rgba(56,189,248,0.22)]'
                      : 'cursor-pointer border-slate-200/85 bg-white/95 shadow-[0_22px_48px_-26px_rgba(15,23,42,0.22)] hover:border-[#0B4DA2]/35 dark:border-white/12 dark:bg-[#0B101A]/95 dark:shadow-[0_24px_54px_-24px_rgba(0,0,0,0.88)] dark:hover:border-sky-400/35'
                  }`}
                >
                  <span aria-hidden="true" className="studio-rim-top" />
                  {/* Subtle Interactive Specular Glint on Center 3D Card */}
                  {isCenter && !prefersReducedMotion && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl opacity-80 transition-opacity duration-300"
                      style={{
                        background: isDark
                          ? `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(56, 189, 248, 0.13), transparent 60%)`
                          : `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(11, 77, 162, 0.07), transparent 60%)`,
                      }}
                    />
                  )}

                  {/* Atmospheric Depth Dimmer on Side Wing Cards */}
                  {!isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 rounded-2xl sm:rounded-3xl bg-slate-900/[0.035] transition-opacity duration-200 group-hover:bg-transparent dark:bg-black/30 dark:group-hover:bg-black/10"
                    />
                  )}

                  <div className="relative z-10">
                    {/* Exact 618:182 Full-Fit Banner Frame (Zero Cropping) */}
                    <div
                      className="relative w-full overflow-hidden rounded-[16px] bg-[#EBF2FA] ring-1 ring-slate-200/80 dark:bg-[#11192A] dark:ring-white/12"
                      style={{ aspectRatio: '618 / 182' }}
                    >
                      {imgFailed ? (
                        <div className="flex h-full w-full items-center justify-center gap-2.5 bg-gradient-to-r from-sky-50 to-slate-100 px-4 dark:from-slate-900 dark:to-slate-950">
                          <Droplets className="h-5 w-5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                          <span className="truncate text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {item.title}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:brightness-[0.96] dark:contrast-[1.03]"
                        />
                      )}
                    </div>

                    {/* Quantity & Unboxed Metadata Row (Zero-Pill) */}
                    <div className="mt-5 flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="tabular-nums font-grotesk text-[34px] font-extrabold leading-none tracking-[-0.03em] text-[#0B4DA2] dark:text-sky-400">
                          {item.quantity}
                        </span>
                        <span className="text-[12px] font-semibold text-slate-400 dark:text-slate-500">
                          {item.quantity === 1 ? 'Unit' : 'Units'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                        <span className="tabular-nums text-slate-400 dark:text-slate-500">
                          {item.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-slate-300 dark:text-slate-600"
                        >
                          ·
                        </span>
                        <span
                          className={
                            isIncluded
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-[#0B4DA2] dark:text-sky-300'
                          }
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>

                    {/* Component Title & Concise Copy */}
                    <h3 className="mt-3 text-[18px] font-bold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  {/* Consistent Card Footer */}
                  <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                    {item.actionLabel ? (
                      <motion.button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isCenter) {
                            stepToIndex(idx);
                            return;
                          }
                          handleAction(item.actionType);
                        }}
                        {...studioTapProps(prefersReducedMotion)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B4DA2] transition-colors hover:text-[#083B7E] dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.button>
                    ) : (
                      <span className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        {item.footerLabel}
                      </span>
                    )}

                    <span className="text-[11.5px] font-medium text-slate-400 dark:text-slate-500">
                      {item.category}
                    </span>
                  </div>
                  <span aria-hidden="true" className="studio-rim-bottom" />
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom 3D Stage Step Indicators & Helper Label */}
        <motion.div
          {...inViewRevealProps(prefersReducedMotion, 0.06)}
          className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center"
        >
          {totalItems > 1 ? (
            <div
              className="flex flex-wrap items-center gap-0.5 sm:gap-1"
              role="tablist"
              aria-label="Select package item in 3D carousel"
            >
              {filteredItems.map((item, idx) => {
                const isCurrent = idx === clampedIndex;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Focus ${item.title}`}
                    onClick={() => stepToIndex(idx)}
                    {...studioTapProps(prefersReducedMotion)}
                    className="flex min-h-[36px] min-w-[20px] items-center justify-center px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4DA2] dark:focus-visible:outline-sky-400"
                  >
                    <span className={`dot block ${isCurrent ? 'active' : ''}`} />
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div />
          )}

          <p className="tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
            Two-finger trackpad swipe, drag, arrow keys, or select any side card
          </p>
        </motion.div>
      </div>
    </section>
  );
}
