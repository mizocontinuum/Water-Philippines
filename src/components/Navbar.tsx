import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Banknote,
  ChevronDown,
  FileText,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Sparkles,
  Sun,
  TrendingUp,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { WatersMegaMenu } from './WatersMegaMenu';
import type { ShopCategory } from '../data/products';
import {
  dropdownMotionProps,
  mobileDrawerMotionProps,
  studioTapProps,
  tabIndicatorTransition,
} from '../utils/motion';
import { smoothScrollToSection } from '../utils/scroll';

interface NavbarProps {
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  bagCount: number;
  isSignedIn: boolean;
  memberName: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activePage?: 'home' | 'shop' | 'credit' | 'cash' | 'registration' | 'stories' | 'earning' | 'why-join' | 'contact';
  onNavigateHomeSection?: (sectionId: string) => void;
  onNavigateShop?: (category?: ShopCategory) => void;
  onNavigateCredit?: () => void;
  onNavigateCash?: () => void;
  onNavigateRegistration?: () => void;
  onNavigateStories?: () => void;
  onNavigateEarning?: () => void;
  onNavigateWhyJoin?: () => void;
  onNavigateContact?: () => void;
}

type DropdownKey = 'products' | 'application' | 'company' | null;
type NavSlotKey = 'home' | 'products' | 'shop' | 'application' | 'company' | null;

const HEADER_HOVER_CLASS =
  'transition-[transform,background-color,border-color,color,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]';

export function Navbar({
  onOpenAccount,
  onOpenCart,
  onOpenSearch,
  bagCount,
  isSignedIn,
  memberName,
  theme,
  onToggleTheme,
  activePage = 'home',
  onNavigateHomeSection,
  onNavigateShop,
  onNavigateCredit,
  onNavigateCash,
  onNavigateRegistration,
  onNavigateStories,
  onNavigateEarning,
  onNavigateWhyJoin,
  onNavigateContact,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [hoveredNav, setHoveredNav] = useState<NavSlotKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
    animate: false,
  });
  const headerRef = useRef<HTMLElement | null>(null);
  const desktopNavRef = useRef<HTMLElement | null>(null);
  const navSlotRefs = useRef<Record<Exclude<NavSlotKey, null>, HTMLElement | null>>({
    home: null,
    products: null,
    shop: null,
    application: null,
    company: null,
  });
  const hasMeasuredRef = useRef(false);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeNavKey: NavSlotKey =
    openDropdown === 'products'
      ? 'products'
      : openDropdown === 'application'
        ? 'application'
        : openDropdown === 'company'
          ? 'company'
          : activePage === 'home'
            ? 'home'
            : activePage === 'shop'
              ? 'shop'
              : activePage === 'credit' || activePage === 'cash'
                ? 'application'
                : activePage === 'registration' ||
                    activePage === 'stories' ||
                    activePage === 'earning' ||
                    activePage === 'why-join'
                  ? 'company'
                  : null;

  const highlightedNavKey: NavSlotKey = hoveredNav ?? activeNavKey;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 34,
    restDelta: 0.0005,
  });

  const measureIndicator = useCallback(
    (targetKey: NavSlotKey) => {
      if (!targetKey) {
        setIndicator((prev) =>
          prev.visible ? { ...prev, visible: false, animate: !prefersReducedMotion } : prev
        );
        return;
      }

      const el = navSlotRefs.current[targetKey];
      const nav = desktopNavRef.current;
      if (!el || !nav) return;

      let offsetLeft = 0;
      let cursor: HTMLElement | null = el;
      while (cursor && cursor !== nav) {
        offsetLeft += cursor.offsetLeft;
        cursor = cursor.offsetParent as HTMLElement | null;
      }
      const elWidth = el.offsetWidth;
      if (elWidth === 0) return;

      const horizontalPad = 12;
      const left = offsetLeft + horizontalPad;
      const width = Math.max(0, elWidth - horizontalPad * 2);

      setIndicator((prev) => {
        const shouldAnimate =
          hasMeasuredRef.current && prev.visible && !prefersReducedMotion;
        hasMeasuredRef.current = true;
        return {
          left,
          width,
          visible: true,
          animate: shouldAnimate,
        };
      });
    },
    [prefersReducedMotion]
  );

  useLayoutEffect(() => {
    measureIndicator(highlightedNavKey);
  }, [highlightedNavKey, measureIndicator]);

  useEffect(() => {
    const nav = desktopNavRef.current;
    const handleResize = () => measureIndicator(highlightedNavKey);
    window.addEventListener('resize', handleResize);

    let observer: ResizeObserver | null = null;
    if (nav && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(handleResize);
      observer.observe(nav);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureIndicator(highlightedNavKey);
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
  }, [highlightedNavKey, measureIndicator]);

  const clearHoverTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const openDropdownOnHover = (key: Exclude<DropdownKey, null>) => {
    clearHoverTimer();
    setMobileMenuOpen(false);
    setOpenDropdown(key);
  };

  const scheduleDropdownClose = (key: Exclude<DropdownKey, null>) => {
    clearHoverTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setOpenDropdown((prev) => (prev === key ? null : prev));
    }, 45);
  };

  const closeDropdownImmediately = () => {
    clearHoverTimer();
    setOpenDropdown(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearHoverTimer();
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        clearHoverTimer();
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      clearHoverTimer();
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateHomeSection) {
      onNavigateHomeSection(sectionId);
    } else {
      smoothScrollToSection(sectionId);
    }
  };

  const openShop = (category: ShopCategory = 'All Products') => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateShop) {
      onNavigateShop(category);
    } else {
      smoothScrollToSection('hero-3d-showcase-section');
    }
  };

  const openCredit = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateCredit) {
      onNavigateCredit();
    } else {
      smoothScrollToSection('inquiries');
    }
  };

  const openCashForm = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateCash) {
      onNavigateCash();
    }
  };

  const openRegistration = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateRegistration) {
      onNavigateRegistration();
    }
  };

  const openStories = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateStories) {
      onNavigateStories();
    }
  };

  const openEarning = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateEarning) {
      onNavigateEarning();
    }
  };

  const openWhyJoin = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateWhyJoin) {
      onNavigateWhyJoin();
    }
  };

  const openContact = () => {
    clearHoverTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onNavigateContact) {
      onNavigateContact();
    } else {
      scrollToSection('inquiries');
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/92 text-slate-800 backdrop-blur-md shadow-[0_1px_0_rgba(15,35,85,0.04),0_12px_32px_-16px_rgba(15,35,85,0.08)] dark:border-white/[0.08] dark:bg-[#05070C]/88 dark:text-slate-200 dark:shadow-[0_14px_40px_-18px_rgba(0,0,0,0.88)]"
      >
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#0B4DA2] via-sky-400 to-cyan-300 opacity-85"
          />
        )}
        <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-6 sm:px-6 lg:h-[76px] lg:gap-8 lg:px-8">
          {/* Zone 1: Brand Mark */}
          <a
            href="#top"
            onMouseEnter={() => {
              setHoveredNav(null);
              closeDropdownImmediately();
            }}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
            aria-label="Waters Philippines Home"
            className={`flex shrink-0 items-center whitespace-nowrap rounded-xl border border-slate-200/60 bg-white px-2.5 py-1.5 shadow-[0_2px_8px_-4px_rgba(15,35,85,0.12)] ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:border-[#0B4DA2]/35 hover:shadow-[0_8px_20px_-8px_rgba(11,77,162,0.25)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#0B4DA2] dark:border-white/15 dark:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] dark:hover:border-sky-400/45 dark:focus-visible:outline-sky-400`}
          >
            <img
              src="/assets/aistudio/image_b79e76a7.png"
              alt="Waters Philippines"
              referrerPolicy="no-referrer"
              className="h-6.5 w-auto object-contain sm:h-7.5 lg:h-8"
            />
          </a>

          {/* Zone 2: Desktop Primary Navigation */}
          <nav
            ref={desktopNavRef}
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredNav(null)}
            className="relative hidden h-full items-center gap-0.5 lg:flex xl:gap-1"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0) scaleX(${indicator.width})`,
                opacity: indicator.visible ? 1 : 0,
              }}
              className={`pointer-events-none absolute bottom-[21px] left-0 h-[2px] w-[1px] origin-left bg-gradient-to-r from-[#0B4DA2] via-[#1369D1] to-sky-400 shadow-[0_2px_8px_rgba(11,77,162,0.32)] will-change-transform dark:from-sky-400 dark:via-cyan-300 dark:to-sky-400 dark:shadow-[0_2px_10px_rgba(56,189,248,0.48)] ${
                indicator.animate
                  ? 'transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  : ''
              }`}
            />

            <div
              className="flex h-full items-center"
              onMouseEnter={() => {
                setHoveredNav('home');
                closeDropdownImmediately();
              }}
            >
              <a
                ref={(el) => {
                  navSlotRefs.current.home = el;
                }}
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('top');
                }}
                aria-current={activePage === 'home' ? 'page' : undefined}
                className={`relative inline-flex h-10 items-center rounded-xl px-3 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] ${HEADER_HOVER_CLASS} active:scale-[0.98] ${
                  highlightedNavKey === 'home'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Home</span>
              </a>
            </div>

            {/* Waters Products Hover & Click Mega-Menu Trigger */}
            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => {
                setHoveredNav('products');
                openDropdownOnHover('products');
              }}
              onMouseLeave={() => scheduleDropdownClose('products')}
            >
              <button
                ref={(el) => {
                  navSlotRefs.current.products = el;
                }}
                type="button"
                aria-expanded={openDropdown === 'products'}
                aria-haspopup="true"
                onClick={() => {
                  clearHoverTimer();
                  setOpenDropdown((prev) =>
                    prev === 'products' ? null : 'products'
                  );
                }}
                className={`relative inline-flex h-10 items-center gap-1.5 rounded-xl px-3 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] cursor-pointer ${HEADER_HOVER_CLASS} active:scale-[0.98] ${
                  highlightedNavKey === 'products'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Waters Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-[transform,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openDropdown === 'products'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : highlightedNavKey === 'products'
                        ? 'text-[#0B4DA2] dark:text-sky-400'
                        : 'text-slate-400'
                  }`}
                />
              </button>
            </div>

            <div
              className="flex h-full items-center"
              onMouseEnter={() => {
                setHoveredNav('shop');
                closeDropdownImmediately();
              }}
            >
              <a
                ref={(el) => {
                  navSlotRefs.current.shop = el;
                }}
                href="#shop"
                onClick={(e) => {
                  e.preventDefault();
                  openShop('All Products');
                }}
                aria-current={activePage === 'shop' ? 'page' : undefined}
                className={`relative inline-flex h-10 items-center rounded-xl px-3 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] ${HEADER_HOVER_CLASS} active:scale-[0.98] ${
                  highlightedNavKey === 'shop'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Shop</span>
              </a>
            </div>

            {/* Online Application Forms Dropdown (Hover & Click) */}
            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => {
                setHoveredNav('application');
                openDropdownOnHover('application');
              }}
              onMouseLeave={() => scheduleDropdownClose('application')}
            >
              <button
                ref={(el) => {
                  navSlotRefs.current.application = el;
                }}
                type="button"
                aria-expanded={openDropdown === 'application'}
                aria-haspopup="true"
                onClick={() => {
                  clearHoverTimer();
                  setOpenDropdown((prev) =>
                    prev === 'application' ? null : 'application'
                  );
                }}
                className={`relative inline-flex h-10 items-center gap-1 rounded-xl px-3 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] cursor-pointer ${HEADER_HOVER_CLASS} active:scale-[0.98] ${
                  highlightedNavKey === 'application'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Credit Application</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-[transform,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openDropdown === 'application'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : highlightedNavKey === 'application'
                        ? 'text-[#0B4DA2] dark:text-sky-400'
                        : 'text-slate-400'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'application' && (
                  <motion.div
                    key="nav-dd-application"
                    {...dropdownMotionProps(prefersReducedMotion)}
                    className="absolute left-0 top-full z-50 pt-1"
                  >
                    <div className="relative w-72 overflow-hidden rounded-2xl border border-slate-200/85 bg-white/98 p-2 shadow-[0_24px_48px_-16px_rgba(15,35,85,0.18)] backdrop-blur-lg dark:border-white/12 dark:bg-[#0D121B]/98 dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85)]">
                      <span aria-hidden="true" className="studio-rim-top" />
                      <button
                        type="button"
                        onClick={openCredit}
                        aria-current={activePage === 'credit' ? 'page' : undefined}
                        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${HEADER_HOVER_CLASS} active:scale-[0.985] cursor-pointer ${
                          activePage === 'credit'
                            ? 'bg-sky-50/90 text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        <span
                          className={`grid h-8.5 w-8.5 shrink-0 place-items-center rounded-lg border transition-colors duration-200 ${
                            activePage === 'credit'
                              ? 'border-[#0B4DA2]/30 bg-white text-[#0B4DA2] dark:border-sky-400/35 dark:bg-sky-400/15 dark:text-sky-300'
                              : 'border-slate-200/80 bg-slate-50/80 text-slate-600 group-hover:border-[#0B4DA2]/35 group-hover:bg-white group-hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:group-hover:border-sky-400/35 dark:group-hover:text-sky-300'
                          }`}
                        >
                          <FileText className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13.5px] font-semibold leading-tight">
                            Credit Application
                          </span>
                          <span className="mt-0.5 block text-[11.5px] text-slate-500 dark:text-slate-400">
                            Installment plan &amp; approval form
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#0B4DA2] dark:text-sky-400" />
                      </button>

                      <button
                        type="button"
                        onClick={openCashForm}
                        aria-current={activePage === 'cash' ? 'page' : undefined}
                        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${HEADER_HOVER_CLASS} active:scale-[0.985] cursor-pointer ${
                          activePage === 'cash'
                            ? 'bg-sky-50/90 text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        <span
                          className={`grid h-8.5 w-8.5 shrink-0 place-items-center rounded-lg border transition-colors duration-200 ${
                            activePage === 'cash'
                              ? 'border-[#0B4DA2]/30 bg-white text-[#0B4DA2] dark:border-sky-400/35 dark:bg-sky-400/15 dark:text-sky-300'
                              : 'border-slate-200/80 bg-slate-50/80 text-slate-600 group-hover:border-[#0B4DA2]/35 group-hover:bg-white group-hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:group-hover:border-sky-400/35 dark:group-hover:text-sky-300'
                          }`}
                        >
                          <Banknote className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13.5px] font-semibold leading-tight">
                            Cash Form Online
                          </span>
                          <span className="mt-0.5 block text-[11.5px] text-slate-500 dark:text-slate-400">
                            Direct cash purchase &amp; delivery
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#0B4DA2] dark:text-sky-400" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company Dropdown (Hover & Click) */}
            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => {
                setHoveredNav('company');
                openDropdownOnHover('company');
              }}
              onMouseLeave={() => scheduleDropdownClose('company')}
            >
              <button
                ref={(el) => {
                  navSlotRefs.current.company = el;
                }}
                type="button"
                aria-expanded={openDropdown === 'company'}
                aria-haspopup="true"
                onClick={() => {
                  clearHoverTimer();
                  setOpenDropdown((prev) =>
                    prev === 'company' ? null : 'company'
                  );
                }}
                className={`relative inline-flex h-10 items-center gap-1.5 rounded-xl px-3 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] cursor-pointer ${HEADER_HOVER_CLASS} active:scale-[0.98] ${
                  highlightedNavKey === 'company'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-[transform,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openDropdown === 'company'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : highlightedNavKey === 'company'
                        ? 'text-[#0B4DA2] dark:text-sky-400'
                        : 'text-slate-400'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'company' && (
                  <motion.div
                    key="nav-dd-company"
                    {...dropdownMotionProps(prefersReducedMotion)}
                    className="absolute right-0 top-full z-50 pt-1.5"
                  >
                    <div className="relative w-[460px] overflow-hidden rounded-2xl border border-slate-200/85 bg-white/98 shadow-[0_28px_64px_-18px_rgba(11,35,85,0.22)] backdrop-blur-lg dark:border-white/12 dark:bg-[#080C15]/98 dark:shadow-[0_32px_72px_-16px_rgba(0,0,0,0.9)]">
                      <span aria-hidden="true" className="studio-rim-top" />
                      <div
                        aria-hidden="true"
                        className="grid-tex pointer-events-none absolute inset-0 opacity-[0.14] dark:opacity-[0.22]"
                      />

                      {/* Popover Header */}
                      <div className="relative flex items-center justify-between border-b border-slate-200/75 px-4 py-2.5 dark:border-white/[0.08]">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0B4DA2] dark:text-sky-400">
                          Waters Philippines
                        </span>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Est. 1982 · 44 Years of Wellness
                        </span>
                      </div>

                      {/* 2x2 Architectural Destination Grid */}
                      <div className="relative grid grid-cols-2 gap-2 p-2.5">
                        <button
                          type="button"
                          onClick={openRegistration}
                          aria-current={activePage === 'registration' ? 'page' : undefined}
                          className={`group flex items-start gap-3 rounded-xl border p-3 text-left ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] cursor-pointer ${
                            activePage === 'registration'
                              ? 'border-[#0B4DA2]/30 bg-sky-50/90 text-[#0B4DA2] shadow-[0_10px_24px_-16px_rgba(11,77,162,0.25)] dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-300'
                              : 'border-transparent text-slate-700 hover:border-slate-200/90 hover:bg-slate-50/95 hover:text-[#0B4DA2] hover:shadow-[0_10px_24px_-16px_rgba(11,77,162,0.2)] dark:text-slate-200 dark:hover:border-white/12 dark:hover:bg-white/[0.05] dark:hover:text-white'
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                              activePage === 'registration'
                                ? 'border-[#0B4DA2]/35 bg-white text-[#0B4DA2] dark:border-sky-400/40 dark:bg-sky-400/15 dark:text-sky-300'
                                : 'border-slate-200/80 bg-white text-slate-700 shadow-2xs group-hover:border-[#0B4DA2]/35 group-hover:bg-sky-50/70 group-hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:group-hover:border-sky-400/40 dark:group-hover:bg-sky-400/12 dark:group-hover:text-sky-300'
                            }`}
                          >
                            <UserPlus className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-1">
                              <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em] text-slate-950 transition-colors duration-200 group-hover:text-[#0B4DA2] dark:text-white dark:group-hover:text-sky-300">
                                Member Registration
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#0B4DA2] dark:text-sky-400" />
                            </span>
                            <span className="mt-1 block text-[11.5px] leading-[1.38] text-slate-500 dark:text-slate-400">
                              Join our nationwide wellness community
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={openStories}
                          aria-current={activePage === 'stories' ? 'page' : undefined}
                          className={`group flex items-start gap-3 rounded-xl border p-3 text-left ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] cursor-pointer ${
                            activePage === 'stories'
                              ? 'border-[#0B4DA2]/30 bg-sky-50/90 text-[#0B4DA2] shadow-[0_10px_24px_-16px_rgba(11,77,162,0.25)] dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-300'
                              : 'border-transparent text-slate-700 hover:border-slate-200/90 hover:bg-slate-50/95 hover:text-[#0B4DA2] hover:shadow-[0_10px_24px_-16px_rgba(11,77,162,0.2)] dark:text-slate-200 dark:hover:border-white/12 dark:hover:bg-white/[0.05] dark:hover:text-white'
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                              activePage === 'stories'
                                ? 'border-[#0B4DA2]/35 bg-white text-[#0B4DA2] dark:border-sky-400/40 dark:bg-sky-400/15 dark:text-sky-300'
                                : 'border-slate-200/80 bg-white text-slate-700 shadow-2xs group-hover:border-[#0B4DA2]/35 group-hover:bg-sky-50/70 group-hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:group-hover:border-sky-400/40 dark:group-hover:bg-sky-400/12 dark:group-hover:text-sky-300'
                            }`}
                          >
                            <Award className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-1">
                              <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em] text-slate-950 transition-colors duration-200 group-hover:text-[#0B4DA2] dark:text-white dark:group-hover:text-sky-300">
                                Success Stories
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#0B4DA2] dark:text-sky-400" />
                            </span>
                            <span className="mt-1 block text-[11.5px] leading-[1.38] text-slate-500 dark:text-slate-400">
                              Verified leaders &amp; family stories
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={openEarning}
                          aria-current={activePage === 'earning' ? 'page' : undefined}
                          className={`group flex items-start gap-3 rounded-xl border p-3 text-left ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] cursor-pointer ${
                            activePage === 'earning'
                              ? 'border-[#0B4DA2]/30 bg-sky-50/90 text-[#0B4DA2] shadow-[0_10px_24px_-16px_rgba(11,77,162,0.25)] dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-300'
                              : 'border-transparent text-slate-700 hover:border-slate-200/90 hover:bg-slate-50/95 hover:text-[#0B4DA2] hover:shadow-[0_10px_24px_-16px_rgba(11,77,162,0.2)] dark:text-slate-200 dark:hover:border-white/12 dark:hover:bg-white/[0.05] dark:hover:text-white'
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                              activePage === 'earning'
                                ? 'border-[#0B4DA2]/35 bg-white text-[#0B4DA2] dark:border-sky-400/40 dark:bg-sky-400/15 dark:text-sky-300'
                                : 'border-slate-200/80 bg-white text-slate-700 shadow-2xs group-hover:border-[#0B4DA2]/35 group-hover:bg-sky-50/70 group-hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:group-hover:border-sky-400/40 dark:group-hover:bg-sky-400/12 dark:group-hover:text-sky-300'
                            }`}
                          >
                            <TrendingUp className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-1">
                              <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em] text-slate-950 transition-colors duration-200 group-hover:text-[#0B4DA2] dark:text-white dark:group-hover:text-sky-300">
                                Earning Opportunity
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#0B4DA2] dark:text-sky-400" />
                            </span>
                            <span className="mt-1 block text-[11.5px] leading-[1.38] text-slate-500 dark:text-slate-400">
                              Income pathways &amp; business support
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={openWhyJoin}
                          aria-current={activePage === 'why-join' ? 'page' : undefined}
                          className={`group flex items-start gap-3 rounded-xl border p-3 text-left ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] cursor-pointer ${
                            activePage === 'why-join'
                              ? 'border-[#0B4DA2]/30 bg-sky-50/90 text-[#0B4DA2] shadow-[0_10px_24px_-16px_rgba(11,77,162,0.25)] dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-300'
                              : 'border-transparent text-slate-700 hover:border-slate-200/90 hover:bg-slate-50/95 hover:text-[#0B4DA2] hover:shadow-[0_10px_24px_-16px_rgba(11,77,162,0.2)] dark:text-slate-200 dark:hover:border-white/12 dark:hover:bg-white/[0.05] dark:hover:text-white'
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-[transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                              activePage === 'why-join'
                                ? 'border-[#0B4DA2]/35 bg-white text-[#0B4DA2] dark:border-sky-400/40 dark:bg-sky-400/15 dark:text-sky-300'
                                : 'border-slate-200/80 bg-white text-slate-700 shadow-2xs group-hover:border-[#0B4DA2]/35 group-hover:bg-sky-50/70 group-hover:text-[#0B4DA2] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:group-hover:border-sky-400/40 dark:group-hover:bg-sky-400/12 dark:group-hover:text-sky-300'
                            }`}
                          >
                            <Sparkles className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-1">
                              <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em] text-slate-950 transition-colors duration-200 group-hover:text-[#0B4DA2] dark:text-white dark:group-hover:text-sky-300">
                                Why Join WatersPH
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#0B4DA2] dark:text-sky-400" />
                            </span>
                            <span className="mt-1 block text-[11.5px] leading-[1.38] text-slate-500 dark:text-slate-400">
                              Heritage, training &amp; mentorship
                            </span>
                          </span>
                        </button>
                      </div>

                      {/* Popover Footer Strip */}
                      <div className="relative flex items-center justify-between border-t border-slate-200/75 bg-slate-50/75 px-4 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
                        <span className="text-[11.5px] text-slate-500 dark:text-slate-400">
                          Trusted by Filipino households nationwide
                        </span>
                        <button
                          type="button"
                          onClick={openRegistration}
                          className="group inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B4DA2] transition-colors duration-200 hover:text-[#083B7E] dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Become a Member</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Zone 3: Unified Architectural Action Cluster */}
          <div
            onMouseEnter={() => {
              setHoveredNav(null);
              closeDropdownImmediately();
            }}
            className="flex shrink-0 items-center gap-1.5 sm:gap-2"
          >
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              title={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-700 shadow-2xs ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 hover:bg-sky-50/70 hover:text-[#0B4DA2] hover:shadow-[0_8px_18px_-10px_rgba(11,77,162,0.32)] active:translate-y-0 active:scale-[0.97] dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white dark:hover:shadow-[0_8px_20px_-8px_rgba(56,189,248,0.28)] cursor-pointer`}
            >
              {theme === 'dark' ? (
                <Sun className="h-[17px] w-[17px] text-amber-300" />
              ) : (
                <Moon className="h-[17px] w-[17px]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products and catalog"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-700 shadow-2xs ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 hover:bg-sky-50/70 hover:text-[#0B4DA2] hover:shadow-[0_8px_18px_-10px_rgba(11,77,162,0.32)] active:translate-y-0 active:scale-[0.97] dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white dark:hover:shadow-[0_8px_20px_-8px_rgba(56,189,248,0.28)] cursor-pointer`}
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping cart, ${bagCount} items`}
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-700 shadow-2xs ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 hover:bg-sky-50/70 hover:text-[#0B4DA2] hover:shadow-[0_8px_18px_-10px_rgba(11,77,162,0.32)] active:translate-y-0 active:scale-[0.97] dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white dark:hover:shadow-[0_8px_20px_-8px_rgba(56,189,248,0.28)] cursor-pointer`}
            >
              <ShoppingCart className="h-[17px] w-[17px]" />
              <AnimatePresence>
                {bagCount > 0 && (
                  <motion.span
                    key={bagCount}
                    initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
                    transition={tabIndicatorTransition(prefersReducedMotion)}
                    className="tabular-nums absolute -right-1.5 -top-1.5 flex h-4.5 min-w-[1.125rem] items-center justify-center rounded-full bg-[#0B4DA2] px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:bg-sky-400 dark:text-slate-950 dark:ring-[#06080D]"
                  >
                    {bagCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <div
              className="hidden h-5 w-px bg-slate-200/80 dark:bg-white/12 sm:mx-0.5 sm:block"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={onOpenAccount}
              className={`group hidden h-10 items-center gap-2 rounded-xl border border-slate-200/85 bg-white px-3.5 text-[13px] font-semibold text-slate-700 shadow-2xs ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 hover:bg-sky-50/70 hover:text-[#0B4DA2] hover:shadow-[0_8px_18px_-10px_rgba(11,77,162,0.32)] active:translate-y-0 active:scale-[0.97] dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white dark:hover:shadow-[0_8px_20px_-8px_rgba(56,189,248,0.28)] cursor-pointer whitespace-nowrap shrink-0 sm:inline-flex lg:px-4`}
            >
              {isSignedIn ? (
                <span className="h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20 dark:bg-emerald-400" />
              ) : (
                <User className="h-3.5 w-3.5 text-slate-400 transition-colors duration-200 group-hover:text-[#0B4DA2] dark:text-slate-400 dark:group-hover:text-sky-300" />
              )}
              <span>{isSignedIn ? memberName.split(' ')[0] : 'Sign in'}</span>
            </button>

            <button
              type="button"
              onClick={openContact}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`studio-btn-glint hidden h-10 items-center rounded-xl bg-[#0B4DA2] px-4 text-[13px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.55)] ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:bg-[#083B7E] hover:shadow-[0_14px_28px_-8px_rgba(11,77,162,0.62)] active:translate-y-0 active:scale-[0.97] dark:bg-white dark:text-slate-950 dark:shadow-[0_10px_28px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 dark:hover:shadow-[0_14px_30px_-8px_rgba(56,189,248,0.55)] cursor-pointer whitespace-nowrap shrink-0 sm:inline-flex lg:px-4.5`}
            >
              Contact Us
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-700 shadow-2xs ${HEADER_HOVER_CLASS} hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 hover:bg-sky-50/70 hover:text-[#0B4DA2] hover:shadow-[0_8px_18px_-10px_rgba(11,77,162,0.32)] active:translate-y-0 active:scale-[0.97] dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white dark:hover:shadow-[0_8px_20px_-8px_rgba(56,189,248,0.28)] cursor-pointer sm:h-11 sm:w-11 lg:hidden`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Desktop Waters Products 3x3 Mega-Menu */}
        <AnimatePresence>
          {openDropdown === 'products' && (
            <WatersMegaMenu
              onClose={closeDropdownImmediately}
              onScrollToSection={scrollToSection}
              onSelectCategory={openShop}
              onMouseEnter={() => openDropdownOnHover('products')}
              onMouseLeave={() => scheduleDropdownClose('products')}
              prefersReducedMotion={prefersReducedMotion}
            />
          )}
        </AnimatePresence>

        {/* Mobile & Tablet Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              key="nav-mobile-drawer"
              data-lenis-prevent
              {...mobileDrawerMotionProps(prefersReducedMotion)}
              className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-[#0A0E16] sm:px-6 lg:hidden"
            >
              <nav aria-label="Mobile navigation" className="grid gap-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('top')}
                  className="min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => openShop('All Products')}
                  className="min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#0B4DA2] hover:bg-slate-100 dark:text-sky-300 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  Shop All Products
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('lifetime-features')}
                  className="min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  Free Lifetime Features
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('complete-package')}
                  className="min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  Complete Package
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('hero-3d-showcase-section')}
                  className="min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  3D Noah Showcase &amp; Shop
                </button>
                <button
                  type="button"
                  onClick={openCredit}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer ${
                    activePage === 'credit'
                      ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                      : 'font-medium text-slate-800 dark:text-slate-200'
                  }`}
                >
                  Credit Application
                </button>
                <button
                  type="button"
                  onClick={openCashForm}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer ${
                    activePage === 'cash'
                      ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                      : 'font-medium text-slate-800 dark:text-slate-200'
                  }`}
                >
                  Cash Form Online
                </button>
                <button
                  type="button"
                  onClick={openRegistration}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer ${
                    activePage === 'registration'
                      ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                      : 'font-medium text-slate-800 dark:text-slate-200'
                  }`}
                >
                  Member Registration
                </button>
                <button
                  type="button"
                  onClick={openStories}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer ${
                    activePage === 'stories'
                      ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                      : 'font-medium text-slate-800 dark:text-slate-200'
                  }`}
                >
                  Success Stories
                </button>
                <button
                  type="button"
                  onClick={openEarning}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer ${
                    activePage === 'earning'
                      ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                      : 'font-medium text-slate-800 dark:text-slate-200'
                  }`}
                >
                  Earning Opportunity
                </button>
                <button
                  type="button"
                  onClick={openWhyJoin}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer ${
                    activePage === 'why-join'
                      ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                      : 'font-medium text-slate-800 dark:text-slate-200'
                  }`}
                >
                  Why Join WatersPH
                </button>
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-white/10 sm:hidden">
                  <motion.button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAccount();
                    }}
                    {...studioTapProps(prefersReducedMotion)}
                    className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 cursor-pointer"
                  >
                    {isSignedIn ? memberName.split(' ')[0] : 'Sign in'}
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={openContact}
                    {...studioTapProps(prefersReducedMotion)}
                    className="studio-btn-glint min-h-[44px] rounded-xl bg-[#0B4DA2] px-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950 cursor-pointer"
                  >
                    Contact Us
                  </motion.button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
