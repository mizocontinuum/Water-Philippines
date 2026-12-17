import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import type { ShopCategory } from '../data/products';
import { inViewRevealProps, studioTapProps } from '../utils/motion';
import { smoothScrollToTop } from '../utils/scroll';

interface StudioFooterProps {
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigateShop: (category?: ShopCategory) => void;
  onNavigateCredit: () => void;
  onNavigateCash: () => void;
  onNavigateRegistration: () => void;
  onNavigateStories: () => void;
  onNavigateEarning: () => void;
  onNavigateWhyJoin: () => void;
  onNavigateContact: () => void;
}

export function StudioFooter({
  onNavigateHomeSection,
  onNavigateShop,
  onNavigateCredit,
  onNavigateCash,
  onNavigateRegistration,
  onNavigateStories,
  onNavigateEarning,
  onNavigateWhyJoin,
  onNavigateContact,
}: StudioFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <footer className="relative w-full overflow-hidden border-t border-slate-200/80 bg-[#F7FAFF] text-slate-700 dark:border-white/[0.08] dark:bg-[#04060B] dark:text-slate-300">
      <span aria-hidden="true" className="studio-rim-top" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-30 dark:opacity-45" />
        <div className="studio-beam-sky absolute -bottom-24 left-1/2 h-56 w-[560px] -translate-x-1/2 rounded-full opacity-80" />
      </div>

      <motion.div
        {...inViewRevealProps(prefersReducedMotion)}
        className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
      >
        <div className="grid grid-cols-1 gap-8 border-b border-slate-200/80 pb-8 dark:border-white/10 lg:grid-cols-12 lg:gap-10">
          {/* Brand & HQ Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                onClick={() => onNavigateHomeSection('top')}
                aria-label="Waters Philippines Home"
                {...studioTapProps(prefersReducedMotion)}
                className="rounded-xl bg-white px-2.5 py-1.5 ring-1 ring-slate-200/80 transition-opacity hover:opacity-85 dark:ring-0 cursor-pointer"
              >
                <img
                  src="/assets/aistudio/image_b79e76a7.png"
                  alt="Waters Philippines"
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
              </motion.button>
              <span className="tabular-nums text-xs font-semibold text-[#0B4DA2] dark:text-sky-400">
                1995–2026 &middot; 31 Years Strong
              </span>
            </div>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Non-electric Bio-Mineral Pot alkaline purification, genuine
              service &amp; filter support, and ethical Philippine direct-selling
              livelihood backed by Head Office financing and nationwide
              delivery.
            </p>

            <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B4DA2] dark:text-sky-400" />
                <span>
                  14 Ilang-Ilang Street, New Manila, Quezon City, Philippines
                  1112
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <a
                  href="tel:+639178928377"
                  className="tabular-nums inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0B4DA2] dark:text-sky-400" />
                  <span>+639 178928377</span>
                </a>
                <a
                  href="mailto:info@waters.com.ph"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300"
                >
                  <Mail className="h-3.5 w-3.5 text-[#0B4DA2] dark:text-sky-400" />
                  <span>info@waters.com.ph</span>
                </a>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-xs font-bold tracking-[0.04em] text-slate-950 dark:text-white">
                Products &amp; Store
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateShop('All Products')}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Shop All Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateShop('Table Top')}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Bio-Mineral Pot Noah+
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateShop('Replacement Filters')}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Replacement Filters
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateHomeSection('hero-3d-showcase-section')
                    }
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    3D Model Showcase
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xs font-bold tracking-[0.04em] text-slate-950 dark:text-white">
                Applications &amp; Support
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={onNavigateCredit}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Credit Application
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateCash}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Cash / Card Form Online
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection('comparison-showcase')}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Water Comparison Tests
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateContact}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Contact Waters Cares
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xs font-bold tracking-[0.04em] text-slate-950 dark:text-white">
                Company &amp; Opportunity
              </h2>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={onNavigateRegistration}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Member Registration
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateStories}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Success Stories
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateEarning}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Earning Opportunity
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateWhyJoin}
                    className="transition-colors hover:text-[#0B4DA2] dark:hover:text-sky-300 cursor-pointer"
                  >
                    Why Join WatersPH
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:text-left">
          <p>
            © 2026 Waters Philippines Inc. &middot; Bio-Mineral Pot Noah Series
            &amp; Wellness Systems.
          </p>
          <motion.button
            type="button"
            onClick={() => smoothScrollToTop(false)}
            {...studioTapProps(prefersReducedMotion)}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:text-white cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </motion.button>
        </div>
      </motion.div>
    </footer>
  );
}
