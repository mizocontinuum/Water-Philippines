import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCw,
  ShoppingBag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { WATERS_PRODUCTS, type ProductSlide } from '../data/products';
import { WaterDropSvg } from './WaterDropSvg';
import { getCircularDiff } from '../utils/carousel';
import { smoothScrollToSection } from '../utils/scroll';
import {
  CAROUSEL_DRAG_SPRING,
  CAROUSEL_SETTLE_SPRING,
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

interface FeaturedEventsSectionProps {
  isDark: boolean;
  onAddToCart?: (product: ProductSlide) => void;
  activeIndex?: number;
  onActiveIndexChange?: (idx: number) => void;
  onScheduleDemo?: () => void;
  onBrowseShop?: () => void;
}

export function FeaturedEventsSection({
  isDark,
  onAddToCart,
  activeIndex,
  onActiveIndexChange,
  onScheduleDemo,
  onBrowseShop,
}: FeaturedEventsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const showcaseSectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseSectionRef,
    offset: ['start end', 'end start'],
  });
  const beamDriftY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-28, 36]
  );

  const [internalActive, setInternalActive] = useState(0);
  const active = activeIndex ?? internalActive;
  const activeRef = useRef(active);
  activeRef.current = active;

  const setActive = useCallback(
    (next: number | ((prev: number) => number)) => {
      const resolved =
        typeof next === 'function' ? next(activeRef.current) : next;
      activeRef.current = resolved;
      setInternalActive(resolved);
      onActiveIndexChange?.(resolved);
    },
    [onActiveIndexChange]
  );

  const AUTO_ORBIT_MS = 4600;
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    null
  );
  const [inspectOpen, setInspectOpen] = useState(false);
  const [inspectTilt, setInspectTilt] = useState({ rx: 4, ry: -8 });
  const [inspectZoom, setInspectZoom] = useState(1);
  const [stageSpread, setStageSpread] = useState(205);
  const [isStageDragging, setIsStageDragging] = useState(false);
  const [stageDragX, setStageDragX] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const stage3DRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const didStageDragRef = useRef<boolean>(false);
  const tiltRafRef = useRef<number | null>(null);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelStepAtRef = useRef<number>(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const inspectDragRef = useRef<{ x: number; y: number } | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  const total = WATERS_PRODUCTS.length;
  const activeSlide = WATERS_PRODUCTS[active];
  const activeHotspot =
    activeSlide.hotspots.find((h) => h.id === selectedHotspotId) ??
    activeSlide.hotspots[0];

  const handleAdd = (product: ProductSlide) => {
    onAddToCart?.(product);
    setAddedId(product.id);
    if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => setAddedId(null), 1400);
  };

  const selectModel = useCallback(
    (idx: number) => {
      setSelectedHotspotId(null);
      setActive(idx);
    },
    [setActive]
  );

  const stepModel = useCallback(
    (delta: number) => {
      setSelectedHotspotId(null);
      setActive((prev) => (prev + delta + total) % total);
    },
    [setActive, total]
  );

  const goPrev = () => stepModel(-1);
  const goNext = () => stepModel(1);

  const resetInspectorView = () => {
    setInspectTilt({ rx: 4, ry: -8 });
    setInspectZoom(1);
  };

  const openInspector = (idx?: number) => {
    if (typeof idx === 'number') selectModel(idx);
    resetInspectorView();
    setInspectOpen(true);
  };

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 480) setStageSpread(110);
      else if (w < 768) setStageSpread(155);
      else if (w < 1024) setStageSpread(185);
      else if (w < 1280) setStageSpread(175);
      else setStageSpread(205);
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        return;
      }
      if (e.key === 'ArrowLeft') stepModel(-1);
      else if (e.key === 'ArrowRight') stepModel(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepModel]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
      if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const effectivePaused = isPaused || inspectOpen || isStageDragging;

  // Smooth passive 3D rotation (pauses automatically on hover/focus/drag/inspect)
  useEffect(() => {
    if (prefersReducedMotion || effectivePaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedHotspotId(null);
      setActive((prev) => (prev + 1) % total);
    }, AUTO_ORBIT_MS);
    return () => window.clearInterval(timer);
  }, [effectivePaused, prefersReducedMotion, total, active, setActive]);

  // Laptop two-finger horizontal trackpad swipe on 3D stage
  useEffect(() => {
    const el = stage3DRef.current;
    if (!el || total <= 1) return;

    const onWheel = (e: WheelEvent) => {
      const horizontalDelta =
        Math.abs(e.deltaX) >= Math.abs(e.deltaY) * 0.7 && Math.abs(e.deltaX) >= 2
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;

      if (Math.abs(horizontalDelta) < 2) return;
      e.preventDefault();

      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 160);

      const now = performance.now();
      if (now - lastWheelStepAtRef.current < 260) return;

      wheelAccumRef.current += horizontalDelta;
      if (Math.abs(wheelAccumRef.current) >= 20) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastWheelStepAtRef.current = now;
        setSelectedHotspotId(null);
        setActive((prev) => (prev + dir + total) % total);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, [total, setActive]);

  // Smooth real-time drag tracking & snap on the 3D stage
  useEffect(() => {
    if (!isStageDragging) return;
    const handleMove = (e: PointerEvent) => {
      if (dragStartX.current === null) return;
      const rawDelta = e.clientX - dragStartX.current;
      if (Math.abs(rawDelta) > 14) didStageDragRef.current = true;
      if (!prefersReducedMotion) {
        setStageDragX(Math.max(-105, Math.min(105, rawDelta * 0.48)));
      }
    };
    const handleUp = (e: PointerEvent) => {
      if (dragStartX.current !== null) {
        const delta = e.clientX - dragStartX.current;
        dragStartX.current = null;
        if (delta > 24) goPrev();
        else if (delta < -24) goNext();
      }
      setStageDragX(0);
      setIsStageDragging(false);
      window.requestAnimationFrame(() => {
        didStageDragRef.current = false;
      });
    };
    const handleCancel = () => {
      dragStartX.current = null;
      setStageDragX(0);
      setIsStageDragging(false);
      window.requestAnimationFrame(() => {
        didStageDragRef.current = false;
      });
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleCancel);
    };
  }, [isStageDragging, active, prefersReducedMotion]);

  return (
    <div className="cf-root antialiased">
      {/* Volumetric 3D Product Showroom */}
      <section
        ref={showcaseSectionRef}
        id="hero-3d-showcase-section"
        aria-label="Waters Bio-Mineral Pot 3D Product Showcase"
        className="relative flex min-h-[600px] w-full scroll-mt-[64px] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#EEF5FF] via-[#F7FAFF] to-[#FFFFFF] py-8 dark:from-[#06080D] dark:via-[#090D16] dark:to-[#06080D] sm:min-h-[650px] sm:scroll-mt-[72px] sm:py-10 lg:min-h-[calc(100svh-76px)] lg:scroll-mt-[76px] lg:py-12"
        onPointerMove={(e) => {
          if (prefersReducedMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
          tiltRafRef.current = window.requestAnimationFrame(() => {
            setTilt({
              rx: -ny * 9,
              ry: nx * 15,
              px: nx * 24,
              py: ny * 16,
            });
          });
        }}
        onPointerLeave={() => {
          if (tiltRafRef.current !== null) {
            cancelAnimationFrame(tiltRafRef.current);
            tiltRafRef.current = null;
          }
          setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
        }}
      >
        {/* Architectural Grid + Dynamic Color-Keyed Studio Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="grid-tex absolute inset-0 opacity-55 dark:opacity-85" />
          <motion.div
            style={{ y: beamDriftY }}
            className="absolute inset-0 will-change-transform"
          >
            <div className="studio-beam-sky absolute -left-20 -top-24 h-[540px] w-88 -rotate-18" />
            <div className="studio-beam-cyan absolute right-10 -top-24 h-[540px] w-88 -rotate-18" />
            <div className="aurora-mid" />
          </motion.div>
          <div
            className="absolute left-1/2 top-1/2 h-[540px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle, ${activeSlide.auraSoft} 0%, ${activeSlide.auraEdge} 44%, transparent 72%)`,
              transform: `translate3d(calc(-50% + ${tilt.px * 0.45}px), calc(-50% + ${tilt.py * 0.45}px), 0)`,
              opacity: isDark ? 0.9 : 0.65,
            }}
          />
        </div>

        {/* Main 3D Stage Container */}
        <div
          id="hero-3d-showcase"
          data-section="Hero 3D Product Showcase"
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Top Studio Header Bar */}
          <motion.div
            {...inViewRevealProps(prefersReducedMotion)}
            className="relative z-30 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-white/10"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-semibold text-[#0B4DA2] dark:text-sky-400">
              <span className="tabular-nums">
                {String(active + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
              <span
                aria-hidden="true"
                className="text-slate-300 dark:text-slate-600"
              >
                ·
              </span>
              <span>Waters Philippines</span>
              <span
                aria-hidden="true"
                className="hidden text-slate-300 dark:text-slate-600 sm:inline"
              >
                ·
              </span>
              <span className="hidden text-emerald-700 dark:text-emerald-400 sm:inline">
                {activeSlide.deliveryNote}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Passive Auto-Rotation Readout, Segmented Progress Bar & Controls */}
              <div className="hidden items-center gap-3.5 lg:flex">
                <div className="flex flex-col items-end gap-1.5">
                  <div
                    aria-live="polite"
                    className="flex items-center gap-2 text-[11.5px] font-semibold text-slate-500 dark:text-slate-400"
                  >
                    <span className="max-w-[190px] truncate text-slate-800 dark:text-slate-200">
                      {activeSlide.shortRail}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-slate-300 dark:text-slate-600"
                    >
                      ·
                    </span>
                    <span className="tabular-nums shrink-0">
                      <span className="text-slate-950 dark:text-white">
                        {String(active + 1).padStart(2, '0')}
                      </span>{' '}
                      / {String(total).padStart(2, '0')}
                    </span>
                  </div>

                  {total > 1 && (
                    <div aria-hidden="true" className="flex items-center gap-1">
                      {WATERS_PRODUCTS.map((slide, idx) => {
                        const isCurrent = idx === active;
                        const isDone = idx < active;
                        return (
                          <div
                            key={slide.id}
                            className={`relative h-[3px] overflow-hidden rounded-full bg-slate-200/90 transition-[width,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-white/10 ${
                              isCurrent ? 'w-7' : 'w-2.5'
                            }`}
                          >
                            {isDone && (
                              <div className="h-full w-full rounded-full bg-[#0B4DA2]/45 dark:bg-sky-400/50" />
                            )}
                            {isCurrent && (
                              <motion.div
                                key={`${active}-${effectivePaused ? 'paused' : 'run'}`}
                                initial={{
                                  scaleX:
                                    prefersReducedMotion || effectivePaused
                                      ? 1
                                      : 0,
                                }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration:
                                    prefersReducedMotion || effectivePaused
                                      ? 0
                                      : AUTO_ORBIT_MS / 1000,
                                  ease: 'linear',
                                }}
                                style={{ transformOrigin: 'left center' }}
                                className={`h-full w-full rounded-full ${
                                  effectivePaused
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

                <div className="inline-flex shrink-0 items-center divide-x divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-2xs dark:divide-white/10 dark:border-white/12 dark:bg-white/[0.04]">
                  <motion.button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous model"
                    {...studioIconTapProps(prefersReducedMotion)}
                    className="grid h-9 w-10 place-items-center text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B4DA2] active:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={goNext}
                    aria-label="Next model"
                    {...studioIconTapProps(prefersReducedMotion)}
                    className="grid h-9 w-10 place-items-center text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B4DA2] active:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={() => openInspector()}
                {...studioButtonMotionProps(prefersReducedMotion)}
                className="studio-btn-glint hidden lg:inline-flex h-9 whitespace-nowrap shrink-0 items-center gap-1.5 rounded-xl bg-[#0B4DA2] px-3.5 text-xs font-semibold text-white shadow-2xs transition-colors duration-150 hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>3D Zoom</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Center Main 3D Split Stage */}
          <div className="relative z-20 grid w-full flex-1 grid-cols-1 items-center gap-6 py-4 sm:gap-8 lg:grid-cols-12 lg:gap-10 lg:py-6">
            {/* Left-Rail Focused Product Info */}
            <div className="relative z-30 order-2 flex flex-col justify-center lg:order-1 lg:col-span-5 lg:pr-4">
              <motion.div
                key={activeSlide.id}
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="max-w-xl lg:max-w-[460px]"
              >
                  <p className="text-[13px] font-semibold tracking-tight text-[#0B4DA2] dark:text-sky-400">
                    {activeSlide.sub}{' '}
                    <span className="mx-1.5 font-normal text-slate-400 dark:text-slate-600">
                      ·
                    </span>{' '}
                    <span className="font-medium text-slate-600 dark:text-slate-400">
                      {activeSlide.spec}
                    </span>
                  </p>

                  <h2 className="mt-2.5 text-balance text-2xl font-extrabold uppercase leading-[1.04] tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl xl:text-[44px]">
                    {activeSlide.title}
                  </h2>

                  <p className="mt-3.5 max-w-[48ch] text-[14.5px] leading-[1.68] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
                    {activeSlide.description}
                  </p>

                  {/* Pricing & Direct Action Module */}
                  <div className="mt-6 border-t border-slate-200/85 pt-5 dark:border-white/10">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <p className="tabular-nums text-[28px] font-bold leading-none tracking-[-0.025em] text-slate-950 dark:text-white sm:text-[38px]">
                          {activeSlide.priceLabel}
                        </p>
                        <p className="tabular-nums mt-2 text-[13px] font-medium text-slate-600 dark:text-slate-400">
                          Installment from{' '}
                          <span className="font-semibold text-[#0B4DA2] dark:text-sky-400">
                            {activeSlide.monthly}
                          </span>{' '}
                          · {activeSlide.downpayment}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <motion.button
                        type="button"
                        onClick={() => handleAdd(activeSlide)}
                        {...studioButtonMotionProps(prefersReducedMotion)}
                        className="studio-btn-glint inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(11,77,162,0.45)] transition-colors duration-150 hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer sm:w-auto"
                      >
                        {addedId === activeSlide.id ? (
                          <motion.span
                            key="added"
                            initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.12, ease: STUDIO_EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <Check className="h-4 w-4 text-emerald-300 dark:text-emerald-600" />
                            <span>Added to Cart</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="add"
                            initial={prefersReducedMotion ? false : { scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.12, ease: STUDIO_EASE }}
                            className="inline-flex items-center gap-2.5"
                          >
                            <ShoppingBag className="h-4 w-4" />
                            <span>Add to Cart</span>
                          </motion.span>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
            </div>

            {/* Center-Right Open 3D Spatial Product Stage */}
            <div className="order-1 overflow-hidden rounded-3xl lg:order-2 lg:col-span-7">
              <div
                ref={stage3DRef}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    goPrev();
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    goNext();
                  }
                }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => {
                  setIsPaused(false);
                  setHoveredIdx(null);
                }}
                onFocus={() => setIsPaused(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setIsPaused(false);
                    setHoveredIdx(null);
                  }
                }}
                className={`relative flex h-[360px] w-full touch-pan-y select-none items-center justify-center rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#0B4DA2]/40 dark:focus-visible:ring-sky-400/50 sm:h-[450px] lg:h-[520px] ${
                  isStageDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                role="region"
                aria-roledescription="3D product carousel"
                aria-label="Interactive 3D Waters Bio-Mineral Pot Showcase"
                style={{ perspective: '1400px' }}
                onPointerDown={(e) => {
                  if (e.pointerType === 'mouse' && e.button !== 0) return;
                  dragStartX.current = e.clientX;
                  didStageDragRef.current = false;
                  setIsStageDragging(true);
                }}
                onPointerMove={(e) => {
                  if (
                    dragStartX.current !== null &&
                    Math.abs(e.clientX - dragStartX.current) > 8
                  ) {
                    didStageDragRef.current = true;
                  }
                }}
              >
              {/* Luminous Architectural Skyline Type Behind 3D Unit */}
              <div
                className="pointer-events-none absolute inset-x-4 top-4 z-10 flex justify-center select-none sm:top-6"
                style={{
                  transform: `translate3d(${-tilt.px * 0.45}px, ${-tilt.py * 0.25}px, -120px)`,
                }}
              >
                <motion.span
                  key={activeSlide.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.16,
                    ease: STUDIO_EASE,
                  }}
                  className="block max-w-full whitespace-nowrap text-center text-[clamp(1.75rem,8vw,3.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.025em] sm:text-[54px] lg:text-[clamp(2.75rem,4.4vw,4.5rem)]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    backgroundImage: isDark
                      ? 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, #38BDF8 62%, rgba(6,8,13,0.06) 100%)'
                      : 'linear-gradient(180deg, rgba(11,77,162,0.82) 0%, #0284C7 56%, rgba(234,243,255,0.08) 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    opacity: isDark ? 0.88 : 0.78,
                  }}
                >
                  {activeSlide.backdropWord}
                </motion.span>
              </div>

              {/* Depth-of-Field Floating 3D Water Droplets */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -8, 0], x: -tilt.px * 0.4 }
                }
                transition={{
                  y: { repeat: Infinity, duration: 5.1, ease: 'easeInOut' },
                  x: { type: 'spring', stiffness: 140, damping: 20 },
                }}
                className="pointer-events-none absolute left-[10%] top-[18%] z-10 h-8 w-6 opacity-70 blur-[0.5px] sm:left-[15%]"
                style={{ transform: 'translateZ(-40px) rotate(-14deg)' }}
              >
                <WaterDropSvg
                  idPrefix="show-bg-1"
                  accentHex={activeSlide.accentHex}
                  secondaryHex={activeSlide.secondaryHex}
                  showCaustic
                />
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -10, 0], x: tilt.px * 0.9 }
                }
                transition={{
                  y: { repeat: Infinity, duration: 4.3, ease: 'easeInOut' },
                  x: { type: 'spring', stiffness: 150, damping: 18 },
                }}
                className="pointer-events-none absolute bottom-[22%] right-[12%] z-20 h-7 w-6 opacity-85 sm:right-[16%]"
                style={{
                  transform: 'translateZ(30px) rotate(12deg)',
                  filter: isDark
                    ? 'drop-shadow(0 12px 18px rgba(56, 189, 248, 0.3))'
                    : 'drop-shadow(0 12px 16px rgba(11, 77, 162, 0.2))',
                }}
              >
                <WaterDropSvg
                  idPrefix="show-fg-1"
                  accentHex={activeSlide.accentHex}
                  secondaryHex={activeSlide.secondaryHex}
                  showCaustic
                />
              </motion.div>

              {/* 8-Model Depth-Stepped 3D Coverflow Amphitheater */}
              <div
                className="relative flex h-full w-full items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {WATERS_PRODUCTS.map((slide, idx) => {
                  const diff = getCircularDiff(idx, active, total);
                  const abs = Math.abs(diff);
                  const isActive = diff === 0;
                  const isNeighbor = abs === 1;
                  const isHovered = hoveredIdx === idx;

                  const xOffset =
                    diff === 0
                      ? 0
                      : isNeighbor
                        ? diff * stageSpread
                        : Math.sign(diff) * stageSpread * 1.45;

                  const targetScale = isActive
                    ? isHovered && !prefersReducedMotion
                      ? 1.04
                      : 1.02
                    : isNeighbor
                      ? isHovered && !prefersReducedMotion
                        ? 0.72
                        : 0.66
                      : 0.48;
                  const targetOpacity = isActive
                    ? 1
                    : isNeighbor
                      ? isHovered
                        ? 0.96
                        : 0.72
                      : 0;
                  const targetZ = isActive ? 36 : isNeighbor ? -90 : -180;
                  const targetY = isActive
                    ? -4
                    : isNeighbor
                      ? isHovered && !prefersReducedMotion
                        ? 4
                        : 12
                      : 22;

                  return (
                    <motion.div
                      key={slide.id}
                      aria-hidden={!isActive && !isNeighbor}
                      initial={false}
                      animate={{
                        x: xOffset + stageDragX,
                        y: targetY,
                        z: targetZ,
                        scale: targetScale,
                        rotateY: prefersReducedMotion
                          ? 0
                          : (isActive
                              ? tilt.ry * 1.15
                              : diff * (isHovered ? -16 : -22)) +
                            stageDragX * 0.11,
                        rotateX: prefersReducedMotion
                          ? 0
                          : isActive
                            ? tilt.rx * 1.05
                            : 0,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : isStageDragging
                            ? CAROUSEL_DRAG_SPRING
                            : CAROUSEL_SETTLE_SPRING
                      }
                      onMouseEnter={() => {
                        if (isActive || isNeighbor) setHoveredIdx(idx);
                      }}
                      onMouseLeave={() => {
                        setHoveredIdx((prev) => (prev === idx ? null : prev));
                      }}
                      onClick={() => {
                        if (didStageDragRef.current) return;
                        if (!isActive) selectModel(idx);
                      }}
                      style={{
                        zIndex: isActive ? 30 : isNeighbor ? 18 : 8,
                        transformStyle: 'preserve-3d',
                        pointerEvents: isActive || isNeighbor ? 'auto' : 'none',
                      }}
                      className={`group/unit absolute flex flex-col items-center justify-end ${
                        isActive
                          ? 'cursor-grab active:cursor-grabbing'
                          : 'cursor-pointer'
                      }`}
                    >
                      {/* Levitating Volumetric Cutout Frame (Floor-Anchored Baseline for All Shapes) */}
                      <motion.div
                        animate={{
                          y: isActive && !prefersReducedMotion ? [0, -8, 0] : 0,
                          opacity: targetOpacity,
                        }}
                        transition={{
                          y:
                            isActive && !prefersReducedMotion
                              ? {
                                  repeat: Infinity,
                                  duration: 4.8,
                                  ease: 'easeInOut',
                                }
                              : { duration: 0.25 },
                          opacity: { duration: 0.28, ease: 'easeOut' },
                        }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="relative mt-14 flex h-[210px] items-end justify-center pb-1 sm:mt-16 sm:h-[265px] lg:mt-20 lg:h-[310px]"
                      >
                        <div
                          className="relative flex h-full w-auto max-w-[220px] items-end justify-center sm:max-w-[280px] lg:max-w-[320px]"
                          style={{
                            transformStyle: 'preserve-3d',
                            transform: isActive
                              ? 'translateZ(20px)'
                              : 'translateZ(0px)',
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-2 top-4 -z-10 rounded-full blur-2xl transition-opacity duration-300"
                            style={{
                              opacity: isActive ? 0.8 : 0,
                              transform: `translate3d(${tilt.px * 0.3}px, ${tilt.py * 0.2}px, -24px)`,
                              background: isDark
                                ? `radial-gradient(ellipse at 50% 52%, ${slide.auraSoft} 0%, ${slide.auraEdge} 52%, transparent 76%)`
                                : `radial-gradient(ellipse at 50% 52%, rgba(255,255,255,0.92) 0%, ${slide.auraSoft} 54%, transparent 76%)`,
                            }}
                          />
                          <img
                            src={slide.image}
                            alt={slide.title}
                            draggable={false}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full w-auto select-none object-contain"
                            style={{
                              transformOrigin: 'bottom center',
                              transform: `${isActive ? 'translateZ(12px)' : 'translateZ(0px)'}${
                                slide.stageScale ? ` scale(${slide.stageScale})` : ''
                              }`,
                              filter: isActive
                                ? isDark
                                  ? `drop-shadow(${Math.round(-tilt.px * 0.32)}px ${Math.round(24 - tilt.py * 0.2)}px 28px rgba(0, 0, 0, 0.76)) drop-shadow(0 8px 22px ${slide.auraSoft}) brightness(1.01) contrast(1.04) saturate(1.05)`
                                  : `drop-shadow(${Math.round(-tilt.px * 0.32)}px ${Math.round(22 - tilt.py * 0.2)}px 24px rgba(15, 35, 85, 0.24)) drop-shadow(0 10px 18px ${slide.auraSoft}) contrast(1.04) saturate(1.05)`
                                : isDark
                                  ? 'drop-shadow(0 14px 20px rgba(0, 0, 0, 0.56)) brightness(0.94) contrast(0.98)'
                                  : 'drop-shadow(0 12px 18px rgba(15, 35, 85, 0.14)) contrast(0.98)',
                            }}
                          />
                        </div>
                      </motion.div>

                      {/* Calibrated Volumetric 3D Studio Pedestal Disc & Contact Floor Shadow */}
                      <motion.div
                        aria-hidden="true"
                        animate={{ opacity: targetOpacity }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                        className="pointer-events-none relative mt-1 flex flex-col items-center justify-center"
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        <div
                          className="absolute -top-2 h-8 w-52 rounded-[100%] border transition-opacity duration-300 sm:w-68"
                          style={{
                            opacity: isActive ? 1 : 0.35,
                            transform: isActive
                              ? `translate3d(${-tilt.px * 0.2}px, 0px, -16px)`
                              : 'translate3d(0px, 0px, -16px)',
                            borderColor: isDark
                              ? `${slide.accentHex}55`
                              : 'rgba(255, 255, 255, 0.92)',
                            background: isDark
                              ? `radial-gradient(ellipse at 50% 45%, ${slide.auraSoft} 0%, ${slide.auraEdge} 58%, transparent 88%)`
                              : `radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.78) 0%, ${slide.auraSoft} 60%, transparent 88%)`,
                            boxShadow: isActive
                              ? isDark
                                ? `0 12px 30px -10px ${slide.auraSoft}`
                                : `0 10px 24px -10px ${slide.auraSoft}`
                              : 'none',
                          }}
                        />
                        {isActive && !prefersReducedMotion && (
                          <motion.div
                            animate={{
                              scale: [0.96, 1.07, 0.96],
                              opacity: [0.4, 0.14, 0.4],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 4.8,
                              ease: 'easeInOut',
                            }}
                            className="absolute -top-1.5 h-7 w-56 rounded-[100%] border sm:w-72"
                            style={{
                              borderColor: isDark
                                ? `${slide.secondaryHex}44`
                                : `${slide.accentHex}33`,
                            }}
                          />
                        )}
                        <motion.div
                          animate={
                            isActive && !prefersReducedMotion
                              ? {
                                  scaleX: [1, 0.9, 1],
                                  opacity: [0.88, 0.58, 0.88],
                                }
                              : { scaleX: 1, opacity: 0.65 }
                          }
                          transition={
                            isActive && !prefersReducedMotion
                              ? {
                                  repeat: Infinity,
                                  duration: 4.8,
                                  ease: 'easeInOut',
                                }
                              : { duration: 0.25 }
                          }
                          className="h-4 w-44 rounded-[100%] blur-md sm:w-56"
                          style={{
                            transform: isActive
                              ? `translateX(${-tilt.px * 0.24}px)`
                              : undefined,
                            background: isActive
                              ? isDark
                                ? `radial-gradient(ellipse at center, rgba(0,0,0,0.84) 0%, ${slide.auraSoft} 50%, transparent 76%)`
                                : `radial-gradient(ellipse at center, rgba(15,35,85,0.26) 0%, ${slide.auraSoft} 52%, transparent 76%)`
                              : isDark
                                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, transparent 70%)'
                                : 'radial-gradient(ellipse at center, rgba(15,35,85,0.14) 0%, transparent 70%)',
                          }}
                        />
                        <span
                          className={`mt-2 text-[11px] font-semibold tracking-wide transition-opacity duration-200 ${
                            isNeighbor
                              ? 'text-slate-600 group-hover/unit:text-[#0B4DA2] dark:text-slate-300 dark:group-hover/unit:text-sky-300 opacity-100'
                              : 'opacity-0 pointer-events-none select-none'
                          }`}
                        >
                          {slide.shortRail}
                        </span>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            </div>
          </div>

          {/* Bottom Model Dock & Quick Action Rail */}
          <motion.div
            {...inViewRevealProps(prefersReducedMotion, 0.06)}
            className="relative z-30 flex flex-col items-center justify-between gap-3.5 border-t border-slate-200/85 pt-4 dark:border-white/10 xl:flex-row xl:gap-4"
          >
            {/* Prev / Animated Model Rail / Next */}
            <div className="flex max-w-full items-center justify-center gap-2 sm:gap-2.5">
              <motion.button
                id="prev"
                type="button"
                onClick={goPrev}
                aria-label="Previous product"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors duration-150 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </motion.button>

              <div className="flex flex-wrap items-center justify-center gap-0.5 px-1 md:hidden" id="dots">
                {WATERS_PRODUCTS.map((slide, idx) => (
                  <motion.button
                    key={slide.id}
                    type="button"
                    onClick={() => selectModel(idx)}
                    aria-label={`View ${slide.title}`}
                    title={slide.title}
                    {...studioTapProps(prefersReducedMotion)}
                    className="flex min-h-[36px] min-w-[20px] items-center justify-center px-0.5 cursor-pointer"
                  >
                    <span className={`dot block ${idx === active ? 'active' : ''}`} />
                  </motion.button>
                ))}
              </div>

              {/* Tablet & Desktop Direct Model Switcher Dock */}
              <div
                className="no-scrollbar hidden max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white/95 p-1 shadow-2xs dark:border-white/12 dark:bg-white/[0.04] md:flex"
                role="tablist"
                aria-label="Waters model switcher"
              >
                {WATERS_PRODUCTS.map((slide, idx) => {
                  const isCurrent = idx === active;
                  return (
                    <motion.button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => selectModel(idx)}
                      {...studioTapProps(prefersReducedMotion)}
                      className={`relative whitespace-nowrap shrink-0 rounded-lg px-2 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer xl:px-2.5 ${
                        isCurrent
                          ? 'text-white dark:text-slate-950'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion
                              ? undefined
                              : 'noahModelDockActive'
                          }
                          transition={tabIndicatorTransition(
                            prefersReducedMotion
                          )}
                          className="absolute inset-0 rounded-lg bg-[#0B4DA2] shadow-2xs dark:bg-white"
                        />
                      )}
                      <span className="relative z-10">{slide.shortRail}</span>
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                id="next"
                type="button"
                onClick={goNext}
                aria-label="Next product"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors duration-150 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </motion.button>
            </div>

            {/* Quick Actions & Mobile 3D Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <motion.button
                type="button"
                onClick={() => openInspector()}
                aria-label={`Inspect ${activeSlide.title} in 3D`}
                {...studioTapProps(prefersReducedMotion)}
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-white cursor-pointer sm:px-4 lg:hidden"
              >
                <Maximize2 className="h-3.5 w-3.5 text-[#0B4DA2] dark:text-sky-400" />
                <span>3D Zoom</span>
              </motion.button>

              <motion.a
                href="#complete-package"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToSection('complete-package');
                }}
                {...studioTapProps(prefersReducedMotion)}
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-white sm:px-4"
              >
                <span>Complete Package</span>
              </motion.a>

              <motion.a
                href="#inquiries"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToSection('inquiries');
                }}
                {...studioButtonMotionProps(prefersReducedMotion)}
                className="studio-btn-glint inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-4 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 sm:px-5"
              >
                <span>Home Privilege</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Home Experience & Detox Party Studio Section */}
      <section
        id="inquiries"
        aria-labelledby="inquiries-heading"
        className="relative w-full scroll-mt-[64px] sm:scroll-mt-[72px] lg:scroll-mt-[76px] overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-[#FFFFFF] via-[#F2F7FF] to-[#EAF3FF] py-16 dark:border-white/[0.08] dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] sm:py-20 lg:py-24"
      >
        <span aria-hidden="true" className="studio-rim-top" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="grid-tex absolute inset-0 opacity-45 dark:opacity-75" />
          <div className="studio-beam-sky absolute left-1/4 -top-20 h-[380px] w-88 -rotate-18" />
          <div
            className="absolute left-1/2 top-1/2 h-[420px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, transparent 70%)',
            }}
          />
        </div>

        <motion.div
          {...inViewRevealProps(prefersReducedMotion)}
          className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8"
        >
          <p className="text-xs font-semibold tracking-[0.06em] text-[#0B4DA2] dark:text-sky-400">
            Complimentary Privilege · Free With Your Package
          </p>
          <h2
            id="inquiries-heading"
            className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.038em] text-slate-950 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
          >
            Taste the difference at home first.
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-[16px]">
            Experience Waters at home or a Home Detox Party. It is a free
            privilege with your package.
          </p>

          {(onScheduleDemo || onBrowseShop) && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {onScheduleDemo && (
                <motion.button
                  type="button"
                  onClick={onScheduleDemo}
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  className="studio-btn-glint inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_30px_-10px_rgba(11,77,162,0.5)] transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer"
                >
                  <span>Request Home Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.button>
              )}
              {onBrowseShop && (
                <motion.button
                  type="button"
                  onClick={onBrowseShop}
                  {...studioTapProps(prefersReducedMotion)}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#0B4DA2] dark:text-sky-400" />
                  <span>Explore All Packages</span>
                </motion.button>
              )}
            </div>
          )}
        </motion.div>
      </section>

      {/* Interactive 3D Studio Zoom & Hotspot Inspector Modal */}
      <AnimatePresence>
        {inspectOpen && (
          <motion.div
            key="showcase-3d-inspector-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`3D Studio Inspector for ${activeSlide.title}`}
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setInspectOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-md dark:bg-black/80 sm:p-4"
          >
            <motion.div
              data-lenis-prevent
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto rounded-2xl border border-slate-200/90 bg-white/98 shadow-2xl backdrop-blur-md dark:border-white/14 dark:bg-[#0B101A]/98 sm:rounded-3xl md:flex-row md:overflow-hidden"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            {/* Left Interactive 3D Canvas */}
            <div
              className="relative flex min-h-[340px] flex-1 cursor-grab items-center justify-center overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-[#FFFFFF] px-6 pb-16 pt-14 active:cursor-grabbing dark:from-[#11192A] dark:via-[#0B101B] dark:to-[#070A10] sm:min-h-[400px] sm:px-8 sm:pb-18 sm:pt-16 md:min-h-[440px]"
              onPointerDown={(e) => {
                inspectDragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerMove={(e) => {
                if (!inspectDragRef.current) return;
                const dx = e.clientX - inspectDragRef.current.x;
                const dy = e.clientY - inspectDragRef.current.y;
                inspectDragRef.current = { x: e.clientX, y: e.clientY };
                setInspectTilt((prev) => ({
                  rx: Math.max(-22, Math.min(22, prev.rx - dy * 0.3)),
                  ry: Math.max(-32, Math.min(32, prev.ry + dx * 0.35)),
                }));
              }}
              onPointerUp={() => {
                inspectDragRef.current = null;
              }}
              onPointerLeave={() => {
                inspectDragRef.current = null;
              }}
            >
              <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#0B4DA2] shadow-2xs backdrop-blur dark:border-white/15 dark:bg-[#06080D]/80 dark:text-sky-300 sm:left-4 sm:top-4 sm:px-3 sm:text-[11px]">
                <RotateCw className="h-3 w-3" />
                <span>Drag to tilt 3D · Zoom {inspectZoom.toFixed(1)}x</span>
              </div>

              <div
                className="relative z-10 flex h-56 w-64 items-center justify-center transition-transform duration-150 ease-out sm:h-72 sm:w-80 md:h-80 md:w-96"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `perspective(1000px) rotateX(${inspectTilt.rx}deg) rotateY(${inspectTilt.ry}deg) scale(${inspectZoom})`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 left-1/2 h-8 w-48 -translate-x-1/2 rounded-[100%] blur-md sm:w-60"
                  style={{
                    transform: 'translateZ(-24px)',
                    background: isDark
                      ? `radial-gradient(ellipse at center, rgba(0,0,0,0.82) 0%, ${activeSlide.auraSoft} 55%, transparent 78%)`
                      : `radial-gradient(ellipse at center, rgba(15,35,85,0.24) 0%, ${activeSlide.auraSoft} 55%, transparent 78%)`,
                  }}
                />
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  draggable={false}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full w-auto object-contain"
                  style={{
                    transform: 'translateZ(18px)',
                    filter: isDark
                      ? `drop-shadow(${Math.round(-inspectTilt.ry * 0.6)}px ${Math.round(24 + inspectTilt.rx * 0.4)}px 30px rgba(0, 0, 0, 0.72)) drop-shadow(0 6px 22px ${activeSlide.auraSoft}) contrast(1.04) saturate(1.05)`
                      : `drop-shadow(${Math.round(-inspectTilt.ry * 0.6)}px ${Math.round(24 + inspectTilt.rx * 0.4)}px 26px rgba(15, 35, 85, 0.24)) drop-shadow(0 8px 18px ${activeSlide.auraSoft}) contrast(1.04) saturate(1.06)`,
                  }}
                />

                {activeSlide.hotspots.map((hs) => {
                  const isSelected = activeHotspot.id === hs.id;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(hs.id)}
                      aria-label={hs.label}
                      style={{ top: hs.top, left: hs.left }}
                      className="absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center p-1 cursor-pointer"
                    >
                      <span
                        className={`block h-4 w-4 rounded-full border-2 border-white shadow-md transition-transform ${
                          isSelected
                            ? 'scale-125 bg-sky-400'
                            : 'bg-[#0B4DA2] hover:scale-110 dark:bg-sky-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-slate-200 bg-white/90 p-1 shadow-sm backdrop-blur dark:border-white/15 dark:bg-[#06080D]/85 sm:bottom-4">
                <motion.button
                  type="button"
                  onClick={() =>
                    setInspectZoom((z) =>
                      Math.max(1, Number((z - 0.25).toFixed(2)))
                    )
                  }
                  aria-label="Zoom out"
                  {...studioIconTapProps(prefersReducedMotion)}
                  className="grid min-h-[40px] min-w-[40px] place-items-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={resetInspectorView}
                  {...studioTapProps(prefersReducedMotion)}
                  className="min-h-[40px] rounded-xl px-3.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:text-white dark:hover:bg-white/10 cursor-pointer"
                >
                  Reset
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() =>
                    setInspectZoom((z) =>
                      Math.min(2, Number((z + 0.25).toFixed(2)))
                    )
                  }
                  aria-label="Zoom in"
                  {...studioIconTapProps(prefersReducedMotion)}
                  className="grid min-h-[40px] min-w-[40px] place-items-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Right Product Details + Hotspots */}
            <div
              data-lenis-prevent
              className="flex w-full flex-col justify-between border-t border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0B101A] sm:p-6 md:w-80 md:overflow-y-auto md:border-l md:border-t-0"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.06em] text-[#0B4DA2] dark:text-sky-400">
                      {activeSlide.sub}
                    </p>
                    <h3 className="font-grotesk mt-0.5 text-2xl font-bold text-slate-950 dark:text-white">
                      {activeSlide.title}
                    </h3>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => setInspectOpen(false)}
                    aria-label="Close 3D inspector"
                    {...studioIconTapProps(prefersReducedMotion)}
                    className="grid min-h-[40px] min-w-[40px] shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="tabular-nums font-grotesk text-2xl font-bold text-slate-950 dark:text-white">
                    {activeSlide.priceLabel}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                    or {activeSlide.monthly}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-400 dark:text-slate-500">
                    Component Breakdown
                  </p>
                  {activeSlide.hotspots.map((hs) => {
                    const isSelected = activeHotspot.id === hs.id;
                    return (
                      <motion.button
                        key={hs.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(hs.id)}
                        {...studioTapProps(prefersReducedMotion)}
                        className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0B4DA2]/45 bg-sky-50/80 dark:border-sky-400/50 dark:bg-sky-400/10'
                            : 'border-slate-200/80 bg-slate-50/60 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20'
                        }`}
                      >
                        <p className="text-xs font-bold text-slate-950 dark:text-white">
                          {hs.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {hs.detail}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <motion.button
                  type="button"
                  onClick={() => {
                    onAddToCart?.(activeSlide);
                    setInspectOpen(false);
                  }}
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  className="studio-btn-glint inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B4DA2] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart · {activeSlide.priceLabel}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
