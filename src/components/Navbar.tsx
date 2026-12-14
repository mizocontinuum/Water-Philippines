import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  CreditCard,
  Droplets,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  Odoo20HeaderModal,
  type Odoo20ModalMode,
  type Odoo20SyncedMenu,
  type Odoo20SyncedProduct,
} from './Odoo20HeaderModal';

interface NavbarProps {
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  bagCount: number;
  isSignedIn: boolean;
  memberName: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  modalMode?: Odoo20ModalMode;
  onModalModeChange?: (mode: Odoo20ModalMode) => void;
}

type DropdownKey = 'products' | 'company' | null;

export function Navbar({
  onOpenAccount,
  onOpenCart,
  onOpenSearch,
  bagCount,
  isSignedIn,
  memberName,
  theme,
  onToggleTheme,
  modalMode: controlledModalMode,
  onModalModeChange,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalModalMode, setInternalModalMode] = useState<Odoo20ModalMode>(null);
  const modalMode =
    controlledModalMode !== undefined ? controlledModalMode : internalModalMode;
  const setModalMode = (mode: Odoo20ModalMode) => {
    if (onModalModeChange) onModalModeChange(mode);
    else setInternalModalMode(mode);
  };
  const [syncedProducts, setSyncedProducts] = useState<Odoo20SyncedProduct[]>([]);
  const [syncedMenus, setSyncedMenus] = useState<Odoo20SyncedMenu[]>([]);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        if (controlledModalMode === undefined) setInternalModalMode(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [controlledModalMode]);

  const scrollToSection = (sectionId: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 text-slate-800 backdrop-blur-2xl shadow-[0_1px_0_rgba(15,35,85,0.04),0_12px_32px_-16px_rgba(15,35,85,0.08)] dark:border-white/[0.08] dark:bg-[#06080D]/85 dark:text-slate-200 dark:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.8)]"
      >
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
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
              className="relative py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] text-slate-600 transition-colors duration-150 hover:text-[#0B4DA2] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0B4DA2] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-sky-400"
            >
              Home
            </a>

            {/* Waters Products Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'products'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === 'products' ? null : 'products'
                  )
                }
                className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 cursor-pointer ${
                  openDropdown === 'products'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <span>Waters Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'products'
                      ? 'rotate-180 text-[#0B4DA2] dark:text-sky-400'
                      : 'text-slate-400'
                  }`}
                />
              </button>

              {openDropdown === 'products' && (
                <div className="absolute left-0 top-full z-50 mt-3.5 w-80 rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_28px_56px_-18px_rgba(15,35,85,0.18)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0D121B]/95 dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85)]">
                  <button
                    type="button"
                    onClick={() => scrollToSection('lifetime-features')}
                    className="flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-sky-50/75 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <div>
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        Included Lifetime Features
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        Alkalite Diskette &amp; Nano-Silver Ceramic
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('complete-package')}
                    className="flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-sky-50/75 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <div>
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        Complete System Package
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        All 12 included filters, glass pot &amp; services
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('hero-3d-showcase-section')}
                    className="flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-sky-50/75 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <div>
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        BMP Noah Series
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        1000 Noah+, 1100, 2000 &amp; 1100S / 1100A H/C
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      setModalMode('credit');
                    }}
                    className="flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-sky-50/75 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                    <div>
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        Installment Plans
                      </span>
                      <span className="tabular-nums block text-xs text-slate-500 dark:text-slate-400">
                        As low as ₱1,250/mo · ₱1,888 downpayment
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <a
              href="#hero-3d-showcase-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero-3d-showcase-section');
              }}
              className="relative py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] text-slate-600 transition-colors duration-150 hover:text-[#0B4DA2] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0B4DA2] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-sky-400"
            >
              {syncedProducts.length > 0
                ? `Shop (${syncedProducts.length})`
                : 'Shop'}
            </a>

            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setModalMode('credit');
              }}
              className="relative py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] text-slate-600 transition-colors duration-150 hover:text-[#0B4DA2] cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0B4DA2] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-sky-400"
            >
              Credit Application
            </button>

            {/* Company Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'company'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === 'company' ? null : 'company'
                  )
                }
                className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-150 cursor-pointer ${
                  openDropdown === 'company'
                    ? 'text-[#0B4DA2] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-white'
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

              {openDropdown === 'company' && (
                <div className="absolute left-0 top-full z-50 mt-3.5 w-64 rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_28px_56px_-18px_rgba(15,35,85,0.18)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0D121B]/95 dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85)]">
                  <button
                    type="button"
                    onClick={() => scrollToSection('comparison-showcase')}
                    className="block w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer"
                  >
                    Comparison Tests
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      setModalMode('odoo20');
                    }}
                    className="block w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium text-[#0B4DA2] transition-colors duration-150 hover:bg-sky-50/75 dark:text-sky-400 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    Odoo 20 Module &amp; Sync
                  </button>
                  {syncedMenus.slice(0, 3).map((m) => (
                    <a
                      key={m.id}
                      href={m.url || '#top'}
                      onClick={() => setOpenDropdown(null)}
                      className="block w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-sky-50/75 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white"
                    >
                      {m.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#inquiries"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('inquiries');
              }}
              className="relative py-1.5 whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] text-slate-600 transition-colors duration-150 hover:text-[#0B4DA2] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0B4DA2] after:transition-transform after:duration-200 hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-sky-400"
            >
              Contact us
            </a>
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
              onClick={() => scrollToSection('inquiries')}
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

        {/* Mobile & Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-[#0A0E16] sm:px-6 lg:hidden">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              <button
                type="button"
                onClick={() => scrollToSection('top')}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('lifetime-features')}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                Free Lifetime Features
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('comparison-showcase')}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                Comparison Tests
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('complete-package')}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                Complete Package
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('hero-3d-showcase-section')}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                3D Noah Showcase &amp; Shop
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalMode('credit');
                }}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                Credit Application
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalMode('odoo20');
                }}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-[#0B4DA2] hover:bg-slate-100 dark:text-sky-400 dark:hover:bg-white/[0.06] cursor-pointer"
              >
                Odoo 20 Module &amp; Sync
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-white/10 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAccount();
                  }}
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 cursor-pointer"
                >
                  {isSignedIn ? memberName.split(' ')[0] : 'Sign in'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('inquiries')}
                  className="min-h-[44px] rounded-lg bg-[#0B4DA2] px-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950 cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <Odoo20HeaderModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSyncMenus={(menus, products) => {
          setSyncedMenus(menus);
          setSyncedProducts(products);
        }}
      />
    </>
  );
}
