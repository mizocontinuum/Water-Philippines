import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Droplets, ShieldCheck } from 'lucide-react';
import { STUDIO_EASE, inViewRevealProps } from '../utils/motion';

interface FeatureSpec {
  label: string;
  value: string;
}

interface LifetimeFeatureItem {
  id: 'alkalite' | 'nanosilver';
  index: string;
  kicker: string;
  chamberLocation: string;
  title: string;
  description: string;
  specs: FeatureSpec[];
  reassurance: string;
}

const LIFETIME_FEATURES: LifetimeFeatureItem[] = [
  {
    id: 'alkalite',
    index: '01',
    kicker: 'Standard · Free Lifetime Feature',
    chamberLocation: 'Lower Mineral Chamber',
    title: 'Alkalite Diskette',
    description:
      'Balances daily drinking water to an approximate pH of 7.5–8.5 while delivering a crisp, naturally smooth taste.',
    specs: [
      { label: 'Target Range', value: 'pH 7.5–8.5*' },
      { label: 'Water Profile', value: 'Crisp & smooth' },
      { label: 'Upgrade Cost', value: '₱0 Included' },
    ],
    reassurance:
      'Included standard in every Waters system—zero separate upgrade fee.',
  },
  {
    id: 'nanosilver',
    index: '02',
    kicker: 'Standard · Free Lifetime Feature',
    chamberLocation: 'Upper Filtration Dome',
    title: 'Nano-Silver Bio Ceramic Filter',
    description:
      'Micro-porous ceramic infused with nano-silver actively inhibits bacterial buildup inside the upper chamber.',
    specs: [
      { label: 'Protection', value: 'Anti-bacterial' },
      { label: 'Stage Layer', value: 'Bio Ceramic' },
      { label: 'Upgrade Cost', value: '₱0 Included' },
    ],
    reassurance:
      'Included standard in every Waters system—zero separate upgrade fee.',
  },
];

function FeatureSchematic({
  id,
  isDark,
}: {
  id: 'alkalite' | 'nanosilver';
  isDark: boolean;
}) {
  if (id === 'alkalite') {
    return (
      <svg
        viewBox="0 0 380 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-36 w-full max-w-[340px] sm:h-40"
      >
        <defs>
          <radialGradient id="alk-ambient" cx="50%" cy="56%" r="50%">
            <stop
              offset="0%"
              stopColor="#38BDF8"
              stopOpacity={isDark ? '0.28' : '0.22'}
            />
            <stop
              offset="60%"
              stopColor={isDark ? '#0EA5E9' : '#0B4DA2'}
              stopOpacity="0.09"
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#0EA5E9' : '#0B4DA2'}
              stopOpacity="0"
            />
          </radialGradient>
          <linearGradient
            id="alk-rim"
            x1="70"
            y1="44"
            x2="310"
            y2="128"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isDark ? '#38BDF8' : '#0B4DA2'} />
            <stop offset="50%" stopColor={isDark ? '#7DD3FC' : '#0284C7'} />
            <stop offset="100%" stopColor={isDark ? '#0284C7' : '#38BDF8'} />
          </linearGradient>
          <linearGradient
            id="alk-top-face"
            x1="190"
            y1="46"
            x2="190"
            y2="112"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isDark ? '#1E293B' : '#FFFFFF'} />
            <stop offset="65%" stopColor={isDark ? '#0F172A' : '#EDF6FF'} />
            <stop offset="100%" stopColor={isDark ? '#0B1324' : '#D7EBFF'} />
          </linearGradient>
          <linearGradient
            id="alk-side-band"
            x1="88"
            y1="92"
            x2="292"
            y2="92"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor={isDark ? '#38BDF8' : '#0B4DA2'}
              stopOpacity="0.26"
            />
            <stop
              offset="50%"
              stopColor={isDark ? '#0284C7' : '#38BDF8'}
              stopOpacity="0.16"
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#38BDF8' : '#0B4DA2'}
              stopOpacity="0.3"
            />
          </linearGradient>
          <filter
            id="alk-shadow"
            x="62"
            y="88"
            width="256"
            height="62"
            filterUnits="userSpaceOnUse"
          >
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <ellipse cx="190" cy="94" rx="148" ry="62" fill="url(#alk-ambient)" />
        <ellipse
          cx="190"
          cy="122"
          rx="96"
          ry="16"
          fill={isDark ? '#000000' : '#0F2355'}
          fillOpacity={isDark ? '0.55' : '0.14'}
          filter="url(#alk-shadow)"
        />

        <ellipse
          cx="190"
          cy="86"
          rx="132"
          ry="44"
          stroke={isDark ? '#38BDF8' : '#0B4DA2'}
          strokeOpacity={isDark ? '0.22' : '0.14'}
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        <path
          d="M88 82V96C88 113.673 133.667 128 190 128C246.333 128 292 113.673 292 96V82H88Z"
          fill="url(#alk-side-band)"
          stroke="url(#alk-rim)"
          strokeOpacity="0.82"
          strokeWidth="1.6"
        />

        <ellipse
          cx="190"
          cy="82"
          rx="102"
          ry="32"
          fill="url(#alk-top-face)"
          stroke="url(#alk-rim)"
          strokeWidth="1.8"
        />

        <ellipse
          cx="190"
          cy="82"
          rx="76"
          ry="23"
          fill={isDark ? '#0F172A' : '#FFFFFF'}
          fillOpacity="0.72"
          stroke={isDark ? '#38BDF8' : '#0B4DA2'}
          strokeOpacity={isDark ? '0.35' : '0.25'}
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <ellipse
          cx="190"
          cy="82"
          rx="48"
          ry="14"
          fill={isDark ? '#162238' : '#E8F3FF'}
          stroke={isDark ? '#7DD3FC' : '#0284C7'}
          strokeOpacity="0.52"
          strokeWidth="1.4"
        />

        <ellipse
          cx="190"
          cy="82"
          rx="22"
          ry="6.5"
          fill={isDark ? '#38BDF8' : '#0B4DA2'}
          fillOpacity={isDark ? '0.24' : '0.14'}
          stroke={isDark ? '#7DD3FC' : '#0B4DA2'}
          strokeWidth="1.4"
        />

        <path
          d="M128 60L104 34H42"
          stroke={isDark ? '#7DD3FC' : '#0B4DA2'}
          strokeOpacity={isDark ? '0.55' : '0.4'}
          strokeWidth="1.2"
        />
        <circle cx="128" cy="60" r="2.8" fill={isDark ? '#38BDF8' : '#0B4DA2'} />
        <text
          x="42"
          y="27"
          fill={isDark ? '#7DD3FC' : '#0B4DA2'}
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.04em"
        >
          ~pH 7.5–8.5
        </text>

        <path
          d="M254 96L282 126H342"
          stroke={isDark ? '#38BDF8' : '#0284C7'}
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />
        <circle cx="254" cy="96" r="2.8" fill={isDark ? '#38BDF8' : '#0284C7'} />
        <text
          x="272"
          y="142"
          fill={isDark ? '#94A3B8' : '#475569'}
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.02em"
        >
          Mineral Ring
        </text>

        <circle
          cx="152"
          cy="40"
          r="2.5"
          fill={isDark ? '#7DD3FC' : '#38BDF8'}
          fillOpacity="0.7"
        />
        <circle
          cx="222"
          cy="34"
          r="3.2"
          fill={isDark ? '#38BDF8' : '#0B4DA2'}
          fillOpacity={isDark ? '0.55' : '0.35'}
        />
        <circle
          cx="242"
          cy="52"
          r="2"
          fill={isDark ? '#BAE6FD' : '#0284C7'}
          fillOpacity="0.6"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 380 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-36 w-full max-w-[340px] sm:h-40"
    >
      <defs>
        <radialGradient id="cer-ambient" cx="50%" cy="54%" r="50%">
          <stop
            offset="0%"
            stopColor={isDark ? '#38BDF8' : '#0B4DA2'}
            stopOpacity={isDark ? '0.24' : '0.18'}
          />
          <stop
            offset="62%"
            stopColor={isDark ? '#0EA5E9' : '#38BDF8'}
            stopOpacity="0.08"
          />
          <stop
            offset="100%"
            stopColor={isDark ? '#0EA5E9' : '#0B4DA2'}
            stopOpacity="0"
          />
        </radialGradient>
        <linearGradient
          id="cer-dome-fill"
          x1="145"
          y1="30"
          x2="235"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={isDark ? '#1E293B' : '#FFFFFF'} />
          <stop offset="52%" stopColor={isDark ? '#0F172A' : '#F1F7FF'} />
          <stop offset="100%" stopColor={isDark ? '#09101E' : '#CFE4FF'} />
        </linearGradient>
        <linearGradient
          id="cer-core-fill"
          x1="190"
          y1="54"
          x2="190"
          y2="118"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={isDark ? '#162238' : '#FFFFFF'} />
          <stop offset="100%" stopColor={isDark ? '#0B1324' : '#E0F0FF'} />
        </linearGradient>
        <filter
          id="cer-shadow"
          x="96"
          y="102"
          width="188"
          height="48"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <ellipse cx="190" cy="92" rx="142" ry="60" fill="url(#cer-ambient)" />
      <ellipse
        cx="190"
        cy="128"
        rx="72"
        ry="12"
        fill={isDark ? '#000000' : '#0F2355'}
        fillOpacity={isDark ? '0.55' : '0.14'}
        filter="url(#cer-shadow)"
      />

      <path
        d="M114 114C114 66 146 28 190 28C234 28 266 66 266 114"
        stroke={isDark ? '#38BDF8' : '#0B4DA2'}
        strokeOpacity={isDark ? '0.26' : '0.18'}
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />

      <path
        d="M132 114C132 72 156 42 190 42C224 42 248 72 248 114H132Z"
        fill="url(#cer-dome-fill)"
        stroke={isDark ? '#38BDF8' : '#0B4DA2'}
        strokeOpacity="0.86"
        strokeWidth="1.8"
      />

      <path
        d="M150 96C153 71 166 56 180 51"
        stroke={isDark ? '#BAE6FD' : '#FFFFFF'}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeOpacity={isDark ? '0.65' : '0.9'}
      />

      <path
        d="M152 114C152 84 168 62 190 62C212 62 228 84 228 114H152Z"
        fill="url(#cer-core-fill)"
        stroke={isDark ? '#7DD3FC' : '#0284C7'}
        strokeOpacity="0.56"
        strokeWidth="1.4"
        strokeDasharray="4 2.5"
      />

      <rect
        x="122"
        y="114"
        width="136"
        height="14"
        rx="7"
        fill={isDark ? '#162238' : '#E5F0FF'}
        stroke={isDark ? '#38BDF8' : '#0B4DA2'}
        strokeOpacity="0.68"
        strokeWidth="1.6"
      />
      <rect
        x="156"
        y="128"
        width="68"
        height="6"
        rx="3"
        fill={isDark ? '#38BDF8' : '#0B4DA2'}
        fillOpacity={isDark ? '0.24' : '0.18'}
      />

      <circle
        cx="172"
        cy="88"
        r="2.3"
        fill={isDark ? '#7DD3FC' : '#0B4DA2'}
        fillOpacity={isDark ? '0.7' : '0.5'}
      />
      <circle
        cx="190"
        cy="80"
        r="2.8"
        fill={isDark ? '#38BDF8' : '#0284C7'}
        fillOpacity={isDark ? '0.9' : '0.72'}
      />
      <circle
        cx="208"
        cy="88"
        r="2.3"
        fill={isDark ? '#7DD3FC' : '#0B4DA2'}
        fillOpacity={isDark ? '0.7' : '0.5'}
      />
      <circle
        cx="180"
        cy="100"
        r="2"
        fill={isDark ? '#BAE6FD' : '#0284C7'}
        fillOpacity="0.65"
      />
      <circle
        cx="200"
        cy="100"
        r="2"
        fill={isDark ? '#BAE6FD' : '#0284C7'}
        fillOpacity="0.65"
      />

      <path
        d="M148 64L118 36H42"
        stroke={isDark ? '#7DD3FC' : '#0B4DA2'}
        strokeOpacity={isDark ? '0.55' : '0.4'}
        strokeWidth="1.2"
      />
      <circle cx="148" cy="64" r="2.8" fill={isDark ? '#38BDF8' : '#0B4DA2'} />
      <text
        x="42"
        y="29"
        fill={isDark ? '#7DD3FC' : '#0B4DA2'}
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.04em"
      >
        Nano-Silver Shell
      </text>

      <path
        d="M224 94L266 122H344"
        stroke={isDark ? '#38BDF8' : '#0284C7'}
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <circle cx="224" cy="94" r="2.8" fill={isDark ? '#38BDF8' : '#0284C7'} />
      <text
        x="266"
        y="140"
        fill={isDark ? '#94A3B8' : '#475569'}
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.02em"
      >
        Anti-Bacterial
      </text>
    </svg>
  );
}

interface LifetimeFeaturesSectionProps {
  isDark: boolean;
}

export function LifetimeFeaturesSection({
  isDark,
}: LifetimeFeaturesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="lifetime-features"
      data-section="Section 2: Included Lifetime Features"
      aria-labelledby="lifetime-features-heading"
      className="relative w-full scroll-mt-[64px] overflow-hidden border-b border-slate-200/75 bg-gradient-to-b from-[#FFFFFF] via-[#F4F9FF] to-[#FFFFFF] py-14 dark:border-white/[0.08] dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] sm:scroll-mt-[72px] sm:py-16 lg:scroll-mt-[76px] lg:py-20"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-45 dark:opacity-75" />
        <div className="studio-beam-soft absolute left-1/4 -top-24 h-[480px] w-88 -rotate-18" />
        <div
          className="absolute -right-28 top-6 h-[440px] w-[440px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -left-24 bottom-0 h-[400px] w-[480px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(14, 165, 233, 0.09) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(11, 77, 162, 0.08) 0%, transparent 72%)',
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
              Standard Equipment · Free Lifetime Features
            </p>
            <h2
              id="lifetime-features-heading"
              className="mt-2.5 max-w-[23ch] text-balance font-extrabold leading-[1.06] tracking-[-0.032em] text-slate-950 dark:text-white text-[clamp(1.75rem,3.2vw,2.85rem)]"
            >
              Built Into Every System. Never Sold as Add-Ons.
            </h2>
            <p className="mt-3.5 max-w-[60ch] text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
              Two specialized filtration layers come standard as{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Free Lifetime Features
              </strong>
              —engineered directly into every Noah unit rather than reserved as
              paid upgrades.
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 lg:col-span-4 lg:items-end lg:text-right">
            <span className="tabular-nums font-grotesk text-2xl font-extrabold tracking-tight text-[#0B4DA2] dark:text-sky-400 sm:text-[28px]">
              ₱0 Extra Cost
            </span>
            <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
              Built into every Noah Series system
            </span>
          </div>
        </motion.div>

        {/* Dual Hardware Feature Grid */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-7">
          {LIFETIME_FEATURES.map((item, idx) => (
            <motion.article
              key={item.id}
              {...inViewRevealProps(prefersReducedMotion, idx * 0.04)}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.16, ease: STUDIO_EASE } }
              }
              className="relative flex w-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white shadow-[0_22px_54px_-30px_rgba(11,77,162,0.18)] transition-colors duration-300 hover:border-[#0B4DA2]/35 dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_28px_68px_-30px_rgba(0,0,0,0.88)] dark:hover:border-sky-400/35"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              {/* Seamless Studio Chamber Viewport */}
              <div className="relative w-full border-b border-slate-200/70 bg-gradient-to-b from-[#EDF5FF] via-[#F7FAFF] to-white px-5 pt-5 pb-3 dark:border-white/[0.07] dark:from-[#111A2C] dark:via-[#0E1523] dark:to-[#0C1018] sm:px-7 sm:pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <span className="flex items-center gap-2 font-semibold text-[#0B4DA2] dark:text-sky-400">
                    <span className="tabular-nums text-slate-400 dark:text-slate-500">
                      {item.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-slate-300 dark:text-slate-600"
                    >
                      ·
                    </span>
                    <span>{item.kicker}</span>
                  </span>
                  <span className="tabular-nums font-medium text-slate-500 dark:text-slate-400">
                    {item.chamberLocation}
                  </span>
                </div>

                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -4, 0] }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 5.4 + idx * 0.6,
                    ease: 'easeInOut',
                  }}
                  className="mt-3 flex items-center justify-center py-1.5"
                >
                  <FeatureSchematic id={item.id} isDark={isDark} />
                </motion.div>
              </div>

              {/* Structured Editorial Details & Specification Breakdown */}
              <div className="flex flex-1 flex-col justify-between px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white sm:text-[23px]">
                      {item.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-sky-100 bg-sky-50/90 text-[#0B4DA2] dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-400"
                    >
                      {item.id === 'alkalite' ? (
                        <Droplets className="h-4.5 w-4.5" />
                      ) : (
                        <ShieldCheck className="h-4.5 w-4.5" />
                      )}
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-[48ch] text-[15px] leading-[1.68] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Hairline Technical Specs */}
                  <dl className="grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10 sm:gap-4">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="min-w-0">
                        <dt className="truncate text-[11.5px] font-medium text-slate-400 dark:text-slate-500">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 truncate tabular-nums text-[13.5px] font-bold text-slate-900 dark:text-slate-100">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Lifetime Inclusion Confirmation */}
                  <div className="mt-4 flex items-start gap-2 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-sky-400"
                    />
                    <p className="text-[13.5px] font-semibold leading-snug text-[#0B4DA2] dark:text-sky-400">
                      {item.reassurance}
                    </p>
                  </div>
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
