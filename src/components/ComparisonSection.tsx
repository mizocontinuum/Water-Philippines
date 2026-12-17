import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Droplets, Maximize2, X } from 'lucide-react';
import plantComparisonImg from '../assets/images/plant_growth_comparison_1797222088908.jpg';
import waterBeakerImg from '../assets/images/water_beaker_comparison_1797222087045.jpg';
import {
  STUDIO_EASE,
  backdropMotionProps,
  inViewRevealProps,
  modalPanelMotionProps,
  studioButtonMotionProps,
  studioIconTapProps,
} from '../utils/motion';

interface SampleColumn {
  label: string;
  sublabel: string;
  accentClass: string;
  labelClass: string;
}

interface ComparisonCard {
  id: 'plant-growth' | 'water-comparison';
  index: string;
  kicker: string;
  sampleCount: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  columns: SampleColumn[];
}

const COMPARISON_CARDS: ComparisonCard[] = [
  {
    id: 'plant-growth',
    index: '01',
    kicker: 'Plant Growth Test',
    sampleCount: '3 Water Samples',
    title: 'Sustained Vitality Over Time.',
    description:
      'Observe living plant growth nourished with Waters bio-mineral water versus standard refilling-station and imitation samples.',
    image: plantComparisonImg,
    imageAlt:
      'Side-by-side plant growth demonstration in three clear glasses comparing Waters, refilling-station water, and an imitation sample.',
    columns: [
      {
        label: 'Waters',
        sublabel: 'BMP sample',
        accentClass: 'bg-[#0B4DA2] dark:bg-sky-400',
        labelClass: 'text-[#0B4DA2] dark:text-sky-400',
      },
      {
        label: 'Refilling Station',
        sublabel: 'Comparison sample',
        accentClass: 'bg-slate-300 dark:bg-slate-500',
        labelClass: 'text-slate-900 dark:text-white',
      },
      {
        label: 'Imitation',
        sublabel: 'Comparison sample',
        accentClass: 'bg-slate-200 dark:bg-slate-600',
        labelClass: 'text-slate-900 dark:text-slate-200',
      },
    ],
  },
  {
    id: 'water-comparison',
    index: '02',
    kicker: 'Water Comparison Test',
    sampleCount: '3 Test Stages',
    title: 'Alkalinity, Chlorine & Mineral Proof.',
    description:
      'Inspect reagent test stages side by side—showing alkaline balance, chlorine removal, and natural mineral enrichment.',
    image: waterBeakerImg,
    imageAlt:
      'Side-by-side laboratory beaker demonstration comparing alkaline (blue), chlorine removal (clear), and mineral (magenta) stages.',
    columns: [
      {
        label: 'Alkaline',
        sublabel: 'Approx. pH 7.5–8.5*',
        accentClass: 'bg-[#0B4DA2] dark:bg-sky-400',
        labelClass: 'text-[#0B4DA2] dark:text-sky-400',
      },
      {
        label: 'Chlorine Removal',
        sublabel: 'Filtration stage',
        accentClass: 'bg-slate-300 dark:bg-slate-400',
        labelClass: 'text-slate-900 dark:text-white',
      },
      {
        label: 'Mineral',
        sublabel: 'Mineral stage',
        accentClass: 'bg-[#BE185D] dark:bg-pink-500',
        labelClass: 'text-slate-900 dark:text-pink-300',
      },
    ],
  },
];

interface ComparisonSectionProps {
  isDark: boolean;
  onExploreNoahPlus: () => void;
}

export function ComparisonSection({
  isDark,
  onExploreNoahPlus,
}: ComparisonSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [zoomedCard, setZoomedCard] = useState<ComparisonCard | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!zoomedCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedCard]);

  return (
    <section
      id="comparison-showcase"
      data-section="Section 3: Comparison Tests"
      aria-labelledby="comparison-showcase-heading"
      className="relative w-full scroll-mt-[64px] overflow-hidden border-b border-slate-200/75 bg-gradient-to-b from-[#FFFFFF] via-[#F6FAFF] to-[#FFFFFF] py-14 dark:border-white/[0.08] dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] sm:scroll-mt-[72px] sm:py-16 lg:scroll-mt-[76px] lg:py-20"
    >
      {/* Subtle architectural grid & soft ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-40 dark:opacity-75" />
        <div className="studio-beam-soft absolute right-1/4 -top-24 h-[480px] w-88 -rotate-18" />
        <div
          className="absolute left-1/4 top-0 h-[400px] w-[520px] -translate-x-1/2 rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 right-1/5 h-[400px] w-[480px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(14, 165, 233, 0.09) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(11, 77, 162, 0.07) 0%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <motion.div
          {...inViewRevealProps(prefersReducedMotion)}
          className="grid grid-cols-1 items-end gap-6 border-b border-slate-200/80 pb-8 dark:border-white/10 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-8">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
              Side-by-Side Proof · Verified Live Tests
            </p>
            <h2
              id="comparison-showcase-heading"
              className="mt-2.5 max-w-[24ch] text-balance font-extrabold leading-[1.06] tracking-[-0.032em] text-slate-950 dark:text-white text-[clamp(1.75rem,3.2vw,2.85rem)]"
            >
              Visual Clarity You Can Test Yourself.
            </h2>
            <p className="mt-3.5 max-w-[62ch] text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
              Two unfiltered demonstrations presented side by side so you can
              evaluate clarity, mineral enrichment, and growth directly.
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 lg:col-span-4 lg:items-end lg:text-right">
            <span className="tabular-nums font-grotesk text-2xl font-extrabold tracking-tight text-[#0B4DA2] dark:text-sky-400 sm:text-[26px]">
              2 Verified Demos
            </span>
            <span className="tabular-nums text-[13px] font-medium text-slate-500 dark:text-slate-400">
              3 samples aligned per test view
            </span>
          </div>
        </motion.div>

        {/* Side-by-Side Comparison Cards */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-7">
          {COMPARISON_CARDS.map((card, idx) => {
            const imgFailed = Boolean(failedImages[card.id]);
            return (
              <motion.article
                key={card.id}
                {...inViewRevealProps(prefersReducedMotion, idx * 0.04)}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -3, transition: { duration: 0.16, ease: STUDIO_EASE } }
                }
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/85 bg-white p-5 shadow-[0_20px_52px_-30px_rgba(11,77,162,0.16)] transition-colors duration-300 hover:border-[#0B4DA2]/35 dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_26px_64px_-30px_rgba(0,0,0,0.85)] dark:hover:border-sky-400/35 sm:p-7"
              >
                <span aria-hidden="true" className="studio-rim-top" />
                {/* Card Header & Description */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="flex items-center gap-2 font-semibold text-[#0B4DA2] dark:text-sky-400">
                      <span className="tabular-nums text-slate-400 dark:text-slate-500">
                        {card.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-600"
                      >
                        ·
                      </span>
                      <span>{card.kicker}</span>
                    </span>
                    <span className="tabular-nums font-medium text-slate-500 dark:text-slate-400">
                      {card.sampleCount}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white sm:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-[14.5px] leading-[1.65] text-slate-600 dark:text-slate-300 sm:text-[15px]">
                    {card.description}
                  </p>
                </div>

                {/* Clean 4:3 Demonstration Frame + Aligned 3-Sample Legend */}
                <div className="mt-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-900/5 dark:bg-[#111827] dark:ring-white/10">
                    {imgFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-slate-100 p-6 text-center dark:from-slate-900 dark:to-slate-950">
                        <Droplets className="h-8 w-8 text-[#0B4DA2] dark:text-sky-400" />
                        <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-white">
                          {card.kicker}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {card.title}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [card.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    )}

                    <motion.button
                      type="button"
                      onClick={() => setZoomedCard(card)}
                      aria-label={`View larger ${card.kicker} photo`}
                      {...studioIconTapProps(prefersReducedMotion)}
                      className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition-colors duration-150 hover:bg-white hover:text-[#0B4DA2] focus-visible:outline-2 focus-visible:outline-[#0B4DA2] dark:border-white/15 dark:bg-[#06080D]/75 dark:text-white dark:hover:border-sky-400/60 dark:hover:bg-[#06080D] dark:hover:text-sky-300 dark:focus-visible:outline-sky-400 cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </motion.button>
                  </div>

                  {/* Aligned 3-Sample Breakdown */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
                    {card.columns.map((col) => (
                      <div key={col.label} className="min-w-0 text-center">
                        <span
                          aria-hidden="true"
                          className={`mx-auto mb-2.5 block h-[2px] w-10 rounded-full ${col.accentClass}`}
                        />
                        <p
                          className={`text-[12.5px] font-bold leading-tight tracking-[-0.01em] sm:text-[13.5px] ${col.labelClass}`}
                        >
                          {col.label}
                        </p>
                        <p className="tabular-nums mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400 sm:text-[12px]">
                          {col.sublabel}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <span aria-hidden="true" className="studio-rim-bottom" />
              </motion.article>
            );
          })}
        </div>

        {/* Footnote Disclaimer & Primary Action */}
        <motion.div
          {...inViewRevealProps(prefersReducedMotion, 0.08)}
          className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-slate-200/80 pt-6 dark:border-white/10 lg:flex-row lg:items-center"
        >
          <p className="max-w-[66ch] text-[12.5px] leading-[1.65] text-slate-500 dark:text-slate-400 sm:text-[13px]">
            *Product information shown for the BMP Noah alkaline stage.
            Demonstration results may vary depending on water source, sample and
            test conditions.
          </p>

          <motion.button
            type="button"
            onClick={onExploreNoahPlus}
            {...studioButtonMotionProps(prefersReducedMotion)}
            className="studio-btn-glint group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B4DA2] px-6 text-[13.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(11,77,162,0.5)] transition-colors duration-150 hover:bg-[#083B7E] focus-visible:outline-2 focus-visible:outline-[#0B4DA2] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 dark:focus-visible:outline-sky-400 cursor-pointer sm:w-auto"
          >
            <span>See What Comes With BMP Noah+</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Demonstration Lightbox Modal */}
      <AnimatePresence>
        {zoomedCard && (
          <motion.div
            key="comparison-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="comparison-zoom-title"
            {...backdropMotionProps(prefersReducedMotion)}
            onClick={() => setZoomedCard(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-md dark:bg-black/80 sm:p-6"
          >
            <motion.div
              {...modalPanelMotionProps(prefersReducedMotion)}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/98 shadow-2xl backdrop-blur-md dark:border-white/14 dark:bg-[#0B101A]/98"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
                <div>
                  <p className="text-[12px] font-semibold text-[#0B4DA2] dark:text-sky-400">
                    {zoomedCard.index} · {zoomedCard.kicker}
                  </p>
                  <h3
                    id="comparison-zoom-title"
                    className="mt-0.5 text-lg font-bold tracking-tight text-slate-950 dark:text-white sm:text-xl"
                  >
                    {zoomedCard.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  onClick={() => setZoomedCard(null)}
                  aria-label="Close enlarged demonstration view"
                  {...studioIconTapProps(prefersReducedMotion)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.1] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </motion.button>
              </div>

              <div data-lenis-prevent className="overflow-y-auto p-4 sm:p-6">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-900/5 dark:bg-[#111827] dark:ring-white/10">
                  <img
                    src={zoomedCard.image}
                    alt={zoomedCard.imageAlt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                  {zoomedCard.columns.map((col) => (
                    <div key={col.label} className="text-center">
                      <span
                        aria-hidden="true"
                        className={`mx-auto mb-2 block h-[2px] w-10 rounded-full ${col.accentClass}`}
                      />
                      <p
                        className={`text-[13px] font-bold sm:text-sm ${col.labelClass}`}
                      >
                        {col.label}
                      </p>
                      <p className="tabular-nums mt-0.5 text-[11.5px] text-slate-500 dark:text-slate-400 sm:text-xs">
                        {col.sublabel}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
