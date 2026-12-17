import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Droplets,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  SHOP_CATALOG,
  SHOP_CATEGORIES,
  SHOP_PRICE_MAX,
  type ProductSlide,
  type ShopCategory,
  type ShopProduct,
} from '../data/products';
import {
  STUDIO_EASE,
  backdropMotionProps,
  drawerMotionProps,
  modalPanelMotionProps,
  studioButtonMotionProps,
  studioIconTapProps,
  studioTapProps,
  tabIndicatorTransition,
} from '../utils/motion';

interface ShopPageProps {
  selectedCategory: ShopCategory;
  onSelectCategory: (category: ShopCategory) => void;
  onAddToCart: (product: ProductSlide) => void;
  onBackHome: () => void;
  onApplyInstallment: (productId?: string) => void;
  initialSearch?: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORY_DESCRIPTIONS: Record<ShopCategory, string> = {
  'All Products':
    'Explore Waters bio-mineral alkaline purifiers, genuine replacement filters, home steam sanitizers, and ionic detox systems.',
  'Table Top':
    'Compact and elegant, perfect for homes and offices that need pure, mineralized water within reach.',
  'Portable Jugs':
    'Lightweight and travel-ready hydration providing clean, mineral-balanced water anywhere you go.',
  Dispensers:
    'Instant access to purified hot or cold alkaline water for every need, from morning coffee to daily refreshment.',
  'Replacement Filters':
    'Easy-to-install genuine cartridges engineered to keep your water pure, fresh, and mineral-rich year-round.',
  'Replacement Parts':
    'Genuine Waters hardware and seals engineered to preserve drip-free performance and long-term reliability.',
  'Cleaning Tools':
    'Deep-clean and sanitize every corner of your home with pressurized steam—zero harsh chemicals.',
  Detox:
    'Flush impurities naturally with our Noah Ionic Detox Machine and restore daily balance through hydro-cleansing.',
  'Combo Products':
    'Curated total-wellness bundles pairing alkaline water purification with restorative home detox care.',
};

function formatPhp(amount: number): string {
  return `${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} Php`;
}

export function ShopPage({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onBackHome,
  onApplyInstallment,
  initialSearch = '',
}: ShopPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const beamDriftY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 48]
  );
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(SHOP_PRICE_MAX);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [openSections, setOpenSections] = useState({
    categories: true,
    tags: true,
    price: true,
  });

  const [quickViewItem, setQuickViewItem] = useState<ShopProduct | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!mobileFiltersOpen && !quickViewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileFiltersOpen(false);
        setQuickViewItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileFiltersOpen, quickViewItem]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Products': SHOP_CATALOG.length,
    };
    for (const item of SHOP_CATALOG) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const featuredCount = useMemo(
    () => SHOP_CATALOG.filter((item) => item.featured).length,
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SHOP_CATALOG.filter((item) => {
      if (
        selectedCategory !== 'All Products' &&
        item.category !== selectedCategory
      ) {
        return false;
      }
      if (onlyFeatured && !item.featured) {
        return false;
      }
      if (item.pricePhp < minPrice || item.pricePhp > maxPrice) {
        return false;
      }
      if (q) {
        const hay =
          `${item.title} ${item.sub} ${item.category} ${item.spec} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePhp - b.pricePhp);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePhp - a.pricePhp);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [selectedCategory, onlyFeatured, minPrice, maxPrice, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All Products' ||
    onlyFeatured ||
    minPrice > 0 ||
    maxPrice < SHOP_PRICE_MAX ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    onSelectCategory('All Products');
    setOnlyFeatured(false);
    setMinPrice(0);
    setMaxPrice(SHOP_PRICE_MAX);
    setSearchQuery('');
    setSortBy('featured');
  };

  const minPercent = (minPrice / SHOP_PRICE_MAX) * 100;
  const maxPercent = (maxPrice / SHOP_PRICE_MAX) * 100;

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSidebarContent = (scope: 'desktop' | 'mobile') => (
    <div className="space-y-6">
      {/* Categories Section */}
      <section className="border-b border-slate-200/80 pb-6 dark:border-white/[0.09]">
        <button
          type="button"
          onClick={() => toggleSection('categories')}
          aria-expanded={openSections.categories}
          className="flex w-full items-center justify-between py-1 text-left text-[15px] font-bold tracking-[-0.01em] text-slate-950 dark:text-white cursor-pointer"
        >
          <span>Categories</span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
              openSections.categories ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {openSections.categories && (
            <motion.div
              key={`shop-cat-${scope}`}
              initial={
                prefersReducedMotion ? false : { height: 0, opacity: 0 }
              }
              animate={{ height: 'auto', opacity: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: STUDIO_EASE,
              }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-0.5">
                {SHOP_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  const count = categoryCounts[category] || 0;
                  return (
                    <motion.button
                      key={category}
                      type="button"
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() => {
                        onSelectCategory(category);
                        setMobileFiltersOpen(false);
                      }}
                      className={`relative flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[14px] transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'font-semibold text-[#0B4DA2] dark:text-sky-300'
                          : 'font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-100'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion
                              ? undefined
                              : `shop-active-category-${scope}`
                          }
                          transition={tabIndicatorTransition(
                            prefersReducedMotion
                          )}
                          className="absolute inset-0 rounded-xl border border-[#0B4DA2]/20 bg-[#EDF5FF] dark:border-sky-400/30 dark:bg-sky-400/12"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 truncate">{category}</span>
                      <span
                        className={`tabular-nums relative z-10 text-xs ${
                          isActive
                            ? 'text-[#0B4DA2] dark:text-sky-300'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Tags Section */}
      <section className="border-b border-slate-200/80 pb-6 dark:border-white/[0.09]">
        <button
          type="button"
          onClick={() => toggleSection('tags')}
          aria-expanded={openSections.tags}
          className="flex w-full items-center justify-between py-1 text-left text-[15px] font-bold tracking-[-0.01em] text-slate-950 dark:text-white cursor-pointer"
        >
          <span>Tags</span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
              openSections.tags ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {openSections.tags && (
            <motion.div
              key={`shop-tags-${scope}`}
              initial={
                prefersReducedMotion ? false : { height: 0, opacity: 0 }
              }
              animate={{ height: 'auto', opacity: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.2,
                ease: STUDIO_EASE,
              }}
              className="overflow-hidden"
            >
              <div className="mt-3">
                <motion.button
                  type="button"
                  role="checkbox"
                  aria-checked={onlyFeatured}
                  {...studioTapProps(prefersReducedMotion)}
                  onClick={() => setOnlyFeatured((prev) => !prev)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] transition-colors duration-150 cursor-pointer ${
                    onlyFeatured
                      ? 'border border-[#0B4DA2]/25 bg-[#EDF5FF] text-[#0B4DA2] dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-300'
                      : 'border border-transparent text-slate-700 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-4.5 w-4.5 items-center justify-center rounded-md border transition-colors ${
                        onlyFeatured
                          ? 'border-[#0B4DA2] bg-[#0B4DA2] text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950'
                          : 'border-slate-300 bg-white dark:border-white/25 dark:bg-white/[0.04]'
                      }`}
                    >
                      {onlyFeatured && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span className="font-medium">Featured</span>
                  </span>
                  <span className="tabular-nums text-xs text-slate-400 dark:text-slate-500">
                    {featuredCount}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Price Range Section */}
      <section className="pb-2">
        <button
          type="button"
          onClick={() => toggleSection('price')}
          aria-expanded={openSections.price}
          className="flex w-full items-center justify-between py-1 text-left text-[15px] font-bold tracking-[-0.01em] text-slate-950 dark:text-white cursor-pointer"
        >
          <span>Price Range</span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
              openSections.price ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {openSections.price && (
            <motion.div
              key={`shop-price-${scope}`}
              initial={
                prefersReducedMotion ? false : { height: 0, opacity: 0 }
              }
              animate={{ height: 'auto', opacity: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: STUDIO_EASE,
              }}
              className="overflow-hidden"
            >
              <div className="mt-4">
                <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-slate-700 dark:text-slate-300">
                  <span className="tabular-nums">{formatPhp(minPrice)}</span>
                  <span className="tabular-nums">{formatPhp(maxPrice)}</span>
                </div>

                {/* Dual-Handle Precision Range Slider */}
                <div className="relative mt-4 flex h-6 items-center">
                  <div className="h-1 w-full rounded-full bg-slate-200 dark:bg-white/12" />
                  <div
                    className="absolute h-1 rounded-full bg-gradient-to-r from-[#0B4DA2] to-sky-400 dark:from-sky-400 dark:to-cyan-300"
                    style={{
                      left: `${minPercent}%`,
                      width: `${Math.max(0, maxPercent - minPercent)}%`,
                    }}
                  />

                  {/* Visual Thumb Circles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -ml-2.5 h-5 w-5 rounded-full border-2 border-[#0B4DA2] bg-white shadow-sm dark:border-sky-400 dark:bg-[#0B1220]"
                    style={{ left: `${minPercent}%` }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -ml-2.5 h-5 w-5 rounded-full border-2 border-[#0B4DA2] bg-white shadow-[0_0_0_4px_rgba(11,77,162,0.12)] dark:border-sky-400 dark:bg-[#0B1220] dark:shadow-[0_0_0_4px_rgba(56,189,248,0.16)]"
                    style={{ left: `${maxPercent}%` }}
                  />

                  <input
                    type="range"
                    aria-label="Minimum price in PHP"
                    min={0}
                    max={SHOP_PRICE_MAX}
                    step={500}
                    value={minPrice}
                    onChange={(e) => {
                      const val = Math.min(
                        Number(e.target.value),
                        maxPrice - 500
                      );
                      setMinPrice(Math.max(0, val));
                    }}
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full appearance-none bg-transparent opacity-0 cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none"
                  />
                  <input
                    type="range"
                    aria-label="Maximum price in PHP"
                    min={0}
                    max={SHOP_PRICE_MAX}
                    step={500}
                    value={maxPrice}
                    onChange={(e) => {
                      const val = Math.max(
                        Number(e.target.value),
                        minPrice + 500
                      );
                      setMaxPrice(Math.min(SHOP_PRICE_MAX, val));
                    }}
                    className="pointer-events-none absolute inset-0 z-30 h-full w-full appearance-none bg-transparent opacity-0 cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none"
                  />
                </div>

                {hasActiveFilters && (
                  <motion.button
                    type="button"
                    {...studioTapProps(prefersReducedMotion)}
                    onClick={resetFilters}
                    className="mt-5 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:text-white cursor-pointer"
                  >
                    Reset all filters
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="shop-catalog"
      className="relative min-h-[calc(100dvh-76px)] overflow-x-clip bg-gradient-to-b from-[#EAF3FF] via-[#F7FAFF] to-[#FFFFFF] pb-20 pt-6 text-slate-900 dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] dark:text-slate-100 sm:pt-8"
    >
      {/* Higgsfield-Inspired Studio Light Beams & Architectural Grid */}
      <motion.div
        aria-hidden="true"
        style={{ y: beamDriftY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <div className="grid-tex absolute inset-0 opacity-55 dark:opacity-85" />
        <div className="studio-beam-sky absolute -left-24 -top-28 h-[560px] w-96 -rotate-18" />
        <div className="studio-beam-soft absolute left-1/3 -top-32 h-[580px] w-88 -rotate-18" />
        <div className="studio-beam-cyan absolute -right-12 -top-24 h-[560px] w-96 -rotate-18" />
        <div className="aurora-mid opacity-85" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Studio Context Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-white/10">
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
            Waters Studio Catalog &middot; Direct Cash &amp; Installment
          </p>
        </div>

        {/* Top Storefront Editorial Header */}
        <motion.div
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.18,
            ease: STUDIO_EASE,
          }}
          className="border-b border-slate-200/80 pb-6 pt-6 dark:border-white/[0.09] sm:pb-8"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <motion.button
              type="button"
              {...studioTapProps(prefersReducedMotion)}
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-slate-600 transition-colors hover:text-[#0B4DA2] dark:text-slate-300 dark:hover:text-sky-300 cursor-pointer"
            >
              <span>Home</span>
            </motion.button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 dark:text-white">Shop</span>
            {selectedCategory !== 'All Products' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#0B4DA2] dark:text-sky-300">
                  {selectedCategory}
                </span>
              </>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 dark:text-white">
                {selectedCategory === 'All Products'
                  ? 'Waters Studio Store'
                  : selectedCategory}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                {CATEGORY_DESCRIPTIONS[selectedCategory]}
              </p>
            </div>

            {/* Search, Sort & Filter Trigger */}
            <div className="flex flex-wrap items-center gap-2.5 md:flex-nowrap">
              <div className="relative w-full sm:min-w-[220px] sm:flex-1 md:w-64 md:flex-initial">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search models, filters..."
                  aria-label="Search store products"
                  className="h-11 sm:h-10 w-full rounded-xl border border-slate-200/90 bg-white/95 pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:outline-none dark:border-white/12 dark:bg-[#0D131F]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-11 sm:h-10 flex-1 sm:flex-initial rounded-xl border border-slate-200/90 bg-white/95 px-3 text-xs font-semibold text-slate-700 focus:border-[#0B4DA2] focus:outline-none dark:border-white/12 dark:bg-[#0D131F]/90 dark:text-slate-200 dark:focus:border-sky-400 cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <motion.button
                type="button"
                {...studioTapProps(prefersReducedMotion)}
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex h-11 sm:h-10 items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-xs font-semibold text-slate-700 dark:border-white/12 dark:bg-[#0D131F]/90 dark:text-slate-200 lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Filters</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Two-Column Storefront Layout */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[272px_minmax(0,1fr)] lg:gap-10">
          {/* Desktop Glass Studio Sidebar */}
          <aside
            aria-label="Shop product filters"
            className="relative hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[0_18px_48px_-28px_rgba(15,35,85,0.16)] dark:border-white/12 dark:bg-[#0B101A]/95 dark:shadow-[0_24px_56px_-24px_rgba(0,0,0,0.85)] sm:rounded-3xl lg:sticky lg:top-24 lg:block"
          >
            <span aria-hidden="true" className="studio-rim-top" />
            {renderSidebarContent('desktop')}
            <span aria-hidden="true" className="studio-rim-bottom" />
          </aside>

          {/* Product Grid Area */}
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <p className="tabular-nums">
                Showing{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {filteredProducts.length}
                </span>{' '}
                of {SHOP_CATALOG.length} products
              </p>
              <p>Free nationwide delivery · Installment plans available</p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/85 bg-white/95 px-6 py-16 text-center dark:border-white/12 dark:bg-[#0B101A]/95 sm:rounded-3xl">
                <span aria-hidden="true" className="studio-rim-top" />
                <Droplets className="mx-auto h-9 w-9 text-[#0B4DA2] dark:text-sky-400" />
                <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
                  No matching Waters products
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
                  Try widening your price range or clearing active filters to explore the full lineup.
                </p>
                <motion.button
                  type="button"
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  onClick={resetFilters}
                  className="studio-btn-glint mt-5 inline-flex h-10 items-center rounded-xl bg-[#0B4DA2] px-5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#093E85] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer"
                >
                  Reset Filters
                </motion.button>
                <span aria-hidden="true" className="studio-rim-bottom" />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((item) => {
                  const imageFailed = failedImages[item.id];
                  return (
                    <motion.article
                      key={item.id}
                      layout={prefersReducedMotion ? false : 'position'}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: -3,
                              transition: { duration: 0.2, ease: STUDIO_EASE },
                            }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: STUDIO_EASE,
                      }}
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white/95 transition-[border-color,box-shadow] duration-200 hover:border-[#0B4DA2]/35 hover:shadow-[0_22px_48px_-24px_rgba(11,77,162,0.22)] dark:border-white/12 dark:bg-[#0B101A]/95 dark:hover:border-sky-400/35 dark:hover:shadow-[0_24px_52px_-24px_rgba(56,189,248,0.22)] sm:rounded-3xl"
                    >
                      <span aria-hidden="true" className="studio-rim-top" />
                      {/* Uniform 4:3 Studio Frame */}
                      <button
                        type="button"
                        onClick={() => setQuickViewItem(item)}
                        aria-label={`View details for ${item.title}`}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF5FF] text-left dark:bg-[#0F1727] cursor-pointer"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background: `radial-gradient(circle at 50% 45%, ${item.auraSoft}, transparent 72%)`,
                          }}
                        />

                        {imageFailed ? (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
                            <Droplets className="h-9 w-9 text-[#0B4DA2] dark:text-sky-400" />
                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                              {item.title}
                            </span>
                          </div>
                        ) : item.imageFit === 'contain' ? (
                          <div className="flex h-full w-full items-center justify-center p-5">
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [item.id]: true,
                                }))
                              }
                              className="cf-product-img max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                            />
                          </div>
                        ) : (
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [item.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}
                      </button>

                      {/* Card Body (Consistent Field Order) */}
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center gap-2 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                          <span className="text-[#0B4DA2] dark:text-sky-300">
                            {item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{item.deliveryNote}</span>
                        </div>

                        <h2 className="mt-1.5 text-[16px] font-bold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">
                          {item.title}
                        </h2>

                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.spec}
                        </p>

                        <div className="mt-auto pt-4">
                          <div className="flex items-baseline justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-white/[0.07]">
                            <span className="tabular-nums text-[16px] font-bold text-slate-950 dark:text-white">
                              {item.priceLabel}
                            </span>
                            <span className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                              {item.monthly}
                            </span>
                          </div>

                          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                            <motion.button
                              type="button"
                              {...studioButtonMotionProps(prefersReducedMotion)}
                              onClick={() => onAddToCart(item)}
                              className="studio-btn-glint inline-flex h-11 sm:h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0B4DA2] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                              <span>Add to Cart</span>
                            </motion.button>
                            <motion.button
                              type="button"
                              {...studioTapProps(prefersReducedMotion)}
                              onClick={() => setQuickViewItem(item)}
                              className="inline-flex h-11 sm:h-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/45 dark:hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                            >
                              Details
                            </motion.button>
                          </div>
                        </div>
                      </div>
                      <span aria-hidden="true" className="studio-rim-bottom" />
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filters Sheet */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            key="shop-mobile-filters-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileFiltersOpen(false);
            }}
            className="fixed inset-0 z-50 flex justify-start bg-slate-950/60 backdrop-blur-sm dark:bg-black/80 lg:hidden"
          >
            <motion.div
              {...drawerMotionProps(prefersReducedMotion, 'left')}
              className="relative flex h-dvh w-full max-w-xs flex-col overflow-hidden border-r border-slate-200/90 bg-white/98 p-5 shadow-2xl backdrop-blur-md dark:border-white/12 dark:bg-[#0B101A]/98"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-white/10">
                <h2 className="text-base font-bold text-slate-950 dark:text-white">
                  Filter Products
                </h2>
                <motion.button
                  type="button"
                  {...studioIconTapProps(prefersReducedMotion)}
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="grid min-h-[40px] min-w-[40px] place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </motion.button>
              </div>
              <div data-lenis-prevent className="mt-5 flex-1 overflow-y-auto pr-1">
                {renderSidebarContent('mobile')}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Detail Quick-View Modal (Contiguous Purchase Module) */}
      <AnimatePresence>
        {quickViewItem && (
          <motion.div
            key="shop-quick-view-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={quickViewItem.title}
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setQuickViewItem(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm dark:bg-black/80"
          >
            <motion.div
              data-lenis-prevent
              {...modalPanelMotionProps(prefersReducedMotion)}
              className="relative grid max-h-[90dvh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/98 shadow-2xl backdrop-blur-md dark:border-white/14 dark:bg-[#0B101A]/98 md:grid-cols-2 md:overflow-hidden"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <motion.button
                type="button"
                {...studioIconTapProps(prefersReducedMotion)}
                onClick={() => setQuickViewItem(null)}
                aria-label="Close product details"
                className="absolute right-3 top-3 z-10 grid min-h-[40px] min-w-[40px] place-items-center rounded-xl border border-slate-200/90 bg-white/90 text-slate-600 transition-colors hover:text-slate-950 dark:border-white/15 dark:bg-[#0D131F]/90 dark:text-slate-300 dark:hover:text-white cursor-pointer sm:right-4 sm:top-4"
              >
                <X className="h-4 w-4" />
              </motion.button>

              <div className="flex shrink-0 aspect-[4/3] items-center justify-center bg-[#EEF5FF] dark:bg-[#0F1727] md:aspect-auto md:h-full">
                {quickViewItem.imageFit === 'contain' ? (
                  <div className="flex h-full w-full items-center justify-center p-6 sm:p-8">
                    <img
                      src={quickViewItem.image}
                      alt={quickViewItem.title}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="cf-product-img max-h-56 sm:max-h-72 w-auto object-contain"
                    />
                  </div>
                ) : (
                  <img
                    src={quickViewItem.image}
                    alt={quickViewItem.title}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-7 md:overflow-y-auto">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="text-[#0B4DA2] dark:text-sky-300">
                      {quickViewItem.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{quickViewItem.sub}</span>
                  </div>

                  <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                    {quickViewItem.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {quickViewItem.description}
                  </p>

                  <div className="mt-5 divide-y divide-slate-200/80 border-y border-slate-200/80 text-xs dark:divide-white/10 dark:border-white/10">
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-slate-500 dark:text-slate-400">
                        Specification
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {quickViewItem.spec}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-slate-500 dark:text-slate-400">
                        Installment Option
                      </span>
                      <span className="tabular-nums font-semibold text-slate-900 dark:text-white">
                        {quickViewItem.monthly} · {quickViewItem.downpayment}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-slate-500 dark:text-slate-400">
                        Availability
                      </span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {quickViewItem.deliveryNote}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Cash Price
                    </span>
                    <span className="tabular-nums text-2xl font-bold text-slate-950 dark:text-white">
                      {quickViewItem.priceLabel}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <motion.button
                      type="button"
                      {...studioButtonMotionProps(prefersReducedMotion)}
                      onClick={() => {
                        onAddToCart(quickViewItem);
                        setQuickViewItem(null);
                      }}
                      className="studio-btn-glint inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B4DA2] px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      {...studioTapProps(prefersReducedMotion)}
                      onClick={() => {
                        const targetId = quickViewItem.id;
                        setQuickViewItem(null);
                        onApplyInstallment(targetId);
                      }}
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400/45 dark:hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Apply Installment
                    </motion.button>
                  </div>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
