import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Sun,
  X,
} from 'lucide-react';
import { WatersMegaMenu } from './WatersMegaMenu';
import type { ShopCategory } from '../data/products';
import { dropdownMotionProps, mobileDrawerMotionProps } from '../utils/motion';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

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
    }, 150);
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
        className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/88 text-slate-800 backdrop-blur-2xl shadow-[0_1px_0_rgba(15,35,85,0.04),0_12px_32px_-16px_rgba(15,35,85,0.08)] dark:border-white/[0.08] dark:bg-[#05070C]/84 dark:text-slate-200 dark:shadow-[0_14px_40px_-18px_rgba(0,0,0,0.88)]"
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
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
            aria-label="Waters Philippines Home"
            className="flex shrink-0 items-center whitespace-nowrap rounded-xl bg-white px-2 py-1 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#0B4DA2] dark:px-2.5 dark:shadow-xs dark:focus-visible:outline-sky-400"
          >
            <img
              src="/assets/aistudio/image_b79e76a7.png"
              alt="Waters Philippines"
              referrerPolicy="no-referrer"
              className="h-7 w-auto object-contain sm:h-8 lg:h-8.5"
            />
          </a>

          {/* Zone 2: Desktop Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            <a
              href="#top"
              onMouseEnter={closeDropdownImmediately}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
              aria-current={activePage === 'home' ? 'page' : undefined}
              className={`relative py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#0B4DA2] after:transition-transform after:duration-200 dark:after:bg-sky-400 ${
                activePage === 'home'
                  ? 'text-[#0B4DA2] after:scale-x-100 dark:text-white'
                  : 'text-slate-600 hover:text-[#0B4DA2] after:scale-x-0 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Home
            </a>

            {/* Waters Products Hover & Click Mega-Menu Trigger */}
            <div
              className="relative -my-3 py-3"
              onMouseEnter={() => openDropdownOnHover('products')}
              onMouseLeave={() => scheduleDropdownClose('products')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'products'}
                aria-haspopup="true"
                onClick={() => {
                  clearHoverTimer();
                  setOpenDropdown((prev) =>
                    prev === 'products' ? null : 'products'
                  );
                }}
                className={`relative inline-flex items-center gap-1.5 py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#0B4DA2] after:transition-transform after:duration-200 dark:after:bg-sky-400 ${
                  openDropdown === 'products'
                    ? 'text-[#0B4DA2] after:scale-x-100 dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] after:scale-x-0 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Waters Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'products'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : 'text-slate-400'
                  }`}
                />
              </button>
            </div>

            <a
              href="#shop"
              onMouseEnter={closeDropdownImmediately}
              onClick={(e) => {
                e.preventDefault();
                openShop('All Products');
              }}
              aria-current={activePage === 'shop' ? 'page' : undefined}
              className={`relative py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#0B4DA2] after:transition-transform after:duration-200 dark:after:bg-sky-400 ${
                activePage === 'shop'
                  ? 'text-[#0B4DA2] after:scale-x-100 dark:text-white'
                  : 'text-slate-600 hover:text-[#0B4DA2] after:scale-x-0 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Shop
            </a>

            {/* Online Application Forms Dropdown (Hover & Click) */}
            <div
              className="relative -my-3 py-3"
              onMouseEnter={() => openDropdownOnHover('application')}
              onMouseLeave={() => scheduleDropdownClose('application')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'application'}
                aria-haspopup="true"
                onClick={() => {
                  clearHoverTimer();
                  setOpenDropdown((prev) =>
                    prev === 'application' ? null : 'application'
                  );
                }}
                className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#0B4DA2] after:transition-transform after:duration-200 dark:after:bg-sky-400 ${
                  openDropdown === 'application' ||
                  activePage === 'credit' ||
                  activePage === 'cash'
                    ? 'text-[#0B4DA2] after:scale-x-100 dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] after:scale-x-0 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Credit Application</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'application'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : 'text-slate-400'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'application' && (
                  <motion.div
                    key="nav-dd-application"
                    {...dropdownMotionProps(prefersReducedMotion)}
                    className="absolute left-0 top-full z-50 pt-0.5"
                  >
                    <div className="relative w-60 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_28px_56px_-18px_rgba(15,35,85,0.18)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0D121B]/95 dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85)]">
                      <span aria-hidden="true" className="studio-rim-top" />
                      <button
                        type="button"
                        onClick={openCredit}
                        aria-current={activePage === 'credit' ? 'page' : undefined}
                        className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          activePage === 'credit'
                            ? 'bg-sky-50/90 font-semibold text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'font-medium text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        Credit Application
                      </button>
                      <button
                        type="button"
                        onClick={openCashForm}
                        aria-current={activePage === 'cash' ? 'page' : undefined}
                        className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          activePage === 'cash'
                            ? 'bg-sky-50/90 font-semibold text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'font-medium text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        Cash Form Online
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company Dropdown (Hover & Click) */}
            <div
              className="relative -my-3 py-3"
              onMouseEnter={() => openDropdownOnHover('company')}
              onMouseLeave={() => scheduleDropdownClose('company')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'company'}
                aria-haspopup="true"
                onClick={() => {
                  clearHoverTimer();
                  setOpenDropdown((prev) =>
                    prev === 'company' ? null : 'company'
                  );
                }}
                className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-[#0B4DA2] after:transition-transform after:duration-200 dark:after:bg-sky-400 ${
                  openDropdown === 'company' ||
                  activePage === 'registration' ||
                  activePage === 'stories' ||
                  activePage === 'earning' ||
                  activePage === 'why-join'
                    ? 'text-[#0B4DA2] after:scale-x-100 dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] after:scale-x-0 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'company'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : 'text-slate-400'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'company' && (
                  <motion.div
                    key="nav-dd-company"
                    {...dropdownMotionProps(prefersReducedMotion)}
                    className="absolute left-0 top-full z-50 pt-0.5"
                  >
                    <div className="relative w-64 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_28px_56px_-18px_rgba(15,35,85,0.18)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0D121B]/95 dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85)]">
                      <span aria-hidden="true" className="studio-rim-top" />
                      <button
                        type="button"
                        onClick={openRegistration}
                        aria-current={activePage === 'registration' ? 'page' : undefined}
                        className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          activePage === 'registration'
                            ? 'bg-sky-50/90 font-semibold text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'font-medium text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        Member Registration
                      </button>
                      <button
                        type="button"
                        onClick={openStories}
                        aria-current={activePage === 'stories' ? 'page' : undefined}
                        className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          activePage === 'stories'
                            ? 'bg-sky-50/90 font-semibold text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'font-medium text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        Success Stories
                      </button>
                      <button
                        type="button"
                        onClick={openEarning}
                        aria-current={activePage === 'earning' ? 'page' : undefined}
                        className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          activePage === 'earning'
                            ? 'bg-sky-50/90 font-semibold text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'font-medium text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        Earning Opportunity
                      </button>
                      <button
                        type="button"
                        onClick={openWhyJoin}
                        aria-current={activePage === 'why-join' ? 'page' : undefined}
                        className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          activePage === 'why-join'
                            ? 'bg-sky-50/90 font-semibold text-[#0B4DA2] dark:bg-sky-400/12 dark:text-sky-300'
                            : 'font-medium text-slate-700 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white'
                        }`}
                      >
                        Why Join WatersPH
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Zone 3: Unified Architectural Action Cluster */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-600 shadow-2xs transition-all duration-150 hover:border-[#0B4DA2]/40 hover:bg-sky-50/50 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-600 shadow-2xs transition-all duration-150 hover:border-[#0B4DA2]/40 hover:bg-sky-50/50 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping cart, ${bagCount} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/85 bg-white text-slate-700 shadow-2xs transition-all duration-150 hover:border-[#0B4DA2]/40 hover:bg-sky-50/50 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer"
            >
              <ShoppingCart className="h-[17px] w-[17px]" />
              {bagCount > 0 && (
                <span className="tabular-nums absolute -right-1.5 -top-1.5 flex h-4.5 min-w-[1.125rem] items-center justify-center rounded-full bg-[#0B4DA2] px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:bg-sky-400 dark:text-slate-950 dark:ring-[#06080D]">
                  {bagCount}
                </span>
              )}
            </button>

            <div
              className="hidden h-5 w-px bg-slate-200/80 dark:bg-white/12 sm:mx-0.5 sm:block"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={onOpenAccount}
              className="hidden h-10 items-center rounded-xl border border-slate-200/90 bg-white px-3.5 text-[13px] font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:border-[#0B4DA2]/45 hover:text-[#0B4DA2] dark:border-white/14 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-none dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer whitespace-nowrap shrink-0 sm:inline-flex lg:px-4"
            >
              {isSignedIn ? memberName.split(' ')[0] : 'Sign in'}
            </button>

            <button
              type="button"
              onClick={openContact}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className="hidden h-10 items-center rounded-xl bg-[#0B4DA2] px-4 text-[13px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,162,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#083B7E] active:translate-y-0 dark:bg-white dark:text-slate-950 dark:shadow-[0_10px_28px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer whitespace-nowrap shrink-0 sm:inline-flex lg:px-4.5"
            >
              Contact Us
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.09] cursor-pointer sm:h-11 sm:w-11 lg:hidden"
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
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAccount();
                    }}
                    className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 cursor-pointer"
                  >
                    {isSignedIn ? memberName.split(' ')[0] : 'Sign in'}
                  </button>
                  <button
                    type="button"
                    onClick={openContact}
                    className="min-h-[44px] rounded-xl bg-[#0B4DA2] px-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950 cursor-pointer"
                  >
                    Contact Us
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
