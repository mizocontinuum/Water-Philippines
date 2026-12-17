import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { ComparisonSection } from './components/ComparisonSection';
import {
  CompletePackageSection,
  type PackageFilterMode,
} from './components/CompletePackageSection';
import { CashFormPage } from './components/CashFormPage';
import { ContactUsPage } from './components/ContactUsPage';
import { CreditApplicationPage } from './components/CreditApplicationPage';
import { FeaturedEventsSection } from './components/FeaturedEventsSection';
import { LifetimeFeaturesSection } from './components/LifetimeFeaturesSection';
import { MemberRegistrationPage } from './components/MemberRegistrationPage';
import { Navbar } from './components/Navbar';
import { OverviewHeroSection } from './components/OverviewHeroSection';
import { ShopPage } from './components/ShopPage';
import { storefrontGateway } from './services/storefrontGateway';
import { StudioFooter } from './components/StudioFooter';
import { SuccessStoriesPage } from './components/SuccessStoriesPage';
import { EarningOpportunityPage } from './components/EarningOpportunityPage';
import { WhyJoinWatersPage } from './components/WhyJoinWatersPage';
import {
  SHOP_CATALOG,
  SHOP_CATEGORIES,
  WATERS_PRODUCTS,
  isValidEmail,
  type ProductSlide,
  type ShopCategory,
} from './data/products';
import {
  backdropMotionProps,
  drawerMotionProps,
  fadeSwapMotionProps,
  modalPanelMotionProps,
  pageEnterMotionProps,
  studioButtonMotionProps,
  studioIconTapProps,
  studioTapProps,
} from './utils/motion';
import {
  registerSmoothScroller,
  smoothScrollToSection,
  smoothScrollToTop,
} from './utils/scroll';

interface CartEntry {
  product: ProductSlide;
  quantity: number;
}

type PaymentMethod = 'cod' | 'installment';
type AppPage =
  | 'home'
  | 'shop'
  | 'credit'
  | 'cash'
  | 'registration'
  | 'stories'
  | 'earning'
  | 'why-join'
  | 'contact';

const APP_PAGES: AppPage[] = [
  'home',
  'shop',
  'credit',
  'cash',
  'registration',
  'stories',
  'earning',
  'why-join',
  'contact',
];

const getPageFromUrl = (): AppPage => {
  if (typeof window === 'undefined') return 'home';
  const requestedPage = new URLSearchParams(window.location.search).get('page');
  return APP_PAGES.includes(requestedPage as AppPage)
    ? (requestedPage as AppPage)
    : 'home';
};

const getShopCategoryFromUrl = (): ShopCategory => {
  if (typeof window === 'undefined') return 'All Products';
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  return SHOP_CATEGORIES.includes(requestedCategory as ShopCategory)
    ? (requestedCategory as ShopCategory)
    : 'All Products';
};

const getCreditProductFromUrl = (): string | null => {
  if (typeof window === 'undefined') return null;
  const requestedProduct = new URLSearchParams(window.location.search).get('product');
  return requestedProduct &&
    WATERS_PRODUCTS.some((product) => product.id === requestedProduct)
    ? requestedProduct
    : null;
};

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'confirmed'>(
    'cart'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNo: string;
    total: number;
    method: PaymentMethod;
    recipient: string;
    address: string;
  } | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [accountOpen, setAccountOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [accountInputName, setAccountInputName] = useState('');
  const [accountInputEmail, setAccountInputEmail] = useState('');
  const [accountError, setAccountError] = useState('');
  const [activePage, setActivePage] = useState<AppPage>(getPageFromUrl);
  const [shopCategory, setShopCategory] = useState<ShopCategory>(getShopCategoryFromUrl);
  const [creditPreselectProductId, setCreditPreselectProductId] = useState<string | null>(
    getCreditProductFromUrl
  );
  const [packageFocusTick, setPackageFocusTick] = useState(0);
  const [packageFilterRequest, setPackageFilterRequest] =
    useState<PackageFilterMode>('all');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'light';
  });

  const pendingHomeSectionRef = useRef<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      registerSmoothScroller(null);
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;
    registerSmoothScroller(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      registerSmoothScroller(null);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (cartOpen || searchOpen || accountOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [cartOpen, searchOpen, accountOpen]);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('waters-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.pricePhp * item.quantity,
        0
      ),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SHOP_CATALOG;
    return SHOP_CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.priceLabel.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleAddToCart = (product: ProductSlide) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCheckoutError('');
    setCheckoutStep('cart');
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setCheckoutError('Please enter your full name.');
      return;
    }
    if (!customerPhone.trim()) {
      setCheckoutError('Please enter your mobile number.');
      return;
    }
    if (!customerAddress.trim()) {
      setCheckoutError('Please enter your delivery address.');
      return;
    }
    if (cart.length === 0) {
      setCheckoutError('Your cart is empty. Add a product before checking out.');
      return;
    }

    setCheckoutError('');
    try {
      const order = await storefrontGateway.createOrder({
        lines: cart.map(({ product, quantity }) => ({
          productId: product.id,
          title: product.title,
          unitPricePhp: product.pricePhp,
          quantity,
        })),
        recipient: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerAddress.trim(),
        paymentMethod,
      });

      setConfirmedOrder({
        orderNo: order.orderNo,
        total: order.totalPhp,
        method: paymentMethod,
        recipient: customerName.trim(),
        address: customerAddress.trim(),
      });
      setCart([]);
      setCheckoutStep('confirmed');
    } catch (error) {
      setCheckoutError(
        error instanceof Error
          ? error.message
          : 'Unable to create the demo order. Please try again.'
      );
    }
  };

  const handleAccountSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!accountInputName.trim()) {
      setAccountError('Please enter your name.');
      return;
    }
    if (!isValidEmail(accountInputEmail)) {
      setAccountError('Please enter a valid email address.');
      return;
    }
    setAccountError('');
    setMemberName(accountInputName.trim());
    setCustomerName(accountInputName.trim());
    setIsSignedIn(true);
    setAccountOpen(false);
  };

  const jumpToPackageSection = (mode: PackageFilterMode = 'all') => {
    setPackageFilterRequest(mode);
    setPackageFocusTick((prev) => prev + 1);
    window.requestAnimationFrame(() => {
      const targetId = document.getElementById('complete-package-interactive')
        ? 'complete-package-interactive'
        : 'complete-package';
      smoothScrollToSection(targetId, 16);
    });
  };

  const navigateToPage = (page: AppPage, options?: {
    category?: ShopCategory;
    productId?: string | null;
  }) => {
    pendingHomeSectionRef.current = null;

    const url = new URL(window.location.href);
    url.searchParams.set('page', page);
    url.searchParams.delete('category');
    url.searchParams.delete('product');

    if (page === 'shop') {
      url.searchParams.set('category', options?.category ?? 'All Products');
    }
    if (page === 'credit' && options?.productId) {
      url.searchParams.set('product', options.productId);
    }

    window.history.pushState({ watersPage: page }, '', url);
    setActivePage(page);
  };

  const navigateToShop = (category: ShopCategory = 'All Products') => {
    setShopCategory(category);
    navigateToPage('shop', { category });
  };

  const navigateToCredit = (productId?: string) => {
    setCreditPreselectProductId(productId ?? null);
    navigateToPage('credit', { productId });
  };

  const navigateToCash = () => {\n    navigateToPage('cash');\n  };

  const navigateToRegistration = () => {\n    navigateToPage('registration');\n  };

  const navigateToStories = () => {\n    navigateToPage('stories');\n  };

  const navigateToEarning = () => {\n    navigateToPage('earning');\n  };

  const navigateToWhyJoin = () => {\n    navigateToPage('why-join');\n  };

  const navigateToContact = () => {\n    navigateToPage('contact');\n  };

  const navigateToHomeSection = (sectionId: string) => {
    if (activePage !== 'home') {
      pendingHomeSectionRef.current = sectionId;
      navigateToPage('home');
      return;
    }
    if (sectionId === 'top') {
      smoothScrollToTop(false);
    } else {
      smoothScrollToSection(sectionId);
    }
  };

  useEffect(() => {
    const syncPageFromHistory = () => {
      setActivePage(getPageFromUrl());
      setShopCategory(getShopCategoryFromUrl());
      setCreditPreselectProductId(getCreditProductFromUrl());
      pendingHomeSectionRef.current = null;
    };

    window.addEventListener('popstate', syncPageFromHistory);
    return () => window.removeEventListener('popstate', syncPageFromHistory);
  }, []);

  useEffect(() => {
    const targetSection = pendingHomeSectionRef.current;
    pendingHomeSectionRef.current = null;
    if (activePage === 'home' && targetSection && targetSection !== 'top') {
      window.requestAnimationFrame(() => {
        smoothScrollToSection(targetSection);
      });
    } else {
      smoothScrollToTop(true);
    }
  }, [activePage]);

  const isDark = theme === 'dark';

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#F7FAFF] text-slate-900 dark:bg-[#06080D] dark:text-slate-100">
      <Navbar
        onOpenAccount={() => {
          setAccountError('');
          setAccountOpen(true);
        }}
        onOpenCart={() => {
          setCheckoutError('');
          setCheckoutStep('cart');
          setCartOpen(true);
        }}
        onOpenSearch={() => {
          setSearchQuery('');
          setSearchOpen(true);
        }}
        bagCount={bagCount}
        isSignedIn={isSignedIn}
        memberName={memberName}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        activePage={activePage}
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateShop={navigateToShop}
        onNavigateCredit={() => navigateToCredit()}
        onNavigateCash={navigateToCash}
        onNavigateRegistration={navigateToRegistration}
        onNavigateStories={navigateToStories}
        onNavigateEarning={navigateToEarning}
        onNavigateWhyJoin={navigateToWhyJoin}
        onNavigateContact={navigateToContact}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <motion.div
          key={activePage}
          {...pageEnterMotionProps(prefersReducedMotion)}
        >
          {activePage === 'credit' ? (
            <CreditApplicationPage
              initialProductId={creditPreselectProductId}
              onBackHome={() => navigateToHomeSection('top')}
              onBrowseShop={navigateToShop}
            />
          ) : activePage === 'cash' ? (
            <CashFormPage
              onBackHome={() => navigateToHomeSection('top')}
              onBrowseShop={navigateToShop}
            />
          ) : activePage === 'registration' ? (
            <MemberRegistrationPage
              onBackHome={() => navigateToHomeSection('top')}
            />
          ) : activePage === 'stories' ? (
            <SuccessStoriesPage
              onBackHome={() => navigateToHomeSection('top')}
              onNavigateRegistration={navigateToRegistration}
              onBrowseShop={navigateToShop}
            />
          ) : activePage === 'earning' ? (
            <EarningOpportunityPage
              onBackHome={() => navigateToHomeSection('top')}
              onNavigateRegistration={navigateToRegistration}
              onNavigateContact={navigateToContact}
              onBrowseShop={navigateToShop}
            />
          ) : activePage === 'why-join' ? (
            <WhyJoinWatersPage
              onBackHome={() => navigateToHomeSection('top')}
              onNavigateRegistration={navigateToRegistration}
              onNavigateEarning={navigateToEarning}
              onNavigateContact={navigateToContact}
              onBrowseShop={navigateToShop}
            />
          ) : activePage === 'contact' ? (
            <ContactUsPage
              onBackHome={() => navigateToHomeSection('top')}
              onBrowseShop={() => navigateToShop('All Products')}
              onNavigateCredit={() => navigateToCredit()}
              onNavigateRegistration={navigateToRegistration}
            />
          ) : activePage === 'shop' ? (
            <ShopPage
              selectedCategory={shopCategory}
              onSelectCategory={setShopCategory}
              onAddToCart={handleAddToCart}
              onBackHome={() => navigateToHomeSection('top')}
              onApplyInstallment={(productId) => navigateToCredit(productId)}
            />
          ) : (
            <>
              <OverviewHeroSection
                isDark={isDark}
                onApplyInstallment={() => navigateToCredit()}
                onExploreModels={() => {
                  setActiveModelIdx(0);
                  smoothScrollToSection('hero-3d-showcase-section');
                }}
              />
              <LifetimeFeaturesSection isDark={isDark} />
              <ComparisonSection
                isDark={isDark}
                onExploreNoahPlus={() => jumpToPackageSection('all')}
              />
              <CompletePackageSection
                isDark={isDark}
                focusTrigger={packageFocusTick}
                requestedFilter={packageFilterRequest}
                onApplyInstallment={() => navigateToCredit()}
                onShopReplacementFilters={() =>
                  navigateToShop('Replacement Filters')
                }
                onAskAboutService={navigateToContact}
              />
              <FeaturedEventsSection
                isDark={isDark}
                onAddToCart={handleAddToCart}
                activeIndex={activeModelIdx}
                onActiveIndexChange={setActiveModelIdx}
                onScheduleDemo={navigateToContact}
                onBrowseShop={() => navigateToShop('All Products')}
              />
            </>
          )}
        </motion.div>
      </main>

      <StudioFooter
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateShop={navigateToShop}
        onNavigateCredit={() => navigateToCredit()}
        onNavigateCash={navigateToCash}
        onNavigateRegistration={navigateToRegistration}
        onNavigateStories={navigateToStories}
        onNavigateEarning={navigateToEarning}
        onNavigateWhyJoin={navigateToWhyJoin}
        onNavigateContact={navigateToContact}
      />

      {/* Catalog Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            key="search-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Search Waters lineup"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSearchOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-10 backdrop-blur-sm dark:bg-black/80 sm:p-4 sm:pt-20"
          >
            <motion.div
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative flex max-h-[85dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/98 shadow-2xl backdrop-blur-md dark:border-white/14 dark:bg-[#0B101A]/98"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search BMP 1000 Noah+, 1100 Noah, 2000 Noah+, 1100S / 1100A H/C..."
                className="w-full min-w-0 bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
              />
              <motion.button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid min-h-[38px] min-w-[38px] shrink-0 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 divide-y divide-slate-200/80 dark:divide-white/[0.08] overflow-y-auto p-2"
            >
              {filteredProducts.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No Waters models matched &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                filteredProducts.map((item) => {
                  const idx = WATERS_PRODUCTS.findIndex((p) => p.id === item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.05]"
                    >
                      <motion.button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          if (idx >= 0 && activePage === 'home') {
                            setActiveModelIdx(idx);
                            smoothScrollToSection('hero-3d-showcase-section');
                          } else {
                            navigateToShop(item.category);
                          }
                        }}
                        {...studioTapProps(prefersReducedMotion)}
                        className="flex min-w-0 flex-1 items-center gap-3.5 text-left cursor-pointer"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-sky-100 bg-[#EDF5FF] p-1 dark:border-white/10 dark:bg-[#11192A]">
                          <img
                            src={item.image}
                            alt={item.title}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className={
                              item.imageFit === 'cover'
                                ? 'h-full w-full rounded object-cover'
                                : 'h-full w-auto object-contain'
                            }
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-950 dark:text-white">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {item.category} · {item.priceLabel}
                          </p>
                        </div>
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          handleAddToCart(item);
                        }}
                        {...studioTapProps(prefersReducedMotion)}
                        className="studio-btn-glint inline-flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#0B4DA2] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                      >
                        <span>Add</span>
                        <ArrowRight className="h-3 w-3" />
                      </motion.button>
                    </div>
                  );
                })
              )}
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Customer Account Modal */}
      <AnimatePresence>
        {accountOpen && (
          <motion.div
            key="account-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Customer account"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setAccountOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm dark:bg-black/80 sm:p-4"
          >
            <motion.div
              data-lenis-prevent
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative max-h-[90dvh] w-full max-w-md overflow-x-hidden overflow-y-auto rounded-2xl border border-slate-200/90 bg-white/98 p-5 shadow-2xl backdrop-blur-md dark:border-white/14 dark:bg-[#0B101A]/98 sm:p-6"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-sky-50 text-[#0B4DA2] dark:bg-sky-400/15 dark:text-sky-400">
                  <User className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                    {isSignedIn ? `Welcome, ${memberName}` : 'Customer Sign In'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Waters Philippines member portal
                  </p>
                </div>
              </div>
              <motion.button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account dialog"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid min-h-[38px] min-w-[38px] shrink-0 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </motion.button>
            </div>

            {isSignedIn ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-semibold text-slate-950 dark:text-white">{memberName}</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {accountInputEmail.trim() || 'Member verified for faster checkout'}
                  </p>
                </div>
                <motion.button
                  type="button"
                  onClick={() => {
                    setIsSignedIn(false);
                    setMemberName('');
                    setAccountError('');
                    setAccountOpen(false);
                  }}
                  {...studioTapProps(prefersReducedMotion)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                >
                  Sign out
                </motion.button>
              </div>
            ) : (
              <form onSubmit={handleAccountSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={accountInputName}
                    onChange={(e) => {
                      setAccountInputName(e.target.value);
                      if (accountError) setAccountError('');
                    }}
                    placeholder="e.g. Maria Santos"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={accountInputEmail}
                    onChange={(e) => {
                      setAccountInputEmail(e.target.value);
                      if (accountError) setAccountError('');
                    }}
                    placeholder="maria@example.com"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                  />
                </div>
                <AnimatePresence>
                  {accountError && (
                    <motion.p
                      key="account-err"
                      {...fadeSwapMotionProps(prefersReducedMotion)}
                      className="text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {accountError}
                    </motion.p>
                  )}
                </AnimatePresence>
                <motion.button
                  type="submit"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  className="studio-btn-glint w-full rounded-xl bg-[#0B4DA2] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                >
                  Continue as Member
                </motion.button>
              </form>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-over E-Commerce Cart & Checkout Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            key="cart-drawer-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setCartOpen(false);
            }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm dark:bg-black/80"
          >
            <motion.div
              {...drawerMotionProps(prefersReducedMotion, 'right')}
              className="relative flex h-dvh w-full max-w-md flex-col overflow-hidden border-l border-slate-200/90 bg-white/98 shadow-2xl backdrop-blur-md dark:border-white/12 dark:bg-[#0B101A]/98"
            >
              <span aria-hidden="true" className="studio-rim-top" />
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 px-4 py-4 sm:px-6">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#0B4DA2] dark:text-sky-400" />
                <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                  {checkoutStep === 'details'
                    ? 'Delivery & Payment'
                    : checkoutStep === 'confirmed'
                      ? 'Order Confirmation'
                      : `Your Cart (${bagCount})`}
                </h2>
              </div>
              <motion.button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                {...studioIconTapProps(prefersReducedMotion)}
                className="grid min-h-[40px] min-w-[40px] place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-4 sm:p-6"
            >
              {checkoutStep === 'confirmed' && confirmedOrder ? (
                  <motion.div
                    key="cart-step-confirmed"
                    {...fadeSwapMotionProps(prefersReducedMotion)}
                    className="flex h-full flex-col items-center justify-center text-center"
                  >
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                    Demo Order #{confirmedOrder.orderNo} Created
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-950 dark:text-white">
                    Thank you, {confirmedOrder.recipient}
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                    Demo preview only — this is not a real Odoo sales order, payment, or shipment.
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Delivery address: <span className="font-medium text-slate-950 dark:text-white">{confirmedOrder.address}</span>
                  </p>
                  <div className="mt-6 w-full divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-left text-sm dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-slate-500 dark:text-slate-400">Payment</span>
                      <span className="font-semibold text-slate-950 dark:text-white">
                        {confirmedOrder.method === 'cod'
                          ? 'Cash on Delivery (COD)'
                          : 'Monthly Installment'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-slate-500 dark:text-slate-400">Total</span>
                      <span className="tabular-nums font-bold text-[#0B4DA2] dark:text-sky-400">
                        ₱{confirmedOrder.total.toLocaleString('en-PH')}
                      </span>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutStep('cart');
                    }}
                    {...studioButtonMotionProps(prefersReducedMotion)}
                    className="studio-btn-glint mt-6 w-full rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    Continue Browsing
                  </motion.button>
                  </motion.div>
                ) : checkoutStep === 'details' ? (
                  <motion.form
                    key="cart-step-details"
                    id="checkout-form"
                    onSubmit={handlePlaceOrder}
                    {...fadeSwapMotionProps(prefersReducedMotion)}
                    className="space-y-4"
                  >
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Payment Option
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <motion.button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('cod');
                          if (checkoutError) setCheckoutError('');
                        }}
                        {...studioTapProps(prefersReducedMotion)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          paymentMethod === 'cod'
                            ? 'border-[#0B4DA2] bg-sky-50 text-[#0B4DA2] dark:border-sky-400 dark:bg-sky-400/15 dark:text-sky-300'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/12 dark:text-slate-400 dark:hover:border-white/25'
                        }`}
                      >
                        Cash on Delivery
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('installment');
                          if (checkoutError) setCheckoutError('');
                        }}
                        {...studioTapProps(prefersReducedMotion)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          paymentMethod === 'installment'
                            ? 'border-[#0B4DA2] bg-sky-50 text-[#0B4DA2] dark:border-sky-400 dark:bg-sky-400/15 dark:text-sky-300'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/12 dark:text-slate-400 dark:hover:border-white/25'
                        }`}
                      >
                        Monthly Installment
                      </motion.button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (checkoutError) setCheckoutError('');
                      }}
                      placeholder="Juan Dela Cruz"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (checkoutError) setCheckoutError('');
                      }}
                      placeholder="0917 000 0000"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Delivery Address &amp; Postal Code
                    </label>
                    <textarea
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => {
                        setCustomerAddress(e.target.value);
                        if (checkoutError) setCheckoutError('');
                      }}
                      placeholder="House/Unit No., Street, Barangay, City"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/[0.06]"
                    />
                  </div>
                  <AnimatePresence>
                    {checkoutError && (
                      <motion.p
                        key="checkout-err"
                        {...fadeSwapMotionProps(prefersReducedMotion)}
                        className="text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {checkoutError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  </motion.form>
                ) : cart.length === 0 ? (
                  <motion.div
                    key="cart-step-empty"
                    {...fadeSwapMotionProps(prefersReducedMotion)}
                    className="flex h-full flex-col items-center justify-center text-center"
                  >
                  <ShoppingBag className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                  <p className="mt-3 font-semibold text-slate-950 dark:text-white">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Explore Waters purifiers, filters, and wellness systems in the Shop.
                  </p>
                  <motion.button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigateToShop('All Products');
                    }}
                    {...studioButtonMotionProps(prefersReducedMotion)}
                    className="studio-btn-glint mt-5 inline-flex h-10 items-center rounded-xl bg-[#0B4DA2] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    Browse Shop
                  </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="cart-step-items"
                    {...fadeSwapMotionProps(prefersReducedMotion)}
                    className="space-y-4"
                  >
                  <AnimatePresence initial={false}>
                  {cart.map(({ product, quantity }) => (
                    <motion.div
                      key={product.id}
                      layout={prefersReducedMotion ? false : 'position'}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-[#EDF5FF] p-1.5 dark:border-white/10 dark:bg-[#11192A]">
                        <img
                          src={product.image}
                          alt={product.title}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="cf-product-img h-full w-auto object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-slate-950 dark:text-white">
                          {product.title}
                        </p>
                        <p className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                          {product.priceLabel} · or {product.monthly}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <motion.button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            {...studioIconTapProps(prefersReducedMotion)}
                            className="grid min-h-[34px] min-w-[34px] place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </motion.button>
                          <span className="tabular-nums min-w-[1.5rem] text-center text-sm font-semibold text-slate-950 dark:text-white">
                            {quantity}
                          </span>
                          <motion.button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            {...studioIconTapProps(prefersReducedMotion)}
                            className="grid min-h-[34px] min-w-[34px] place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>
                      </div>
                      <motion.button
                        type="button"
                        onClick={() => updateQty(product.id, -quantity)}
                        aria-label={`Remove ${product.title}`}
                        {...studioIconTapProps(prefersReducedMotion)}
                        className="grid min-h-[38px] min-w-[38px] shrink-0 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </motion.div>
                  ))}
                  </AnimatePresence>
                  </motion.div>
                )}
            </div>

            {cart.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="border-t border-slate-200 bg-slate-50/90 p-4 dark:border-white/10 dark:bg-[#080B12] sm:p-6">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Nationwide Delivery</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">Free</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-slate-700 dark:text-slate-300">Estimated Total</span>
                  <span className="tabular-nums text-xl font-bold text-slate-950 dark:text-white">
                    ₱{subtotal.toLocaleString('en-PH')}
                  </span>
                </div>

                {checkoutStep === 'cart' ? (
                  <motion.button
                    type="button"
                    onClick={() => {
                      setCheckoutError('');
                      setCheckoutStep('details');
                    }}
                    {...studioButtonMotionProps(prefersReducedMotion)}
                    className="studio-btn-glint mt-4 w-full rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                  >
                    Proceed to Checkout
                  </motion.button>
                ) : (
                  <div className="mt-4 flex items-center gap-2">
                    <motion.button
                      type="button"
                      onClick={() => {
                        setCheckoutError('');
                        setCheckoutStep('cart');
                      }}
                      {...studioTapProps(prefersReducedMotion)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
                    >
                      Back
                    </motion.button>
                    <motion.button
                      type="submit"
                      form="checkout-form"
                      {...studioButtonMotionProps(prefersReducedMotion)}
                      className="studio-btn-glint flex-1 rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                    >
                      Confirm Order
                    </motion.button>
                  </div>
                )}
              </div>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
