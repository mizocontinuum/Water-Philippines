import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Send,
  X,
} from 'lucide-react';
import { PH_PROVINCE_CITIES, PH_PROVINCES } from '../data/phLocations';
import {
  WATERS_PRODUCTS,
  isValidEmail,
} from '../data/products';
import { DatePickerField } from './DatePickerField';
import {
  SearchableSelect,
  type SearchableSelectOption,
} from './SearchableSelect';
import { getCircularDiff } from '../utils/carousel';
import { submitOdooLead } from '../utils/leads';
import { smoothScrollToTop } from '../utils/scroll';
import {
  CAROUSEL_DRAG_SPRING,
  CAROUSEL_SETTLE_SPRING,
  STUDIO_EASE,
  fadeSwapMotionProps,
  pageEnterMotionProps,
  studioButtonMotionProps,
  studioIconTapProps,
  studioTapProps,
} from '../utils/motion';

interface MemberRegistrationPageProps {
  onBackHome: () => void;
}

type GenderOption = 'Male' | 'Female';
type HomeStatusOption = 'Own House' | 'Living with relatives' | 'Renting';

const SPONSOR_OPTIONS = [
  'Waters Direct Corporate Sponsor',
  'Metro Manila Team Leader',
  'Luzon Regional Director',
  'Visayas Regional Sponsor',
  'Mindanao Regional Sponsor',
  'Makati Head Office Referral',
  'Walk-in / Independent Applicant',
];

const CIVIL_STATUS_OPTIONS = ['Single', 'Married', 'Widowed', 'Separated'];

const WATER_TYPE_OPTIONS = [
  'Tap / Municipal Water',
  'Purified / Refilling Station',
  'Bottled Water',
  'Alkaline / Mineral Water',
  'Deep Well',
  'Other',
];

interface FileInputRowProps {
  id: string;
  label: string;
  file: File | null;
  accept: string;
  onChange: (file: File | null) => void;
}

function FileInputRow({
  id,
  label,
  file,
  accept,
  onChange,
}: FileInputRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[13.5px] font-medium text-slate-800 dark:text-slate-200"
      >
        {label}
      </label>
      <div className="mt-1.5 flex items-stretch overflow-hidden rounded-xl border border-slate-200/95 bg-slate-50/60 transition-colors focus-within:border-[#0B4DA2] focus-within:bg-white dark:border-white/12 dark:bg-[#0D131F] dark:focus-within:border-sky-400 dark:focus-within:bg-[#101829]">
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
          className="sr-only"
        />
        <motion.button
          type="button"
          {...studioTapProps(prefersReducedMotion)}
          onClick={() => inputRef.current?.click()}
          className="min-h-[42px] shrink-0 border-r border-slate-200/95 bg-slate-100 px-3.5 py-2 text-[13px] font-medium text-slate-800 transition-colors hover:bg-slate-200/75 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.1] cursor-pointer"
        >
          Choose File
        </motion.button>
        <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3 py-2">
          <span className="truncate text-[13px] text-slate-600 dark:text-slate-300">
            {file ? file.name : 'No file chosen'}
          </span>
          <AnimatePresence initial={false}>
            {file && (
              <motion.button
                key="remove-file"
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                {...studioIconTapProps(prefersReducedMotion)}
                onClick={() => {
                  if (inputRef.current) inputRef.current.value = '';
                  onChange(null);
                }}
                aria-label={`Remove ${label}`}
                className="grid min-h-[28px] min-w-[28px] shrink-0 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const Showcase3DCarousel = memo(function Showcase3DCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageViewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const didStageDragRef = useRef<boolean>(false);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelStepAtRef = useRef<number>(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  const [active, setActive] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isStageDragging, setIsStageDragging] = useState(false);
  const [stageDragX, setStageDragX] = useState(0);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );
  const [stageWidth, setStageWidth] = useState(540);

  const AUTO_ORBIT_MS = 4200;
  const total = WATERS_PRODUCTS.length;
  const activeSlide = WATERS_PRODUCTS[active];

  const stepModel = (delta: number) => {
    setActive((prev) => (prev + delta + total) % total);
  };
  const goPrev = () => stepModel(-1);
  const goNext = () => stepModel(1);

  useEffect(() => {
    const rootEl = document.documentElement;
    const syncTheme = () => setIsDark(rootEl.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(rootEl, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isStageDragging || total <= 1) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, AUTO_ORBIT_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isStageDragging, total, active]);

  // Laptop two-finger horizontal trackpad swipe on 3D stage
  useEffect(() => {
    const el = stageViewportRef.current;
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
  }, [total]);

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

  const isCompactStage = stageWidth < 430;
  const stageSpread = isCompactStage
    ? Math.max(96, Math.round(stageWidth * 0.27))
    : Math.min(160, Math.round(stageWidth * 0.26));

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full select-none flex-col items-center justify-between overflow-hidden"
    >
      {/* Volumetric Top-Down Studio Key-Light Cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[78%] w-[340px] -translate-x-1/2 blur-2xl"
        style={{
          clipPath: 'polygon(26% 0%, 74% 0%, 100% 100%, 0% 100%)',
          background: isDark
            ? 'linear-gradient(180deg, rgba(56, 189, 248, 0.24) 0%, rgba(14, 165, 233, 0.07) 62%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(186, 230, 253, 0.72) 0%, rgba(224, 242, 254, 0.3) 62%, transparent 100%)',
        }}
      />

      {/* Ambient Atmospheric Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[380px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.2) 0%, rgba(11, 77, 162, 0.1) 48%, transparent 74%)'
            : 'radial-gradient(ellipse at center, rgba(186, 230, 253, 0.78) 0%, rgba(224, 242, 254, 0.42) 50%, transparent 76%)',
        }}
      />

      {/* Minimalist Architectural Studio Stage Viewport */}
      <div
        ref={stageViewportRef}
        tabIndex={0}
        role="region"
        aria-roledescription="3D product carousel"
        aria-label="Interactive 3D Waters Bio-Mineral Pot Showcase"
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
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsPaused(false);
          }
        }}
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
        className={`relative flex h-[clamp(290px,42dvh,395px)] w-full touch-pan-y select-none items-center justify-center rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#0B4DA2]/40 dark:focus-visible:ring-sky-400/50 ${
          isStageDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '1600px',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        {/* Subtle Viewfinder Studio Framing Brackets */}
        <div className="pointer-events-none absolute inset-x-6 bottom-12 top-4 sm:inset-x-10">
          <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-sky-400/45 dark:border-sky-300/25" />
          <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-sky-400/45 dark:border-sky-300/25" />
          <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-sky-400/45 dark:border-sky-300/25" />
          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-sky-400/45 dark:border-sky-300/25" />
        </div>

        {/* Architectural Horizon Line */}
        <div className="pointer-events-none absolute bottom-12 inset-x-10 h-px bg-gradient-to-r from-transparent via-sky-300/65 to-transparent dark:via-sky-400/20" />

        {/* Higgsfield-Inspired 3D Perspective Orbital Floor Stage */}
        <div
          className="pointer-events-none absolute -bottom-8 left-1/2 z-0 flex h-[280px] w-[520px] -translate-x-1/2 items-center justify-center"
          style={{
            transform: 'perspective(950px) rotateX(75deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ repeat: Infinity, duration: 42, ease: 'linear' }}
            className="absolute h-[260px] w-[490px] rounded-full border border-dashed border-sky-300/70 dark:border-sky-400/25"
          />
          <div className="absolute h-[200px] w-[390px] rounded-full border border-white/95 bg-gradient-to-b from-white/85 via-sky-50/45 to-sky-100/20 shadow-[0_14px_40px_rgba(14,165,233,0.16)] dark:border-white/15 dark:from-white/10 dark:via-sky-500/10 dark:to-transparent" />
          <motion.div
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
            className="absolute h-[138px] w-[245px] rounded-full border border-sky-400/45 dark:border-sky-300/25"
          />
        </div>

        {/* Dynamic Contact Shadow Under Active Product */}
        <motion.div
          animate={
            !prefersReducedMotion
              ? { scaleX: [1, 0.9, 1], opacity: [0.85, 0.55, 0.85] }
              : { scaleX: 1, opacity: 0.75 }
          }
          transition={
            !prefersReducedMotion
              ? { repeat: Infinity, duration: 4.8, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
          className="pointer-events-none absolute bottom-10 left-1/2 z-0 h-4 w-40 -translate-x-1/2 rounded-[100%] bg-slate-900/20 blur-md dark:bg-black/70 sm:w-44"
        />

        {/* Multi-Model Depth-Stepped 3D Coverflow Amphitheater */}
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {WATERS_PRODUCTS.map((slide, idx) => {
            const diff = getCircularDiff(idx, active, total);
            const abs = Math.abs(diff);
            const isActive = diff === 0;
            const isNeighbor = abs === 1;
            const isOuter = abs === 2;

            const xOffset =
              diff === 0
                ? 0
                : isNeighbor
                  ? diff * stageSpread
                  : isOuter
                    ? Math.sign(diff) * stageSpread * 1.62
                    : Math.sign(diff) * stageSpread * 2.1;

            const targetScale = isActive
              ? 1.04
              : isNeighbor
                ? 0.74
                : isOuter
                  ? 0.54
                  : 0.36;
            const targetOpacity = isActive
              ? 1
              : isNeighbor
                ? 0.84
                : isOuter && !isCompactStage
                  ? 0.32
                  : 0;
            const targetZ = isActive
              ? 52
              : isNeighbor
                ? -72
                : isOuter
                  ? -165
                  : -220;
            const targetY = isActive ? -22 : isNeighbor ? -4 : 8;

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
                  rotateY:
                    (prefersReducedMotion
                      ? 0
                      : isActive
                        ? 0
                        : diff * -16) +
                    (prefersReducedMotion ? 0 : stageDragX * 0.11),
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : isStageDragging
                      ? CAROUSEL_DRAG_SPRING
                      : CAROUSEL_SETTLE_SPRING
                }
                style={{
                  zIndex: isActive ? 30 : isNeighbor ? 20 : isOuter ? 12 : 4,
                  transformStyle: 'preserve-3d',
                  pointerEvents: isActive || isNeighbor ? 'auto' : 'none',
                }}
                onClick={() => {
                  if (didStageDragRef.current) return;
                  if (isNeighbor) setActive(idx);
                }}
                className={`absolute flex flex-col items-center justify-end ${
                  isActive
                    ? 'cursor-grab active:cursor-grabbing'
                    : isNeighbor
                      ? 'cursor-pointer'
                      : ''
                }`}
              >
                <motion.div
                  animate={{
                    y: isActive && !prefersReducedMotion ? [0, -7, 0] : 0,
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
                    opacity: { duration: 0.32, ease: 'easeOut' },
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative flex h-[clamp(215px,32dvh,305px)] items-end justify-center pb-3"
                >
                  <div
                    className={`relative flex h-full items-end justify-center ${
                      isCompactStage
                        ? 'w-[155px]'
                        : 'w-[195px] lg:w-[225px] xl:w-[245px]'
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isActive
                        ? 'translateZ(24px)'
                        : 'translateZ(0px)',
                    }}
                  >
                    {/* Crisp Studio Rim Light Separation Behind Active Hero */}
                    {isActive && (
                      <div
                        className="pointer-events-none absolute inset-x-4 bottom-4 top-6 -z-10 rounded-full blur-xl"
                        style={{
                          transform: 'translateZ(-18px)',
                          background: isDark
                            ? 'radial-gradient(circle, rgba(56, 189, 248, 0.36) 0%, transparent 72%)'
                            : 'radial-gradient(circle, rgba(255, 255, 255, 0.96) 0%, rgba(186, 230, 253, 0.65) 55%, transparent 78%)',
                        }}
                      />
                    )}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      draggable={false}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full w-auto select-none object-contain"
                      style={{
                        transformOrigin: 'bottom center',
                        transform: `${isActive ? 'translateZ(14px)' : 'translateZ(0px)'}${
                          slide.stageScale ? ` scale(${slide.stageScale})` : ''
                        }`,
                        filter: isActive
                          ? isDark
                            ? 'drop-shadow(0px 22px 28px rgba(0, 0, 0, 0.78)) drop-shadow(0 0 20px rgba(56, 189, 248, 0.24)) contrast(1.04) saturate(1.06)'
                            : 'drop-shadow(0px 18px 24px rgba(15, 35, 85, 0.2)) contrast(1.04) saturate(1.06)'
                          : isOuter
                            ? isDark
                              ? 'drop-shadow(0 8px 12px rgba(0, 0, 0, 0.45)) blur(1.4px) brightness(0.86)'
                              : 'drop-shadow(0 6px 12px rgba(15, 35, 85, 0.08)) blur(1.4px)'
                            : isDark
                              ? 'drop-shadow(0 12px 16px rgba(0, 0, 0, 0.54)) brightness(0.94)'
                              : 'drop-shadow(0 10px 14px rgba(15, 35, 85, 0.12))',
                      }}
                    />
                  </div>

                  {/* Subtle Per-Product Identification Under Adjacent Side Units */}
                  {isNeighbor && (
                    <div className="pointer-events-none absolute -bottom-6 left-1/2 w-[155px] -translate-x-1/2 text-center">
                      <p className="truncate text-[11.5px] font-semibold tracking-tight text-slate-700/90 dark:text-slate-200/85">
                        {slide.shortRail}
                      </p>
                      <p className="truncate text-[10px] text-slate-500/80 dark:text-slate-400/75">
                        {slide.sub}
                      </p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Higgsfield-Inspired Editorial Hero Product Detail Stage */}
      <div className="relative z-20 mt-1 w-full max-w-[420px] px-4 text-center">
        <motion.div
          key={activeSlide.id}
          {...fadeSwapMotionProps(prefersReducedMotion)}
        >
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#0B4DA2] dark:text-sky-400">
            <span className="font-mono tabular-nums tracking-wider">
              {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
              ·
            </span>
            <span>{activeSlide.sub}</span>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white lg:text-2xl">
            {activeSlide.title}
          </h3>

          <p className="mt-1 text-[13.5px] font-medium text-slate-600 dark:text-slate-300">
            {activeSlide.spec}
          </p>

          <div className="mx-auto mt-3 flex max-w-[360px] flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-t border-slate-300/70 pt-2.5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            <span className="font-semibold text-slate-800 tabular-nums dark:text-slate-200">
              {activeSlide.priceLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activeSlide.monthly}</span>
            <span aria-hidden="true">·</span>
            <span>{activeSlide.deliveryNote}</span>
          </div>
        </motion.div>

        {/* Minimalist Orbit Progress Selector */}
        <div
          role="tablist"
          aria-label="Select featured Waters product"
          className="mt-3 flex items-center justify-center gap-0.5"
        >
          {WATERS_PRODUCTS.map((slide, idx) => (
            <motion.button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`View ${slide.title}`}
              {...studioTapProps(prefersReducedMotion)}
              onClick={() => setActive(idx)}
              className="group flex min-h-[40px] cursor-pointer items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4DA2] dark:focus-visible:outline-sky-400"
            >
              <span
                className={`block h-[3px] rounded-full transition-[width,background-color] duration-300 ${
                  idx === active
                    ? 'w-7 bg-[#0B4DA2] dark:bg-sky-400'
                    : 'w-2 bg-slate-300/85 group-hover:bg-slate-400 dark:bg-white/20 dark:group-hover:bg-white/40'
                }`}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
});

export function MemberRegistrationPage({
  onBackHome,
}: MemberRegistrationPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const beamDriftY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  // Basic Information
  const [selfPicture, setSelfPicture] = useState<File | null>(null);
  const [idPicture, setIdPicture] = useState<File | null>(null);
  const [sponsorName, setSponsorName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [middleName, setMiddleName] = useState<string>('');
  const [nickname, setNickname] = useState<string>('');
  const [birthDate, setBirthDate] = useState<string>('');
  const [gender, setGender] = useState<GenderOption | ''>('');
  const [citizenship, setCitizenship] = useState<string>('FILIPINO');
  const [civilStatus, setCivilStatus] = useState<string>('');

  // Contact Information
  const [address, setAddress] = useState<string>('');
  const [country, setCountry] = useState<string>('Philippines');
  const [province, setProvince] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [customCity, setCustomCity] = useState<string>('');
  const [barangay, setBarangay] = useState<string>('');
  const [homeTelephone, setHomeTelephone] = useState<string>('');
  const [mobileNo, setMobileNo] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  // Additional Information
  const [homeStatus, setHomeStatus] = useState<HomeStatusOption | ''>('');
  const [lengthOfStay, setLengthOfStay] = useState<string>('');
  const [waterType, setWaterType] = useState<string>('');
  const [jobPosition, setJobPosition] = useState<string>('');
  const [department, setDepartment] = useState<string>('');
  const [sssGsisNo, setSssGsisNo] = useState<string>('');
  const [fbAccount, setFbAccount] = useState<string>('');
  const [proofOfPayment, setProofOfPayment] = useState<File | null>(null);

  // Form state
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    leadId: number;
    isPreview: boolean;
    fullName: string;
    sponsorName: string;
    addressSummary: string;
    mobileNo: string;
    email: string;
    attachments: string[];
  } | null>(null);

  const sponsorOptions = useMemo<SearchableSelectOption[]>(
    () => SPONSOR_OPTIONS.map((s) => ({ value: s, label: s })),
    []
  );

  const civilStatusOptions = useMemo<SearchableSelectOption[]>(
    () => CIVIL_STATUS_OPTIONS.map((c) => ({ value: c, label: c })),
    []
  );

  const countryOptions = useMemo<SearchableSelectOption[]>(
    () => [{ value: 'Philippines', label: 'Philippines' }],
    []
  );

  const provinceOptions = useMemo<SearchableSelectOption[]>(
    () => PH_PROVINCES.map((p) => ({ value: p, label: p })),
    []
  );

  const availableCities = useMemo(
    () => (province ? PH_PROVINCE_CITIES[province] ?? ['OTHER CITY'] : []),
    [province]
  );

  const cityOptions = useMemo<SearchableSelectOption[]>(() => {
    if (!province) return [];
    const list = availableCities.map((c) => ({ value: c, label: c }));
    if (!availableCities.includes('OTHER CITY')) {
      list.push({ value: 'OTHER CITY', label: 'OTHER CITY' });
    }
    return list;
  }, [availableCities, province]);

  const waterTypeOptions = useMemo<SearchableSelectOption[]>(
    () => WATER_TYPE_OPTIONS.map((w) => ({ value: w, label: w })),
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
    setSelfPicture(null);
    setIdPicture(null);
    setSponsorName('');
    setLastName('');
    setFirstName('');
    setMiddleName('');
    setNickname('');
    setBirthDate('');
    setGender('');
    setCitizenship('FILIPINO');
    setCivilStatus('');
    setAddress('');
    setCountry('Philippines');
    setProvince('');
    setCity('');
    setCustomCity('');
    setBarangay('');
    setHomeTelephone('');
    setMobileNo('');
    setEmail('');
    setHomeStatus('');
    setLengthOfStay('');
    setWaterType('');
    setJobPosition('');
    setDepartment('');
    setSssGsisNo('');
    setFbAccount('');
    setProofOfPayment(null);
    setFieldErrors({});
    setSubmitError('');
    setSubmittedReceipt(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const errors: Record<string, string> = {};
    if (!lastName.trim()) errors.lastName = 'Last Name is required.';
    if (!firstName.trim()) errors.firstName = 'First Name is required.';
    if (!birthDate.trim()) errors.birthDate = 'Birth Date is required.';
    if (!address.trim()) errors.address = 'Address is required.';
    if (!country.trim()) errors.country = 'Country is required.';
    if (!province.trim()) errors.province = 'Province is required.';
    const resolvedCity = city === 'OTHER CITY' ? customCity.trim() : city.trim();
    if (!resolvedCity) errors.city = 'City is required.';
    if (!mobileNo.trim()) errors.mobileNo = 'Mobile # is required.';
    if (!email.trim() || !isValidEmail(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstKey = Object.keys(errors)[0];
      const target = document.getElementById(`reg-field-${firstKey}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(' ');
    const addressSummary = [address.trim(), barangay.trim(), resolvedCity, province, country]
      .filter(Boolean)
      .join(', ');
    const attachments = [
      selfPicture ? `Self Picture: ${selfPicture.name}` : '',
      idPicture ? `ID Picture: ${idPicture.name}` : '',
      proofOfPayment ? `Proof of Payment: ${proofOfPayment.name}` : '',
    ].filter(Boolean);

    const notes = [
      `Registration Type: Waters Member / Partner Registration`,
      sponsorName.trim() ? `Sponsor Name: ${sponsorName.trim()}` : '',
      nickname.trim() ? `Nickname: ${nickname.trim()}` : '',
      `Birth Date: ${birthDate}`,
      gender ? `Gender: ${gender}` : '',
      citizenship.trim() ? `Citizenship: ${citizenship.trim()}` : '',
      civilStatus ? `Civil Status: ${civilStatus}` : '',
      `Address: ${addressSummary}`,
      homeTelephone.trim() ? `Home Telephone #: ${homeTelephone.trim()}` : '',
      homeStatus ? `Home Status: ${homeStatus}` : '',
      lengthOfStay.trim() ? `Length of Stay: ${lengthOfStay.trim()}` : '',
      waterType ? `Type Of Water: ${waterType}` : '',
      jobPosition.trim() ? `Job Position: ${jobPosition.trim()}` : '',
      department.trim() ? `Department: ${department.trim()}` : '',
      sssGsisNo.trim() ? `SSS/GSIS #: ${sssGsisNo.trim()}` : '',
      fbAccount.trim() ? `FB Account: ${fbAccount.trim()}` : '',
      attachments.length > 0 ? `Attachments: ${attachments.join(' | ')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const result = await submitOdooLead(
        {
          contactName: fullName,
          email: email.trim(),
          phone: mobileNo.trim(),
          productModel: sponsorName.trim()
            ? `Member Registration (Sponsor: ${sponsorName.trim()})`
            : 'Member Registration',
          monthlyInstallment: waterType
            ? `Water Source: ${waterType}`
            : 'Company Member Registration',
          notes,
        },
        4108
      );

      if (!result.ok) {
        setSubmitError(
          result.error ?? 'Unable to submit registration. Please try again.'
        );
        return;
      }

      setSubmittedReceipt({
        leadId: result.leadId,
        isPreview: result.isPreview,
        fullName,
        sponsorName: sponsorName.trim() || 'Independent / Direct',
        addressSummary,
        mobileNo: mobileNo.trim(),
        email: email.trim(),
        attachments,
      });
      smoothScrollToTop(false);
    } catch {
      setSubmitError('Network error submitting registration. Please try again.');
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
      id="member-registration-page"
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

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Studio Context Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-white/10">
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
            Waters Philippines Inc. &middot; Member &amp; Partner Onboarding
          </p>
        </div>

        {/* Two-Column Split: Left Registration Form + Right Higgsfield-Inspired 3D Product Showcase */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* LEFT SIDE: Detailed Registration Form */}
          <div className="relative z-20 w-full max-w-[730px] mx-auto lg:mx-0 lg:w-[53%] lg:shrink-0 xl:w-[52%]">
            {submittedReceipt ? (
                <motion.div
                  key="registration-receipt"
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
                      Registration Submitted · Reference #{submittedReceipt.leadId}
                    </p>
                    <h1 className="mt-0.5 font-display text-2xl font-bold text-slate-950 dark:text-white">
                      Welcome, {submittedReceipt.fullName}
                    </h1>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                  {submittedReceipt.isPreview
                    ? 'Your registration details have been validated and saved in preview mode. When connected to live Odoo 20 CRM credentials, records sync directly to our Waters Philippines team.'
                    : 'Your registration details have been submitted to Waters Philippines via Odoo 20 CRM.'}
                </p>

                <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2">
                  <div className="bg-white p-4 dark:bg-[#0D131F]">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Sponsor
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                      {submittedReceipt.sponsorName}
                    </p>
                  </div>
                  <div className="bg-white p-4 dark:bg-[#0D131F]">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Contact
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                      {submittedReceipt.mobileNo}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {submittedReceipt.email}
                    </p>
                  </div>
                  <div className="bg-white p-4 dark:bg-[#0D131F] sm:col-span-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Address
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                      {submittedReceipt.addressSummary}
                    </p>
                    {submittedReceipt.attachments.length > 0 && (
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {submittedReceipt.attachments.join(' · ')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={resetForm}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                  >
                    New Registration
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
                key="registration-form"
                {...fadeSwapMotionProps(prefersReducedMotion)}
                onSubmit={handleSubmit}
                noValidate
                className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 p-6 shadow-[0_22px_56px_-28px_rgba(15,35,85,0.12)] dark:border-white/12 dark:bg-[#0B101A]/98 dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-8"
              >
                <span aria-hidden="true" className="studio-rim-top" />
                <AnimatePresence initial={false}>
                  {submitError && (
                    <motion.div
                      key="reg-submit-error"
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
                      <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                        {submitError}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* SECTION 1: BASIC INFORMATION */}
                <div>
                  <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                    <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                      01 &middot; Basic Information
                    </p>
                    <h1 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                      Member Profile &amp; Sponsor
                    </h1>
                  </div>

                  <div className="mt-5 space-y-5">
                    {/* Self Picture & ID Picture */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FileInputRow
                        id="reg-self-picture"
                        label="Self Picture"
                        file={selfPicture}
                        accept="image/*"
                        onChange={setSelfPicture}
                      />
                      <FileInputRow
                        id="reg-id-picture"
                        label="ID Picture"
                        file={idPicture}
                        accept="image/*"
                        onChange={setIdPicture}
                      />
                    </div>

                    {/* Sponsor Name */}
                    <div>
                      <label htmlFor="reg-sponsor" className={labelBase}>
                        Sponsor Name
                      </label>
                      <SearchableSelect
                        id="reg-sponsor"
                        value={sponsorName}
                        onChange={setSponsorName}
                        options={sponsorOptions}
                        placeholder="Select Sponsor"
                        allowCustomValue
                        allowClear
                        ariaLabel="Sponsor Name"
                      />
                    </div>

                    {/* Last Name *, First Name *, Middle Name */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div id="reg-field-lastName">
                        <label htmlFor="reg-last-name" className={labelBase}>
                          Last Name{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <input
                          id="reg-last-name"
                          type="text"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(e.target.value);
                            clearFieldError('lastName');
                          }}
                          className={`${inputBase} ${fieldErrors.lastName ? errorBorder : ''}`}
                        />
                        {fieldErrors.lastName && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {fieldErrors.lastName}
                          </p>
                        )}
                      </div>

                      <div id="reg-field-firstName">
                        <label htmlFor="reg-first-name" className={labelBase}>
                          First Name{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <input
                          id="reg-first-name"
                          type="text"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            clearFieldError('firstName');
                          }}
                          className={`${inputBase} ${fieldErrors.firstName ? errorBorder : ''}`}
                        />
                        {fieldErrors.firstName && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {fieldErrors.firstName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="reg-middle-name" className={labelBase}>
                          Middle Name
                        </label>
                        <input
                          id="reg-middle-name"
                          type="text"
                          value={middleName}
                          onChange={(e) => setMiddleName(e.target.value)}
                          className={inputBase}
                        />
                      </div>
                    </div>

                    {/* Nickname, Birth Date *, Gender */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label htmlFor="reg-nickname" className={labelBase}>
                          Nickname
                        </label>
                        <input
                          id="reg-nickname"
                          type="text"
                          value={nickname}
                          onChange={(e) => setNickname(e.target.value)}
                          className={inputBase}
                        />
                      </div>

                      <div id="reg-field-birthDate">
                        <label htmlFor="reg-birth-date" className={labelBase}>
                          Birth Date{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <DatePickerField
                          id="reg-birth-date"
                          value={birthDate}
                          onChange={(val) => {
                            setBirthDate(val);
                            clearFieldError('birthDate');
                          }}
                          hasError={Boolean(fieldErrors.birthDate)}
                          defaultViewYear={1995}
                          ariaLabel="Birth Date"
                        />
                        {fieldErrors.birthDate && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {fieldErrors.birthDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <span className={labelBase}>Gender</span>
                        <div className="mt-3 flex items-center gap-5">
                          {(['Male', 'Female'] as const).map((option) => (
                            <motion.label
                              key={option}
                              {...studioTapProps(prefersReducedMotion)}
                              className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-800 dark:text-slate-200"
                            >
                              <input
                                type="radio"
                                name="regGender"
                                value={option}
                                checked={gender === option}
                                onChange={() => setGender(option)}
                                className="h-4 w-4 accent-[#0B4DA2] dark:accent-sky-400 cursor-pointer"
                              />
                              <span>{option}</span>
                            </motion.label>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Citizenship & Civil Status */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="reg-citizenship" className={labelBase}>
                          Citizenship
                        </label>
                        <input
                          id="reg-citizenship"
                          type="text"
                          value={citizenship}
                          onChange={(e) => setCitizenship(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-200/95 bg-slate-100/95 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200 dark:focus:border-sky-400 dark:focus:bg-[#0D131F]"
                        />
                      </div>

                      <div>
                        <label htmlFor="reg-civil-status" className={labelBase}>
                          Civil Status
                        </label>
                        <SearchableSelect
                          id="reg-civil-status"
                          value={civilStatus}
                          onChange={setCivilStatus}
                          options={civilStatusOptions}
                          placeholder=" "
                          searchable={false}
                          allowClear
                          ariaLabel="Civil Status"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: CONTACT INFORMATION */}
                <div className="mt-9 border-t border-slate-200/80 pt-7 dark:border-white/10">
                  <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                    02 &middot; Contact Information
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                    Delivery Address &amp; Reachability
                  </h2>

                  <div className="mt-5 space-y-5">
                    {/* Address * */}
                    <div id="reg-field-address">
                      <label htmlFor="reg-address" className={labelBase}>
                        Address{' '}
                        <span className="text-rose-600 dark:text-rose-400">*</span>
                      </label>
                      <input
                        id="reg-address"
                        type="text"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          clearFieldError('address');
                        }}
                        className={`${inputBase} ${fieldErrors.address ? errorBorder : ''}`}
                      />
                      {fieldErrors.address && (
                        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {fieldErrors.address}
                        </p>
                      )}
                    </div>

                    {/* Country * & Province * */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div id="reg-field-country">
                        <label htmlFor="reg-country" className={labelBase}>
                          Country{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <SearchableSelect
                          id="reg-country"
                          value={country}
                          onChange={(val) => {
                            setCountry(val);
                            clearFieldError('country');
                          }}
                          options={countryOptions}
                          searchable={false}
                          hasError={Boolean(fieldErrors.country)}
                          ariaLabel="Country"
                        />
                        {fieldErrors.country && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {fieldErrors.country}
                          </p>
                        )}
                      </div>

                      <div id="reg-field-province">
                        <label htmlFor="reg-province" className={labelBase}>
                          Province{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <SearchableSelect
                          id="reg-province"
                          value={province}
                          onChange={(val) => {
                            handleProvinceChange(val);
                            clearFieldError('province');
                            clearFieldError('city');
                          }}
                          options={provinceOptions}
                          placeholder="Select Province"
                          hasError={Boolean(fieldErrors.province)}
                          ariaLabel="Province"
                        />
                        {fieldErrors.province && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {fieldErrors.province}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* City * & Barangay */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div id="reg-field-city">
                        <label htmlFor="reg-city" className={labelBase}>
                          City{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <SearchableSelect
                          id="reg-city"
                          value={city}
                          onChange={(val) => {
                            setCity(val);
                            if (val !== 'OTHER CITY') setCustomCity('');
                            clearFieldError('city');
                          }}
                          options={cityOptions}
                          placeholder="Select City"
                          hasError={Boolean(fieldErrors.city)}
                          ariaLabel="City"
                        />
                        <AnimatePresence initial={false}>
                          {city === 'OTHER CITY' && (
                            <motion.div
                              key="reg-other-city"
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

                      <div>
                        <label htmlFor="reg-barangay" className={labelBase}>
                          Barangay
                        </label>
                        <input
                          id="reg-barangay"
                          type="text"
                          value={barangay}
                          onChange={(e) => setBarangay(e.target.value)}
                          className={inputBase}
                        />
                      </div>
                    </div>

                    {/* Home Telephone # & Mobile # * */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="reg-home-tel" className={labelBase}>
                          Home Telephone #
                        </label>
                        <input
                          id="reg-home-tel"
                          type="tel"
                          value={homeTelephone}
                          onChange={(e) => setHomeTelephone(e.target.value)}
                          className={`${inputBase} tabular-nums`}
                        />
                      </div>

                      <div id="reg-field-mobileNo">
                        <label htmlFor="reg-mobile" className={labelBase}>
                          Mobile #{' '}
                          <span className="text-rose-600 dark:text-rose-400">*</span>
                        </label>
                        <input
                          id="reg-mobile"
                          type="tel"
                          value={mobileNo}
                          onChange={(e) => {
                            setMobileNo(e.target.value);
                            clearFieldError('mobileNo');
                          }}
                          className={`${inputBase} tabular-nums ${fieldErrors.mobileNo ? errorBorder : ''}`}
                        />
                        {fieldErrors.mobileNo && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {fieldErrors.mobileNo}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email * */}
                    <div id="reg-field-email">
                      <label htmlFor="reg-email" className={labelBase}>
                        Email{' '}
                        <span className="text-rose-600 dark:text-rose-400">*</span>
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError('email');
                        }}
                        className={`${inputBase} ${fieldErrors.email ? errorBorder : ''}`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 3: ADDITIONAL INFORMATION */}
                <div className="mt-9 border-t border-slate-200/80 pt-7 dark:border-white/10">
                  <p className="text-xs font-semibold tracking-[0.02em] text-[#0B4DA2] dark:text-sky-400">
                    03 &middot; Additional Information
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                    Residency, Occupation &amp; Verification
                  </h2>

                  <div className="mt-5 space-y-5">
                    {/* Home Status */}
                    <div>
                      <span className={labelBase}>Home Status</span>
                      <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {(
                          [
                            'Own House',
                            'Living with relatives',
                            'Renting',
                          ] as const
                        ).map((option) => (
                          <motion.label
                            key={option}
                            {...studioTapProps(prefersReducedMotion)}
                            className="inline-flex cursor-pointer items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                          >
                            <input
                              type="radio"
                              name="regHomeStatus"
                              value={option}
                              checked={homeStatus === option}
                              onChange={() => setHomeStatus(option)}
                              className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B4DA2] dark:accent-sky-400 cursor-pointer"
                            />
                            <span className="leading-snug">{option}</span>
                          </motion.label>
                        ))}
                      </div>
                    </div>

                    {/* Length of Stay & Type Of Water */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="reg-length-stay" className={labelBase}>
                          Length of Stay
                        </label>
                        <input
                          id="reg-length-stay"
                          type="text"
                          value={lengthOfStay}
                          onChange={(e) => setLengthOfStay(e.target.value)}
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label htmlFor="reg-water-type" className={labelBase}>
                          Type Of Water
                        </label>
                        <SearchableSelect
                          id="reg-water-type"
                          value={waterType}
                          onChange={setWaterType}
                          options={waterTypeOptions}
                          placeholder=" "
                          searchable={false}
                          allowClear
                          ariaLabel="Type Of Water"
                        />
                      </div>
                    </div>

                    {/* Job Position & Department */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="reg-job-position" className={labelBase}>
                          Job Position
                        </label>
                        <input
                          id="reg-job-position"
                          type="text"
                          value={jobPosition}
                          onChange={(e) => setJobPosition(e.target.value)}
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label htmlFor="reg-department" className={labelBase}>
                          Department
                        </label>
                        <input
                          id="reg-department"
                          type="text"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className={inputBase}
                        />
                      </div>
                    </div>

                    {/* SSS/GSIS # & FB Account */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="reg-sss-gsis" className={labelBase}>
                          SSS/GSIS #
                        </label>
                        <input
                          id="reg-sss-gsis"
                          type="text"
                          value={sssGsisNo}
                          onChange={(e) => setSssGsisNo(e.target.value)}
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label htmlFor="reg-fb-account" className={labelBase}>
                          FB Account
                        </label>
                        <input
                          id="reg-fb-account"
                          type="text"
                          value={fbAccount}
                          onChange={(e) => setFbAccount(e.target.value)}
                          className={inputBase}
                        />
                      </div>
                    </div>

                    {/* Proof of Payment */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FileInputRow
                        id="reg-proof-payment"
                        label="Proof of Payment"
                        file={proofOfPayment}
                        accept="image/*,.pdf"
                        onChange={setProofOfPayment}
                      />
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col items-stretch justify-end border-t border-slate-200/80 pt-5 dark:border-white/10 sm:flex-row">
                      <motion.button
                        type="submit"
                        disabled={submitting}
                        {...studioButtonMotionProps(prefersReducedMotion)}
                        className="studio-btn-glint inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.5)] transition-colors hover:bg-[#083B7E] disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer sm:w-auto"
                      >
                        <Send className="h-4 w-4" />
                        <span>{submitting ? 'Submitting...' : 'Submit'}</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
                <span aria-hidden="true" className="studio-rim-bottom" />
              </motion.form>
            )}
          </div>

          {/* RIGHT SIDE: Dedicated Higgsfield AI-Inspired 3D Product Showcase Container */}
          <motion.div
            {...pageEnterMotionProps(prefersReducedMotion)}
            className="w-full max-w-[730px] mx-auto lg:mx-0 lg:max-w-none lg:sticky lg:top-[84px] lg:min-w-0 lg:flex-1"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white/98 via-[#F5FAFF]/95 to-white/98 px-4 py-6 shadow-[0_24px_60px_-24px_rgba(15,35,85,0.14)] dark:border-white/12 dark:from-[#0B1424]/98 dark:via-[#08101D]/96 dark:to-[#070B14]/98 sm:px-6 lg:h-[calc(100dvh-116px)] lg:min-h-[520px] lg:max-h-[680px]">
              <span aria-hidden="true" className="studio-rim-top" />
              {/* Subtle Studio Top-Edge Radial Illumination */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-sky-100/50 to-transparent dark:from-sky-500/10"
              />
              <Showcase3DCarousel />
              <span aria-hidden="true" className="studio-rim-bottom" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
