import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Maximize2,
  PlayCircle,
  RotateCw,
  ShieldCheck,
  ShoppingBag,
  Wrench,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import bmp1000Img from '../assets/images/waters_bmp_1000_cutout.png';
import bmp2000Img from '../assets/images/waters_bmp_2000_cutout.png';
import compactImg from '../assets/images/waters_compact_cutout.png';
import dispenserImg from '../assets/images/waters_dispenser_cutout.png';
import bmp1100aImg from '../assets/images/waters_bmp_1100a_cutout.png';

export interface ProductHotspot {
  id: string;
  label: string;
  detail: string;
  top: string;
  left: string;
}

export interface ProductSlide {
  id: string;
  sub: string;
  title: string;
  shortRail: string;
  backdropWord: string;
  badge: string;
  spec: string;
  description: string;
  reviewLabel: string;
  pricePhp: number;
  priceLabel: string;
  monthly: string;
  downpayment: string;
  deliveryNote: string;
  image: string;
  accentHex: string;
  secondaryHex: string;
  auraSoft: string;
  auraEdge: string;
  hotspots: ProductHotspot[];
}

export const WATERS_PRODUCTS: ProductSlide[] = [
  {
    id: 'bmp-1000',
    sub: 'Flagship Noah+',
    title: 'BMP 1000 NOAH+',
    shortRail: 'BMP 1000',
    backdropWord: 'NOAH+ 1000',
    badge: 'Most Popular',
    spec: 'Non-electric · Ceramic + mineral stone',
    description:
      'Waters Bio Mineral Pot 1000 Noah+ is an affordable alkaline water purifier designed for Filipino households. Enjoy safe, mineralized, and purified drinking water at home.',
    reviewLabel: '(0 review)',
    pricePhp: 25800,
    priceLabel: '25,800.00 Php',
    monthly: '₱1,250/mo',
    downpayment: '₱1,888 downpayment',
    deliveryNote: 'In Stock · 1-Yr Warranty',
    image: bmp1000Img,
    accentHex: '#0F5DBB',
    secondaryHex: '#2563EB',
    auraSoft: 'rgba(15, 93, 187, 0.22)',
    auraEdge: 'rgba(59, 130, 246, 0.15)',
    hotspots: [
      {
        id: 'n1-dome',
        label: 'Micro-Ceramic Dome',
        detail: 'Fine-pore ceramic blocks rust & sediment with zero power.',
        top: '21%',
        left: '50%',
      },
      {
        id: 'n1-tank',
        label: 'Mineral & Alkaline Tank',
        detail: 'Mineral stones enrich drinking water to ~pH 7.5–8.5.',
        top: '55%',
        left: '52%',
      },
      {
        id: 'n1-tap',
        label: 'Magnetic Chrome Faucet',
        detail: 'Food-grade precision faucet with replaceable seal.',
        top: '68%',
        left: '61%',
      },
    ],
  },
  {
    id: 'bmp-1100',
    sub: 'Countertop Noah',
    title: 'BMP 1100 NOAH',
    shortRail: 'BMP 1100',
    backdropWord: 'NOAH 1100',
    badge: 'Modern Countertop',
    spec: 'Multi-stage filtration · pH 7.5–8.5',
    description:
      'Waters Bio Mineral Pot 1100 Noah is a sleek countertop alkaline water purifier crafted for modern Filipino kitchens. Enjoy clean, mineral-rich, and refreshing drinking water every day.',
    reviewLabel: '(0 review)',
    pricePhp: 28800,
    priceLabel: '28,800.00 Php',
    monthly: '₱1,420/mo',
    downpayment: '₱2,100 downpayment',
    deliveryNote: 'In Stock · Free Delivery',
    image: compactImg,
    accentHex: '#0284C7',
    secondaryHex: '#38BDF8',
    auraSoft: 'rgba(56, 189, 248, 0.24)',
    auraEdge: 'rgba(14, 165, 233, 0.14)',
    hotspots: [
      {
        id: 'c-top',
        label: 'Upper Filter Reservoir',
        detail: 'Multi-stage sediment & activated carbon pre-filtration.',
        top: '23%',
        left: '50%',
      },
      {
        id: 'c-core',
        label: 'Bio-Mineral Core',
        detail: 'Natural trace minerals supporting alkaline pH 7.5–8.5.',
        top: '45%',
        left: '52%',
      },
      {
        id: 'c-tap',
        label: 'Recessed Chrome Tap',
        detail: 'One-touch drip-free spout with removable catch tray.',
        top: '68%',
        left: '51%',
      },
    ],
  },
  {
    id: 'bmp-2000',
    sub: 'Family Capacity',
    title: 'BMP 2000 NOAH+',
    shortRail: 'BMP 2000',
    backdropWord: 'NOAH+ 2000',
    badge: 'High Volume',
    spec: 'Deep mineral tank · Long-life filter',
    description:
      'Waters Bio Mineral Pot 2000 Noah+ is a high-capacity alkaline water purifier built for larger Filipino households and shared spaces. Enjoy abundant, mineralized, and purified drinking water every day.',
    reviewLabel: '(0 review)',
    pricePhp: 46800,
    priceLabel: '46,800.00 Php',
    monthly: '₱2,300/mo',
    downpayment: '₱3,500 downpayment',
    deliveryNote: 'In Stock · Family Size',
    image: bmp2000Img,
    accentHex: '#1E2A78',
    secondaryHex: '#0F5DBB',
    auraSoft: 'rgba(30, 42, 120, 0.20)',
    auraEdge: 'rgba(15, 93, 187, 0.16)',
    hotspots: [
      {
        id: 'n2-dome',
        label: 'High-Capacity Dome',
        detail: 'Larger reservoir engineered for 5–8 person households.',
        top: '20%',
        left: '50%',
      },
      {
        id: 'n2-core',
        label: 'Deep Bio-Mineral Cartridge',
        detail: 'Extended-life mineral media for crisp daily hydration.',
        top: '60%',
        left: '50%',
      },
      {
        id: 'n2-tap',
        label: 'High-Flow Chrome Spout',
        detail: 'Smooth lever valve designed for frequent family refills.',
        top: '74%',
        left: '50%',
      },
    ],
  },
  {
    id: 'bmp-1100s',
    sub: 'Hot & Cold Noah Series',
    title: 'BMP 1100S H/C NOAH SERIES',
    shortRail: 'BMP 1100S',
    backdropWord: 'NOAH 1100S',
    badge: 'Hot & Cold',
    spec: 'Bio-mineral top + hot & cold taps',
    description:
      'Waters Bio Mineral Pot 1100S H/C Noah Series combines multi-stage alkaline mineral filtration with instant hot and cold dispensing—ideal for modern Filipino homes and offices without heavy bottle deliveries.',
    reviewLabel: '(0 review)',
    pricePhp: 51800,
    priceLabel: '51,800.00 Php',
    monthly: '₱2,550/mo',
    downpayment: '₱3,900 downpayment',
    deliveryNote: 'In Stock · Setup Included',
    image: dispenserImg,
    accentHex: '#0D9488',
    secondaryHex: '#0284C7',
    auraSoft: 'rgba(13, 148, 136, 0.21)',
    auraEdge: 'rgba(2, 132, 199, 0.15)',
    hotspots: [
      {
        id: 'st-top',
        label: 'Bio-Mineral Purifier Top',
        detail: 'Purifies tap water directly—no 5-gallon bottle deliveries.',
        top: '15%',
        left: '50%',
      },
      {
        id: 'st-taps',
        label: 'Hot & Cold Dual Faucets',
        detail: 'Instant chilled drinking water plus hot water on demand.',
        top: '48%',
        left: '50%',
      },
      {
        id: 'st-tray',
        label: 'Removable Drip Basin',
        detail: 'Easy-clean catch tray sized for mugs and tall tumblers.',
        top: '62%',
        left: '50%',
      },
    ],
  },
  {
    id: 'bmp-1100a',
    sub: 'Standing Alkaline H/C',
    title: 'BMP 1100A H/C NOAH SERIES',
    shortRail: 'BMP 1100A',
    backdropWord: 'NOAH 1100A',
    badge: 'Flagship Standing',
    spec: 'Automatic alkaline H/C · Standing tower',
    description:
      'Waters Bio Mineral Pot 1100A H/C Noah Series is our flagship floor-standing alkaline water system with automatic hot and cold dispensing—delivering continuous, mineral-rich hydration for busy Filipino homes, clinics, and executive offices.',
    reviewLabel: '(0 review)',
    pricePhp: 60800,
    priceLabel: '60,800.00 Php',
    monthly: '₱2,990/mo',
    downpayment: '₱4,500 downpayment',
    deliveryNote: 'In Stock · Setup Included',
    image: bmp1100aImg,
    accentHex: '#1D4ED8',
    secondaryHex: '#0284C7',
    auraSoft: 'rgba(29, 78, 216, 0.22)',
    auraEdge: 'rgba(2, 132, 199, 0.16)',
    hotspots: [
      {
        id: '1100a-top',
        label: 'Bio-Mineral Top Purifier',
        detail: 'High-volume alkaline mineral chamber feeding both temperature tanks.',
        top: '18%',
        left: '58%',
      },
      {
        id: '1100a-taps',
        label: 'Dual Hot & Cold Spouts',
        detail: 'Instant steaming hot and crisp chilled alkaline water with child-safe hot valve.',
        top: '49%',
        left: '61%',
      },
      {
        id: '1100a-tray',
        label: 'Contoured Drip Basin',
        detail: 'Front-access catch basin and sleek octagonal standing tower.',
        top: '65%',
        left: '60%',
      },
    ],
  },
];

function getCircularDiff(index: number, active: number, total: number): number {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

interface WaterDropSvgProps {
  idPrefix: string;
  accentHex: string;
  secondaryHex: string;
}

function WaterDropSvg({
  idPrefix,
  accentHex,
  secondaryHex,
}: WaterDropSvgProps) {
  const bodyId = `drop-${idPrefix}-body`;
  const causticId = `drop-${idPrefix}-caustic`;
  const rimId = `drop-${idPrefix}-rim`;

  return (
    <svg
      viewBox="0 0 100 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <radialGradient
          id={bodyId}
          cx="36%"
          cy="34%"
          r="68%"
          fx="30%"
          fy="26%"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#E0F2FE" stopOpacity="0.82" />
          <stop offset="64%" stopColor={secondaryHex} stopOpacity="0.62" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0.92" />
        </radialGradient>
        <radialGradient id={causticId} cx="56%" cy="78%" r="42%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.4" />
          <stop offset="100%" stopColor={secondaryHex} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={rimId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.58" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0.42" />
        </linearGradient>
      </defs>

      {/* Primary 3D Teardrop Silhouette */}
      <path
        d="M50 5C50 5 87 49 87 74C87 95.5 70.4 111 50 111C29.6 111 13 95.5 13 74C13 49 50 5 50 5Z"
        fill={`url(#${bodyId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="2"
      />

      {/* Bottom Internal Caustic Refraction Glow */}
      <ellipse
        cx="54"
        cy="86"
        rx="23"
        ry="16"
        fill={`url(#${causticId})`}
      />

      {/* Top-Left Specular Crescent Highlight */}
      <path
        d="M36 42C29 53 25 65 26.5 76C27.2 81.2 31.4 81.8 32.8 76.8C34.8 69.2 36.8 55.6 41.2 46.2C42.8 42.8 38.2 38.8 36 42Z"
        fill="#FFFFFF"
        fillOpacity="0.9"
      />

      {/* Crisp Specular Pinpoint Spark */}
      <circle cx="43" cy="31" r="3.4" fill="#FFFFFF" fillOpacity="0.96" />
      <circle cx="67" cy="92" r="2.1" fill="#FFFFFF" fillOpacity="0.72" />
    </svg>
  );
}

interface FeaturedEventsSectionProps {
  onAddToCart?: (product: ProductSlide) => void;
  activeIndex?: number;
  onActiveIndexChange?: (idx: number) => void;
}

export function FeaturedEventsSection({
  onAddToCart,
  activeIndex,
  onActiveIndexChange,
}: FeaturedEventsSectionProps) {
  const [internalActive, setInternalActive] = useState(0);
  const active = activeIndex ?? internalActive;
  const setActive = (next: number | ((prev: number) => number)) => {
    const resolved = typeof next === 'function' ? next(active) : next;
    setInternalActive(resolved);
    onActiveIndexChange?.(resolved);
  };

  const [autoPlaying, setAutoPlaying] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    null
  );
  const [inspectOpen, setInspectOpen] = useState(false);
  const [inspectTilt, setInspectTilt] = useState({ rx: 4, ry: -8 });
  const [inspectZoom, setInspectZoom] = useState(1);
  const [stageSpread, setStageSpread] = useState(310);
  const [addedId, setAddedId] = useState<string | null>(null);

  const dragStartX = useRef<number | null>(null);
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

  const selectModel = (idx: number) => {
    setAutoPlaying(false);
    setSelectedHotspotId(null);
    setActive(idx);
  };

  const goPrev = () => {
    setAutoPlaying(false);
    setSelectedHotspotId(null);
    setActive((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setAutoPlaying(false);
    setSelectedHotspotId(null);
    setActive((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) setStageSpread(140);
      else if (w < 1024) setStageSpread(220);
      else setStageSpread(265);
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
      if (e.key === 'ArrowLeft') {
        setAutoPlaying(false);
        setSelectedHotspotId(null);
        setActive((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        setAutoPlaying(false);
        setSelectedHotspotId(null);
        setActive((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total]);

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedHotspotId(null);
      setActive((prev) => (prev + 1) % total);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [autoPlaying, total]);

  return (
    <div className="cf-root antialiased">
      {/* Luxury Frameless Floating 3D DoF Hero Stage */}
      <section
        id="hero-3d-showcase-section"
        aria-label="Hero 3D Product Showcase"
        className="relative flex min-h-[680px] w-full scroll-mt-[76px] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F5FAFF] to-[#EAF3FF] lg:min-h-[750px]"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({
            rx: -ny * 8,
            ry: nx * 13,
            px: nx * 24,
            py: ny * 16,
          });
        }}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, px: 0, py: 0 })}
      >
        {/* Subtle Architectural Grid + Dynamic Color-Keyed Radial Studio Aura */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="grid-tex absolute inset-0 opacity-70" />
          <div
            className="absolute left-1/2 top-1/2 h-[540px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] transition-all duration-700"
            style={{
              background: `radial-gradient(circle, ${activeSlide.auraSoft} 0%, ${activeSlide.auraEdge} 48%, transparent 74%)`,
              transform: `translate(calc(-50% + ${tilt.px * 0.5}px), calc(-50% + ${tilt.py * 0.5}px))`,
            }}
          />
        </div>

        {/* Unified Hero 3D Product Showcase Container */}
        <div
          id="hero-3d-showcase"
          data-section="Hero 3D Product Showcase"
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8"
        >
          {/* Top Editorial Micro-Header & Stage Quick Controls */}
          <div className="relative z-30 flex w-full items-center justify-between gap-4 border-b border-slate-200/70 pb-4 pt-5 lg:pt-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-slate-500">
              <span className="tabular-nums font-bold tracking-tight text-[#0B4DA2]">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="h-3.5 w-px bg-slate-200" />
              <span className="font-semibold text-slate-900">Waters Philippines</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-600">{activeSlide.sub}</span>
              <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                ·
              </span>
              <span className="hidden font-medium text-emerald-700 sm:inline">
                {activeSlide.deliveryNote}
              </span>
            </div>

            {/* Quick Stage Controls */}
            <div className="hidden items-center gap-1 rounded-xl border border-slate-200/80 bg-white/90 p-1 ring-1 ring-slate-900/[0.04] shadow-[0_10px_28px_-14px_rgba(15,35,85,0.16)] backdrop-blur-md lg:flex">
              <button
                type="button"
                onClick={() => setAutoPlaying((prev) => !prev)}
                className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                  autoPlaying
                    ? 'bg-sky-50 text-[#0B4DA2]'
                    : 'text-slate-600 hover:bg-slate-100/75 hover:text-slate-900'
                }`}
              >
                <PlayCircle className="h-3.5 w-3.5 text-[#0B4DA2]" />
                <span>{autoPlaying ? 'Pause Orbit' : 'Auto-Orbit'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInspectTilt({ rx: 4, ry: -8 });
                  setInspectZoom(1);
                  setInspectOpen(true);
                }}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-[#0B4DA2] px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition-all duration-150 hover:bg-[#083B7E] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>3D Zoom</span>
              </button>
            </div>
          </div>

          {/* Center Main 3D Floating Stage */}
          <div className="relative z-20 grid w-full flex-1 grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-12 lg:py-7">
          {/* Left-Rail Focused Product Detail (Shows ONLY Active Focused Product) */}
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5 lg:pr-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[445px]"
              >
                <p className="text-[13px] font-semibold tracking-tight text-[#0B4DA2]">
                  {activeSlide.sub} <span className="mx-1.5 font-normal text-slate-300">·</span>{' '}
                  <span className="font-medium text-slate-500">{activeSlide.spec}</span>
                </p>

                <h1 className="mt-3 text-balance text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.032em] text-slate-950 sm:text-4xl xl:text-[46px]">
                  {activeSlide.title}
                </h1>

                {/* Product Description */}
                <p className="mt-4 max-w-[43ch] text-[15.5px] leading-[1.7] text-slate-600">
                  {activeSlide.description}
                </p>

                {/* Contiguous Pricing & Direct Action Module */}
                <div className="mt-6 border-t border-slate-200/80 pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <p className="tabular-nums text-[34px] font-bold leading-none tracking-[-0.025em] text-slate-950 sm:text-[40px]">
                        {activeSlide.priceLabel}
                      </p>
                      <p className="tabular-nums mt-2 text-[13px] font-medium text-slate-500">
                        Installment from{' '}
                        <span className="font-semibold text-[#0B4DA2]">
                          {activeSlide.monthly}
                        </span>{' '}
                        · {activeSlide.downpayment}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleAdd(activeSlide)}
                      className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-6.5 text-sm font-semibold text-white shadow-[0_16px_32px_-12px_rgba(11,77,162,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#083B7E] active:translate-y-0 cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>{addedId === activeSlide.id ? 'Added to Cart' : 'Add to Cart'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setInspectTilt({ rx: 4, ry: -8 });
                        setInspectZoom(1);
                        setInspectOpen(true);
                      }}
                      className="inline-flex h-12 items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-slate-300/80 bg-white/90 px-5 text-sm font-semibold text-slate-700 shadow-2xs backdrop-blur transition-all duration-150 hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#0B4DA2]" />
                      <span>Inspect 3D</span>
                    </button>
                  </div>

                  <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                    <span>Non-Electric</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>Alkaline pH 7.5–8.5</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="text-emerald-700">{activeSlide.deliveryNote}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center-Right Frameless 3D Depth-of-Field Stage */}
          <div
            className="order-1 relative flex h-[390px] w-full items-center justify-center sm:h-[460px] lg:order-2 lg:col-span-7 lg:h-[530px]"
            role="region"
            aria-label="Floating 3D Waters Product Carousel"
            style={{ perspective: '1350px', transformStyle: 'preserve-3d' }}
            onPointerDown={(e) => {
              dragStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragStartX.current === null) return;
              const delta = e.clientX - dragStartX.current;
              dragStartX.current = null;
              if (delta > 45) goPrev();
              else if (delta < -45) goNext();
            }}
          >
            {/* Giant Model Name Typography Cleanly Positioned Across Upper Skyline Behind Dome */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center pt-0 select-none sm:pt-1"
              style={{
                transform: `translate3d(${-tilt.px * 0.45}px, ${-tilt.py * 0.28}px, -90px)`,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 18, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 1.03 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="block whitespace-nowrap text-center text-[11vw] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] sm:text-[72px] lg:text-[84px] xl:text-[94px]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    backgroundImage: `linear-gradient(180deg, ${activeSlide.accentHex} 0%, ${activeSlide.secondaryHex} 76%, rgba(255,255,255,0.42) 100%)`,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    opacity: 0.9,
                  }}
                >
                  {activeSlide.backdropWord}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* 1. Background Mist Water Drop (Upper-Left Soft DoF Depth) */}
            <motion.div
              aria-hidden="true"
              animate={{
                y: [0, -7, 0],
                rotate: [10, 14, 10],
                x: tilt.px * 0.38,
              }}
              transition={{
                y: { repeat: Infinity, duration: 6.2, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 6.2, ease: 'easeInOut' },
                x: { type: 'spring', stiffness: 110, damping: 20 },
              }}
              className="pointer-events-none absolute left-[11%] top-[19%] z-10 h-11 w-9 opacity-75 blur-[1.4px] sm:left-[15%] sm:h-14 sm:w-12"
              style={{
                transform: 'translateZ(-50px)',
                filter: `blur(1.4px) drop-shadow(0 14px 20px ${activeSlide.auraSoft})`,
              }}
            >
              <WaterDropSvg
                idPrefix="bg-left"
                accentHex={activeSlide.accentHex}
                secondaryHex={activeSlide.secondaryHex}
              />
            </motion.div>

            {/* 2. Hero Shoulder Crystal Water Drop (Midground Upper-Right) */}
            <motion.div
              aria-hidden="true"
              animate={{
                y: [0, -11, 0],
                rotate: [-8, -3, -8],
                x: tilt.px * 0.78,
              }}
              transition={{
                y: { repeat: Infinity, duration: 5.0, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 5.0, ease: 'easeInOut' },
                x: { type: 'spring', stiffness: 120, damping: 18 },
              }}
              className="pointer-events-none absolute right-[9%] top-[20%] z-10 h-16 w-14 sm:right-[13%] sm:h-[92px] sm:w-[78px]"
              style={{
                transform: 'translateZ(-15px)',
                filter: `drop-shadow(0 22px 30px ${activeSlide.auraSoft}) drop-shadow(0 6px 12px rgba(15, 35, 85, 0.14))`,
              }}
            >
              <WaterDropSvg
                idPrefix="hero-right"
                accentHex={activeSlide.accentHex}
                secondaryHex={activeSlide.secondaryHex}
              />
            </motion.div>

            {/* 3. Foreground Crisp Water Droplet (Lower-Left Parallax Layer) */}
            <motion.div
              aria-hidden="true"
              animate={{
                y: [0, 9, 0],
                rotate: [8, 13, 8],
                x: tilt.px * 1.25,
              }}
              transition={{
                y: { repeat: Infinity, duration: 4.4, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 4.4, ease: 'easeInOut' },
                x: { type: 'spring', stiffness: 140, damping: 18 },
              }}
              className="pointer-events-none absolute bottom-[17%] left-[13%] z-40 h-10 w-8 sm:bottom-[18%] sm:left-[18%] sm:h-12 sm:w-10"
              style={{
                transform: 'translateZ(65px)',
                filter: `drop-shadow(0 18px 24px ${activeSlide.auraSoft}) drop-shadow(0 4px 10px rgba(15, 35, 85, 0.18))`,
              }}
            >
              <WaterDropSvg
                idPrefix="fg-left"
                accentHex={activeSlide.accentHex}
                secondaryHex={activeSlide.secondaryHex}
              />
            </motion.div>

            {/* 4. Foreground Tiny Dew Bead (Lower-Right Parallax Accent) */}
            <motion.div
              aria-hidden="true"
              animate={{
                y: [0, -8, 0],
                rotate: [-14, -9, -14],
                x: tilt.px * 1.4,
              }}
              transition={{
                y: { repeat: Infinity, duration: 3.9, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 3.9, ease: 'easeInOut' },
                x: { type: 'spring', stiffness: 150, damping: 18 },
              }}
              className="pointer-events-none absolute bottom-[28%] right-[16%] z-40 h-6 w-5 sm:right-[21%] sm:h-7 sm:w-6"
              style={{
                transform: 'translateZ(80px)',
                filter: `drop-shadow(0 12px 16px ${activeSlide.auraSoft})`,
              }}
            >
              <WaterDropSvg
                idPrefix="fg-bead"
                accentHex={activeSlide.accentHex}
                secondaryHex={activeSlide.secondaryHex}
              />
            </motion.div>

            {/* Floating DoF Cutout Units */}
            {WATERS_PRODUCTS.map((slide, idx) => {
              const diff = getCircularDiff(idx, active, total);
              const isActive = diff === 0;
              const isNeighbor = Math.abs(diff) === 1;

              const xOffset =
                diff === 0
                  ? 0
                  : diff === 1
                    ? stageSpread
                    : diff === -1
                      ? -stageSpread
                      : diff > 0
                        ? stageSpread * 1.65
                        : -stageSpread * 1.65;

              const targetScale = isActive ? 1.02 : isNeighbor ? 0.62 : 0.42;
              const targetOpacity = isActive ? 1 : isNeighbor ? 0.62 : 0;
              const targetZ = isActive ? 54 : isNeighbor ? -95 : -210;
              const targetY = isActive ? 0 : isNeighbor ? 10 : 20;
              const targetBlur = isActive
                ? 'blur(0px)'
                : isNeighbor
                  ? 'blur(3.2px)'
                  : 'blur(9px)';

              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={{
                    x: xOffset,
                    y: targetY,
                    z: targetZ,
                    scale: targetScale,
                    opacity: targetOpacity,
                    filter: targetBlur,
                    rotateY: isActive ? tilt.ry * 1.2 : diff * -24,
                    rotateX: isActive ? tilt.rx * 1.15 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 170,
                    damping: 24,
                    mass: 0.9,
                  }}
                  onClick={() => {
                    if (!isActive) selectModel(idx);
                  }}
                  style={{
                    zIndex: isActive ? 30 : isNeighbor ? 15 : 5,
                    transformStyle: 'preserve-3d',
                    pointerEvents:
                      isActive || isNeighbor ? 'auto' : 'none',
                  }}
                  className={`absolute flex flex-col items-center justify-center ${
                    isActive
                      ? 'cursor-grab active:cursor-grabbing'
                      : 'cursor-pointer'
                  }`}
                >
                  {/* Floating Levitation Wrapper */}
                  <motion.div
                    animate={
                      isActive
                        ? { y: [0, -9, 0] }
                        : { y: 0 }
                    }
                    transition={
                      isActive
                        ? {
                            repeat: Infinity,
                            duration: 4.6,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.3 }
                    }
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative mt-11 flex h-[305px] items-center justify-center sm:mt-14 sm:h-[365px] lg:h-[400px]"
                  >
                    {/* Sculptural Key-Light & Studio Rim Bloom Behind Active Product */}
                    {isActive && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-3 inset-y-6 -z-10 rounded-full blur-2xl transition-transform duration-300"
                          style={{
                            transform: `translate3d(${tilt.px * 0.4}px, ${tilt.py * 0.3}px, -42px)`,
                            background: `radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.96) 0%, ${slide.auraSoft} 54%, transparent 78%)`,
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-x-4 top-8 bottom-12 -z-20 rounded-full blur-3xl opacity-75 transition-transform duration-300"
                          style={{
                            transform: `translate3d(${-tilt.px * 0.35}px, ${-tilt.py * 0.2}px, -70px)`,
                            background: `radial-gradient(circle at 50% 45%, ${slide.auraEdge} 0%, transparent 72%)`,
                          }}
                        />
                      </>
                    )}

                    <img
                      src={slide.image}
                      alt={slide.title}
                      draggable={false}
                      className="h-full w-auto select-none object-contain transition-[filter] duration-500"
                      style={{
                        transform: isActive ? 'translateZ(24px)' : 'translateZ(0px)',
                        filter: isActive
                          ? `drop-shadow(${Math.round(-tilt.px * 0.25)}px 30px 32px rgba(15, 35, 85, 0.24)) drop-shadow(0 8px 16px ${slide.auraSoft}) drop-shadow(0 2px 5px rgba(15, 35, 85, 0.12)) brightness(1.01) contrast(1.04) saturate(1.07)`
                          : 'drop-shadow(0 14px 20px rgba(15, 35, 85, 0.14)) contrast(0.99)',
                      }}
                    />
                  </motion.div>

                  {/* 3D Volumetric Studio Floor Disc + Dynamic Cast Shadow */}
                  <div
                    className="relative mt-2 flex items-center justify-center"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {isActive && (
                      <>
                        {/* Subtle Translucent Glass Podium Ring Anchoring True 3D Depth */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute h-12 w-68 rounded-[100%] border sm:w-80"
                          style={{
                            transform: `translate3d(${-tilt.px * 0.18}px, 1px, -18px)`,
                            borderColor: 'rgba(255, 255, 255, 0.85)',
                            background: `radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.58) 0%, ${slide.auraEdge} 62%, transparent 88%)`,
                            boxShadow: `0 10px 26px -10px ${slide.auraSoft}`,
                          }}
                        />
                        <motion.div
                          aria-hidden="true"
                          animate={{
                            scale: [0.94, 1.1, 0.94],
                            opacity: [0.36, 0.12, 0.36],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 4.6,
                            ease: 'easeInOut',
                          }}
                          className="pointer-events-none absolute h-11 w-72 rounded-[100%] border sm:w-84"
                          style={{
                            borderColor: `${slide.secondaryHex}4A`,
                          }}
                        />
                        <motion.div
                          aria-hidden="true"
                          animate={{
                            scale: [1, 1.06, 1],
                            opacity: [0.46, 0.22, 0.46],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 4.6,
                            ease: 'easeInOut',
                          }}
                          className="pointer-events-none absolute h-7 w-52 rounded-[100%] border sm:w-64"
                          style={{
                            borderColor: `${slide.accentHex}40`,
                          }}
                        />
                      </>
                    )}
                    <motion.div
                      animate={
                        isActive
                          ? {
                              scaleX: [1, 0.88, 1],
                              opacity: [0.9, 0.56, 0.9],
                            }
                          : { scaleX: 1, opacity: 0.45 }
                      }
                      transition={
                        isActive
                          ? {
                              repeat: Infinity,
                              duration: 4.6,
                              ease: 'easeInOut',
                            }
                          : { duration: 0.3 }
                      }
                      className="pointer-events-none h-5 w-48 rounded-[100%] blur-md sm:w-60"
                      style={{
                        transform: isActive
                          ? `translateX(${-tilt.px * 0.25}px)`
                          : undefined,
                        background: isActive
                          ? 'radial-gradient(ellipse at center, rgba(15,35,85,0.28) 0%, rgba(15,93,187,0.10) 48%, transparent 76%)'
                          : 'radial-gradient(ellipse at center, rgba(15,35,85,0.12) 0%, transparent 72%)',
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* Unobtrusive Stage Edge Navigation Arrows & Micro-Interaction Hint */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous 3D model"
              className="hidden sm:grid absolute left-1 top-1/2 z-40 h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-slate-200/85 bg-white/90 text-slate-600 shadow-[0_8px_20px_-10px_rgba(15,35,85,0.2)] backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next 3D model"
              className="hidden sm:grid absolute right-1 top-1/2 z-40 h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-slate-200/85 bg-white/90 text-slate-600 shadow-[0_8px_20px_-10px_rgba(15,35,85,0.2)] backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] cursor-pointer"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>

          </div>
        </div>

          {/* Bottom Model Dock & Carousel Navigation Bar */}
          <div className="relative z-30 w-full pb-6 pt-2 sm:pb-8">
            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-4 sm:flex-row">
              {/* Prev / Progress Dots / Next */}
              <div className="flex items-center gap-2.5">
                <button
                  id="prev"
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous product"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200/85 bg-white/90 text-slate-700 shadow-2xs backdrop-blur-md transition-all duration-150 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] cursor-pointer"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>

                <div className="flex items-center gap-2 px-2 md:hidden" id="dots">
                  {WATERS_PRODUCTS.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => selectModel(idx)}
                      aria-label={`View ${slide.title}`}
                      title={slide.title}
                      className={`dot ${idx === active ? 'active' : ''}`}
                    />
                  ))}
                </div>

                {/* Desktop Direct 1-Click Model Switcher Dock */}
                <div
                  className="hidden items-center gap-1 rounded-xl border border-slate-200/80 bg-white/90 p-1 ring-1 ring-slate-900/[0.04] shadow-[0_12px_30px_-16px_rgba(15,35,85,0.14)] backdrop-blur-md md:flex"
                  role="tablist"
                  aria-label="Waters model switcher"
                >
                  {WATERS_PRODUCTS.map((slide, idx) => {
                    const isCurrent = idx === active;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => selectModel(idx)}
                        className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#0B4DA2] text-white shadow-2xs'
                            : 'text-slate-600 hover:bg-sky-50/75 hover:text-[#0B4DA2]'
                        }`}
                      >
                        {slide.shortRail}
                      </button>
                    );
                  })}
                </div>

                <button
                  id="next"
                  type="button"
                  onClick={goNext}
                  aria-label="Next product"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200/85 bg-white/90 text-slate-700 shadow-2xs backdrop-blur-md transition-all duration-150 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] cursor-pointer"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Quick Section Anchors & Mobile 3D Zoom */}
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setInspectTilt({ rx: 4, ry: -8 });
                    setInspectZoom(1);
                    setInspectOpen(true);
                  }}
                  aria-label={`Inspect ${activeSlide.title} in 3D`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] cursor-pointer lg:hidden"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#0B4DA2]" />
                  <span>3D Zoom</span>
                </button>

                <a
                  href="#showcase"
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200/85 bg-white/90 px-4 text-xs font-semibold text-slate-700 shadow-2xs backdrop-blur transition hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2]"
                >
                  <span>Compare Specs</span>
                </a>

                <a
                  href="#schedule"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-slate-950 px-5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#0B4DA2]"
                >
                  <span>Browse All 5 Models</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section
        id="features"
        className="relative w-full scroll-mt-[76px] overflow-hidden border-t border-slate-200/75 py-20"
      >
        <div className="aurora-mid" style={{ top: '10%', opacity: 0.4 }} />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-semibold tracking-wide text-[#0F5DBB]">
              Filtration Architecture
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              More than what you see in the glass
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-slate-600">
              Every Waters Noah model combines multiple filtration stages, mineral enrichment, and alkaline balance in one reliable home water system.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_14px_38px_-24px_rgba(15,35,85,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5DBB]/30">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-[#0F5DBB]">
                  <Droplets className="h-5 w-5" />
                </div>
                <span className="tabular-nums text-xs font-semibold text-slate-400">
                  01
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                01. Multi-Stage Filtration
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-slate-600">
                Fine-pore ceramic dome and multi-layer filter media work together in one dependable non-electric gravity system.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_14px_38px_-24px_rgba(15,35,85,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5DBB]/30">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-[#0F5DBB]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="tabular-nums text-xs font-semibold text-slate-400">
                  02
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                02. Natural Mineral Enrichment
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-slate-600">
                Natural mineral stones and freshness layers replenish clean water and support an approximate alkaline pH of 7.5–8.5.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_14px_38px_-24px_rgba(15,35,85,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5DBB]/30">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-[#0F5DBB]">
                  <Wrench className="h-5 w-5" />
                </div>
                <span className="tabular-nums text-xs font-semibold text-slate-400">
                  03
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                03. Long-Term Parts Support
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-slate-600">
                Replacement filters, ceramic domes, chrome taps, and service assistance remain readily available nationwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Split */}
      <section
        id="showcase"
        className="relative w-full scroll-mt-[76px] border-t border-slate-200/75 bg-white/80 py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="text-[13px] font-semibold tracking-wide text-[#0F5DBB]">
              Model Comparison
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Five systems. One trusted mineral standard.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-slate-600">
              Choose the flagship BMP 1000 Noah+, countertop BMP 1100 Noah, high-capacity BMP 2000 Noah+, BMP 1100S H/C, or flagship standing BMP 1100A H/C Noah Series.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky-50 text-[#0F5DBB]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-900">
                    Zero electricity needed
                  </strong>{' '}
                  — gravity-fed filtration keeps working even during power interruptions.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky-50 text-[#0F5DBB]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-900">
                    Flexible monthly installments
                  </strong>{' '}
                  — start for as low as ₱1,250/mo with straightforward credit application.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky-50 text-[#0F5DBB]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-900">
                    Built for Filipino homes
                  </strong>{' '}
                  — sized cleanly for condo countertops, family kitchens, and offices.
                </p>
              </li>
            </ul>

            <a
              href="#top"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[#0F5DBB]/40 hover:text-[#0F5DBB]"
            >
              <span>Inspect 3D lineup above</span>
              <ArrowUpRight className="h-4 w-4 text-[#0F5DBB]" />
            </a>
          </div>

          {/* Active Model Spotlight Card (Clean Hairline Spec Table, No Nested Boxes) */}
          <div className="relative rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_22px_54px_-24px_rgba(15,35,85,0.14)] sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
              <div>
                <p className="text-xs font-medium text-[#0F5DBB]">
                  Selected in 3D Stage · {activeSlide.sub}
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                  {activeSlide.title}
                </h3>
              </div>
              <span className="tabular-nums text-xl font-bold text-slate-900">
                {activeSlide.priceLabel}
              </span>
            </div>

            <div className="my-5 flex h-60 items-center justify-center rounded-2xl bg-[#F4F8FF] p-5">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                referrerPolicy="no-referrer"
                className="cf-product-img h-full w-auto object-contain"
              />
            </div>

            <dl className="divide-y divide-slate-200/75 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-500">Series</dt>
                <dd className="font-semibold text-slate-900">{activeSlide.sub}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-500">Highlights</dt>
                <dd className="text-right font-semibold text-slate-900">
                  {activeSlide.spec}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-500">Installment Plan</dt>
                <dd className="tabular-nums font-semibold text-[#0F5DBB]">
                  {activeSlide.monthly} · {activeSlide.downpayment}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-500">Availability</dt>
                <dd className="font-medium text-emerald-700">
                  {activeSlide.deliveryNote}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
              <button
                type="button"
                onClick={() => handleAdd(activeSlide)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F5DBB] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(15,93,187,0.45)] transition hover:bg-[#0B4B98] cursor-pointer"
              >
                {addedId === activeSlide.id ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add {activeSlide.shortRail}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setInspectTilt({ rx: 4, ry: -8 });
                  setInspectZoom(1);
                  setInspectOpen(true);
                }}
                className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-[#0F5DBB]/40 hover:text-[#0F5DBB] cursor-pointer"
              >
                <Maximize2 className="h-4 w-4 text-[#0F5DBB]" />
                <span>3D View</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* E-Commerce Shop Grid */}
      <section id="schedule" className="relative w-full scroll-mt-[76px] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#0F5DBB]">
                Shop Waters Lineup
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Models built for every space
              </h2>
            </div>
            <a
              href="#top"
              className="text-sm font-semibold text-[#0F5DBB] transition hover:underline"
            >
              Back to 3D stage →
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {WATERS_PRODUCTS.map((slide, idx) => {
              const selected = idx === active;
              const isAdded = addedId === slide.id;
              return (
                <div
                  key={slide.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-1 ${
                    selected
                      ? 'border-[#0F5DBB]/55 shadow-[0_18px_40px_-20px_rgba(15,93,187,0.28)] ring-1 ring-[#0F5DBB]/15'
                      : 'border-slate-200/85 shadow-[0_10px_28px_-20px_rgba(15,35,85,0.12)] hover:border-[#0F5DBB]/35'
                  }`}
                >
                  <div className="relative flex h-64 w-full items-center justify-center bg-[#F4F8FF] p-5">
                    <button
                      type="button"
                      onClick={() => {
                        selectModel(idx);
                        document
                          .getElementById('top')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      aria-label={`Preview ${slide.title} in 3D`}
                      className="flex h-full w-full items-center justify-center cursor-pointer"
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        referrerPolicy="no-referrer"
                        className="cf-product-img h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        selectModel(idx);
                        setInspectTilt({ rx: 4, ry: -8 });
                        setInspectZoom(1);
                        setInspectOpen(true);
                      }}
                      aria-label={`Zoom ${slide.title} in 3D`}
                      className="absolute right-3 top-3 inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200/90 bg-white/90 px-2.5 text-[11px] font-semibold text-slate-700 opacity-0 shadow-sm backdrop-blur transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#0F5DBB]/40 hover:text-[#0F5DBB] cursor-pointer"
                    >
                      <Maximize2 className="h-3 w-3 text-[#0F5DBB]" />
                      <span>3D</span>
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#0F5DBB]">
                          {slide.sub}
                        </span>
                        <span className="tabular-nums text-[15px] font-bold text-slate-900">
                          {slide.priceLabel}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold tracking-tight text-slate-900">
                        {slide.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {slide.spec}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/75 pt-3.5">
                      <span className="tabular-nums text-xs font-semibold text-[#0F5DBB]">
                        {slide.monthly}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAdd(slide)}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#0F5DBB] text-white hover:bg-[#0B4B98]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light CTA Section */}
      <section
        id="inquiries"
        className="relative w-full scroll-mt-[76px] overflow-hidden border-t border-slate-200/75 bg-gradient-to-b from-[#EEF5FF] to-[#E4EFFF] py-20"
      >
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-900 sm:text-5xl">
            Bring clean mineral water home today.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-[1.68] text-slate-600">
            Start with our flagship BMP 1000 Noah+ or choose the capacity that fits your household—with straightforward monthly installments.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => handleAdd(activeSlide)}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0F5DBB] px-7 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(15,93,187,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0B4B98] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Order {activeSlide.title}</span>
            </button>
            <a
              href="#showcase"
              className="inline-flex h-12 items-center rounded-xl border border-slate-300/90 bg-white px-7 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[#0F5DBB]/40 hover:text-[#0F5DBB]"
            >
              Compare Specifications
            </a>
          </div>
        </div>
      </section>

      {/* Footer matching Navbar Waters Philippines Brand */}
      <footer className="relative w-full border-t border-slate-200/90 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/image_b79e76a7.png"
              alt="Waters Philippines"
              className="h-8 w-auto object-contain"
            />
          </div>

          <p className="text-xs text-slate-500">
            © 2026 Waters Philippines · Bio-Mineral Pot Noah Series.
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold text-[#0F5DBB]">
            <a href="#hero-3d-showcase-section" className="hover:underline">
              3D Showcase
            </a>
            <a href="#features" className="hover:underline">
              Filtration
            </a>
            <a href="#schedule" className="hover:underline">
              Shop Models
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive 3D Studio Zoom & Hotspot Inspector Modal */}
      {inspectOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`3D Studio Inspector for ${activeSlide.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md"
        >
          <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl md:flex-row">
            {/* Left Interactive 3D Canvas */}
            <div
              className="relative flex min-h-[340px] flex-1 cursor-grab items-center justify-center overflow-hidden bg-gradient-to-b from-[#F9FCFF] via-white to-[#EAF2FF] p-8 active:cursor-grabbing"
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
              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#0F5DBB]/20 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0F5DBB] shadow-sm">
                <RotateCw className="h-3 w-3" />
                <span>Drag to tilt 3D · Zoom {inspectZoom.toFixed(1)}x</span>
              </div>

              <div
                className="relative flex h-72 w-72 items-center justify-center transition-transform duration-150 ease-out sm:h-80 sm:w-80"
                style={{
                  transform: `perspective(1000px) rotateX(${inspectTilt.rx}deg) rotateY(${inspectTilt.ry}deg) scale(${inspectZoom})`,
                }}
              >
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  draggable={false}
                  className="cf-product-img h-full w-auto object-contain"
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
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-1"
                    >
                      <span
                        className={`block h-4 w-4 rounded-full border-2 border-white shadow-md transition-transform ${
                          isSelected
                            ? 'scale-125 bg-[#0F5DBB]'
                            : 'bg-sky-500 hover:scale-110'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 p-1 shadow-md backdrop-blur">
                <button
                  type="button"
                  onClick={() =>
                    setInspectZoom((z) =>
                      Math.max(1, Number((z - 0.25).toFixed(2)))
                    )
                  }
                  aria-label="Zoom out"
                  className="rounded-full p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInspectTilt({ rx: 4, ry: -8 });
                    setInspectZoom(1);
                  }}
                  className="rounded-full px-2.5 py-1 text-xs font-semibold text-[#1E2A78] hover:bg-slate-100 cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInspectZoom((z) =>
                      Math.min(2, Number((z + 0.25).toFixed(2)))
                    )
                  }
                  aria-label="Zoom in"
                  className="rounded-full p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Product Details + Hotspots */}
            <div className="flex w-full flex-col justify-between border-t border-slate-200 bg-white p-6 md:w-80 md:border-l md:border-t-0">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F5DBB]">
                      {activeSlide.sub}
                    </p>
                    <h3 className="font-grotesk mt-0.5 text-2xl font-bold text-[#1E2A78]">
                      {activeSlide.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectOpen(false)}
                    aria-label="Close 3D inspector"
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="tabular-nums font-grotesk text-2xl font-bold text-[#1E2A78]">
                    {activeSlide.priceLabel}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#0F5DBB]">
                    or {activeSlide.monthly}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Component Breakdown
                  </p>
                  {activeSlide.hotspots.map((hs) => {
                    const isSelected = activeHotspot.id === hs.id;
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(hs.id)}
                        className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-[#0F5DBB]/40 bg-sky-50/70'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className="text-xs font-bold text-[#1E2A78]">
                          {hs.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {hs.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart?.(activeSlide);
                    setInspectOpen(false);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F5DBB] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0B4B98] cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart · {activeSlide.priceLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
