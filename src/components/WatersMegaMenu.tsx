import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

import type { ShopCategory } from '../data/products';
import { STUDIO_EASE } from '../utils/motion';

interface WatersMegaMenuProps {
  onClose: () => void;
  onScrollToSection: (sectionId: string) => void;
  onSelectCategory: (category: ShopCategory) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  prefersReducedMotion: boolean | null;
}

interface MegaMenuItem {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  active?: boolean;
  onSelect: () => void;
}

interface StudioMegaMenuShellProps {
  ariaLabel: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  prefersReducedMotion: boolean | null;
  children: ReactNode;
}

function StudioMegaMenuShell({
  ariaLabel,
  onMouseEnter,
  onMouseLeave,
  prefersReducedMotion,
  children,
}: StudioMegaMenuShellProps) {
  return (
    <motion.div
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -4 }
      }
      animate={{ opacity: 1, y: 0 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -3 }
      }
      transition={{ duration: prefersReducedMotion ? 0 : 0.14, ease: STUDIO_EASE }}
      className="absolute inset-x-0 top-full z-50 overflow-hidden border-b border-slate-200/85 bg-white/97 shadow-[0_28px_72px_-20px_rgba(11,35,85,0.2)] backdrop-blur-lg will-change-[transform,opacity] dark:border-white/12 dark:bg-[#070B13]/97 dark:shadow-[0_32px_84px_-18px_rgba(0,0,0,0.92)]"
    >
      {/* Subtle Higgsfield-AI Studio Light Beams & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-80 w-72 -rotate-18 bg-gradient-to-b from-sky-200/25 via-sky-100/10 to-transparent blur-lg dark:from-sky-400/10 dark:via-sky-500/4" />
        <div className="absolute left-1/3 -top-28 h-96 w-64 -rotate-18 bg-gradient-to-b from-slate-200/35 via-sky-100/10 to-transparent blur-xl dark:from-white/[0.04] dark:via-sky-400/[0.03]" />
        <div className="absolute right-12 -top-24 h-80 w-72 -rotate-18 bg-gradient-to-b from-sky-200/20 via-transparent to-transparent blur-lg dark:from-cyan-400/8" />
        <div className="grid-tex absolute inset-0 opacity-20 dark:opacity-30" />
      </div>

      {/* Top Specular Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0B4DA2]/30 to-transparent dark:via-sky-400/40"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        {children}
      </div>

      {/* Bottom Studio Accent Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent dark:via-cyan-400/35"
      />
    </motion.div>
  );
}

interface StudioMegaMenuCardProps {
  item: MegaMenuItem;
  index: number;
  prefersReducedMotion: boolean | null;
}

function StudioMegaMenuCard({
  item,
  index: _index,
  prefersReducedMotion: _prefersReducedMotion,
}: StudioMegaMenuCardProps) {
  return (
    <button
      type="button"
      onClick={item.onSelect}
      aria-current={item.active ? 'page' : undefined}
      className={`group relative flex items-start gap-4 rounded-2xl border p-3.5 text-left transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-[#0B4DA2] dark:focus-visible:outline-sky-400 cursor-pointer ${
        item.active
          ? 'border-[#0B4DA2]/30 bg-sky-50/80 shadow-[0_14px_34px_-22px_rgba(11,77,162,0.24)] dark:border-sky-400/35 dark:bg-sky-400/10'
          : 'border-transparent hover:border-slate-200/90 hover:bg-slate-50/95 hover:shadow-[0_14px_34px_-22px_rgba(11,77,162,0.24)] dark:hover:border-white/12 dark:hover:bg-white/[0.05] dark:hover:shadow-[0_18px_40px_-20px_rgba(56,189,248,0.28)]'
      }`}
    >
      {/* Line-Art Studio Icon Plate */}
      <div
        className={`relative flex h-15 w-15 shrink-0 items-center justify-center rounded-2xl border transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
          item.active
            ? 'border-[#0B4DA2]/40 bg-sky-50/70 text-[#0B4DA2] shadow-[0_12px_26px_-14px_rgba(11,77,162,0.32)] dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-300'
            : 'border-slate-200/80 bg-white text-slate-900 shadow-[0_6px_18px_-12px_rgba(15,35,85,0.16)] group-hover:border-[#0B4DA2]/40 group-hover:bg-sky-50/60 group-hover:text-[#0B4DA2] group-hover:shadow-[0_12px_26px_-14px_rgba(11,77,162,0.32)] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-100 dark:shadow-none dark:group-hover:border-sky-400/45 dark:group-hover:bg-sky-400/12 dark:group-hover:text-sky-300'
        }`}
      >
        {item.icon}
      </div>

      {/* Copy Block */}
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3
            className={`text-[15.5px] font-bold tracking-[-0.015em] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              item.active
                ? 'text-[#0B4DA2] dark:text-sky-300'
                : 'text-slate-950 group-hover:text-[#0B4DA2] dark:text-white dark:group-hover:text-sky-300'
            }`}
          >
            {item.title}
          </h3>
          <ArrowUpRight
            className={`h-3.5 w-3.5 shrink-0 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] text-[#0B4DA2] dark:text-sky-400 ${
              item.active
                ? 'translate-x-0 opacity-100'
                : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
            }`}
            aria-hidden="true"
          />
        </div>
        <p className="mt-1 text-[12.5px] leading-[1.52] text-slate-600 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-300">
          {item.description}
        </p>
      </div>
    </button>
  );
}

function TableTopIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Top Dome & Lid */}
      <path d="M18 22 C18 12, 23 8, 32 8 C41 8, 46 12, 46 22" />
      <path d="M16 22 H48" />
      <path d="M26 8.5 H38" />
      {/* Upper Mineral Band */}
      <rect x="17" y="22" width="30" height="7" rx="1.5" />
      <line x1="25" y1="25.5" x2="39" y2="25.5" />
      {/* Lower Tank & Spigot */}
      <path d="M17 29 V48 C17 51, 20 53, 32 53 C44 53, 47 51, 47 48 V29" />
      <rect x="28" y="34" width="8" height="10" rx="1.5" />
      <path d="M32 34 V31 M30 31 H34" />
      <circle cx="32" cy="40" r="1.4" />
      {/* Beveled Base */}
      <path d="M16 53 H48 L46 56.5 H18 Z" />
    </svg>
  );
}

function PortableJugIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Pitcher Rim & Pour Spout */}
      <path d="M12 18 L20 14 H44 L40 20 H18 Z" />
      {/* Jug Body */}
      <path d="M17 20 L19 50 C19 53, 24 55, 31 55 C38 55, 42 53, 43 50 L45 20" />
      {/* Ergonomic Handle */}
      <path d="M44.5 18 C52 18, 54 24, 51.5 34 L48 45 C47 47, 45 47, 43.5 46" />
      <path d="M44 22 C49 22, 50 26, 48.5 34 L45.5 43" />
      {/* Internal Filter Column */}
      <rect x="26" y="21" width="10" height="22" rx="2.5" />
      <path d="M22 33 C25 32, 37 32, 41 33" />
      <path d="M21 53.5 H41" />
    </svg>
  );
}

function DispenserIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Top Reservoir Dome */}
      <path d="M22 19 V12 C22 8.5, 25.5 7, 32 7 C38.5 7, 42 8.5, 42 12 V19" />
      <path d="M20 19 H44" />
      {/* Main Standing Tower */}
      <rect x="19" y="19" width="26" height="37" rx="2.5" />
      <line x1="19" y1="26" x2="45" y2="26" />
      <line x1="19" y1="32" x2="45" y2="32" />
      {/* Control Indicators */}
      <line x1="25" y1="22.5" x2="39" y2="22.5" />
      <line x1="25" y1="29" x2="34" y2="29" />
      <circle cx="40" cy="29" r="1" />
      {/* Hot & Cold Alcoves */}
      <rect x="23" y="38" width="7" height="12" rx="1" />
      <rect x="34" y="38" width="7" height="12" rx="1" />
      <line x1="26.5" y1="38" x2="26.5" y2="42" />
      <line x1="37.5" y1="38" x2="37.5" y2="42" />
    </svg>
  );
}

function ReplacementFilterIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Top Stepped Cap */}
      <ellipse cx="32" cy="14" rx="14" ry="4" />
      <path d="M18 14 V18 C18 20.2, 24.3 22, 32 22 C39.7 22, 46 20.2, 46 18 V14" />
      <ellipse cx="32" cy="13.5" rx="9" ry="2.2" />
      {/* Cartridge Cup Body */}
      <path d="M19.5 19.5 L21.5 48 C21.8 51.2, 26.4 53.5, 32 53.5 C37.6 53.5, 42.2 51.2, 42.5 48 L44.5 19.5" />
      {/* Internal Mineral Media Layers */}
      <path d="M20.3 30 C23.5 32, 40.5 32, 43.7 30" />
      <path d="M20.9 38 C24 40, 40 40, 43.1 38" />
      <path d="M21.3 44.5 C24.5 46.2, 39.5 46.2, 42.7 44.5" />
    </svg>
  );
}

function ReplacementPartsIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Threaded Valve Stem */}
      <path d="M10 27 H26 V35 H10 Z" />
      <line x1="14" y1="27" x2="14" y2="35" />
      <line x1="18" y1="27" x2="18" y2="35" />
      <line x1="22" y1="27" x2="22" y2="35" />
      {/* Collar Ring */}
      <rect x="26" y="23" width="5" height="16" rx="1.5" />
      {/* Angled Valve Body & Lever */}
      <path d="M31 24 L48 16 C51 15, 54 17, 53 20 L48 39 C47 42, 43 44, 39 44 H31 Z" />
      <circle cx="38" cy="31" r="4.5" />
      <path d="M35 31 L44 26" />
      {/* Spout Base */}
      <path d="M28 44 H42 L40 50 H30 Z" />
    </svg>
  );
}

function ServiceMaintenanceIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Compact Purifier Silhouette */}
      <path d="M13 20 V15 C13 12, 16 11, 21 11 C26 11, 29 12, 29 15 V20" />
      <rect x="11" y="20" width="20" height="31" rx="2" />
      <line x1="11" y1="27" x2="31" y2="27" />
      <line x1="11" y1="34" x2="31" y2="34" />
      <rect x="15" y="40" width="4.5" height="7" rx="0.8" />
      <rect x="22.5" y="40" width="4.5" height="7" rx="0.8" />
      {/* Cleaning Brush & Bubbles */}
      <path d="M40 31 L52 17 C53 16, 55 17.5, 54 19 L43 33 Z" />
      <path d="M33 36 L39 29 L45 35 L39 42 Z" />
      <circle cx="48" cy="40" r="3" />
      <circle cx="41" cy="47" r="2.2" />
      <circle cx="51" cy="48" r="1.6" />
    </svg>
  );
}

function DetoxIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Noah Detox Console Shell */}
      <rect x="9" y="16" width="46" height="32" rx="6" />
      <rect x="13" y="20" width="38" height="24" rx="3.5" />
      {/* Left Digital Readout */}
      <rect x="16" y="23" width="19" height="18" rx="1.5" />
      <line x1="18.5" y1="27" x2="27" y2="27" />
      <line x1="18.5" y1="31.5" x2="27" y2="31.5" />
      <line x1="18.5" y1="36" x2="27" y2="36" />
      <circle cx="31.5" cy="27.5" r="1.6" />
      <path d="M31.5 30 V36 M29.5 32.5 H33.5" />
      {/* Right Mode & Control Buttons */}
      <circle cx="41" cy="27" r="2.2" />
      <circle cx="47" cy="27" r="2.2" />
      <rect x="38.5" y="33" width="10.5" height="5" rx="2.5" />
    </svg>
  );
}

function CleaningToolsIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Upright Steam Cleaner Shaft & Grip */}
      <path d="M35 12 H39 L37 36" />
      <path d="M32 14 C32 11.5, 36 10, 39 10" />
      {/* Mid Tank Unit */}
      <path d="M27 26 C24 26, 22 29, 22 33 V39 C22 41, 25 42, 28 42 H36 L38 30 Z" />
      {/* Steam Nozzle Base */}
      <path d="M24 52 H44 L41 46 H28 Z" />
      <line x1="36" y1="42" x2="36" y2="46" />
      {/* Flexible Steam Hose & Wisps */}
      <path d="M22 33 C17 33, 15 38, 19 42" />
      <path d="M44 17 C45.5 14, 44 12, 45.5 9" />
      <path d="M48 20 C49.5 17, 48 15, 49.5 12" />
    </svg>
  );
}

function ComboProductsIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Table Top Purifier (Left) */}
      <path d="M12 22 C12 14, 16 11, 23 11 C30 11, 34 14, 34 22" />
      <line x1="11" y1="22" x2="35" y2="22" />
      <rect x="11.5" y="22" width="23" height="5.5" rx="1" />
      <path d="M11.5 27.5 V45 C11.5 47.5, 14 49, 23 49 C28.5 49, 31 48.3, 33 47" />
      <rect x="20" y="31" width="6" height="9" rx="1.2" />
      <line x1="11" y1="50" x2="32" y2="50" />
      {/* Paired Detox Unit (Right Foreground) */}
      <rect x="33" y="34" width="22" height="16" rx="3" fill="currentColor" fillOpacity="0.06" />
      <rect x="33" y="34" width="22" height="16" rx="3" />
      <rect x="36" y="37" width="9" height="9" rx="1" />
      <circle cx="49" cy="39.5" r="1.4" />
      <line x1="47.5" y1="44" x2="51" y2="44" />
    </svg>
  );
}

export function WatersMegaMenu({
  onClose,
  onScrollToSection,
  onSelectCategory,
  onMouseEnter,
  onMouseLeave,
  prefersReducedMotion,
}: WatersMegaMenuProps) {
  const openShopCategory = (category: ShopCategory) => {
    onClose();
    onSelectCategory(category);
  };

  const categories: MegaMenuItem[] = [
    {
      id: 'table-top',
      title: 'Table Top',
      description:
        'Compact and elegant, perfect for homes and offices that need pure, mineralized water within reach.',
      icon: <TableTopIcon />,
      onSelect: () => openShopCategory('Table Top'),
    },
    {
      id: 'replacement-filters',
      title: 'Replacement Filters',
      description:
        'Easy-to-install filters that keep your water pure, fresh, and healthy year-round.',
      icon: <ReplacementFilterIcon />,
      onSelect: () => openShopCategory('Replacement Filters'),
    },
    {
      id: 'detox',
      title: 'Detox',
      description:
        'Flush out toxins naturally with our Detox Machine — rejuvenate your body and restore balance through ionic cleansing.',
      icon: <DetoxIcon />,
      onSelect: () => openShopCategory('Detox'),
    },
    {
      id: 'portable-jugs',
      title: 'Portable Jugs',
      description:
        'Lightweight and travel-ready, providing clean and safe water anywhere you go.',
      icon: <PortableJugIcon />,
      onSelect: () => openShopCategory('Portable Jugs'),
    },
    {
      id: 'replacement-parts',
      title: 'Replacement Parts',
      description:
        'Genuine Waters parts designed to maintain peak performance and long-term reliability.',
      icon: <ReplacementPartsIcon />,
      onSelect: () => openShopCategory('Replacement Parts'),
    },
    {
      id: 'cleaning-tools',
      title: 'Cleaning Tools',
      description:
        'Deep clean and sanitize every corner of your home using the power of steam — no harsh chemicals, just pure cleanliness.',
      icon: <CleaningToolsIcon />,
      onSelect: () => openShopCategory('Cleaning Tools'),
    },
    {
      id: 'dispensers',
      title: 'Dispensers',
      description:
        'Instant access to purified hot or cold water for every need, from coffee to refreshment.',
      icon: <DispenserIcon />,
      onSelect: () => openShopCategory('Dispensers'),
    },
    {
      id: 'service-maintenance',
      title: 'Service and Maintenance',
      description:
        'Professional cleaning and care service to ensure your purifier runs like new.',
      icon: <ServiceMaintenanceIcon />,
      onSelect: () => onScrollToSection('lifetime-features'),
    },
    {
      id: 'combo-products',
      title: 'Combo Products',
      description:
        'Professional cleaning keeps your purifier running like new. Experience total wellness with our combo sets.',
      icon: <ComboProductsIcon />,
      onSelect: () => openShopCategory('Combo Products'),
    },
  ];

  return (
    <StudioMegaMenuShell
      ariaLabel="Waters Products catalog menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      prefersReducedMotion={prefersReducedMotion}
    >
      {/* 3x3 Product & Wellness Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-3 lg:gap-x-8 lg:gap-y-3">
        {categories.map((item, idx) => (
          <StudioMegaMenuCard
            key={item.id}
            item={item}
            index={idx}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </StudioMegaMenuShell>
  );
}

