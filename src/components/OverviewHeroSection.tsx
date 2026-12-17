import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Check, ChevronRight, CreditCard } from 'lucide-react';
import bmp1000Img from '../assets/images/waters_bmp_1000_cutout.png';
import { WaterDropSvg } from './WaterDropSvg';
import {
  DURATION_SLOW,
  STUDIO_EASE,
  studioButtonMotionProps,
  studioTapProps,
  tabIndicatorTransition,
} from '../utils/motion';

interface SystemStage {
  id: string;
  index: string;
  title: string;
  summary: string;
  metric: string;
  pinTop: string;
  pinLeft: string;
  glowTop: string;
}

const SYSTEM_STAGES: SystemStage[] = [
  {
    id: 'filtration',
    index: '01',
    title: 'Micro-Ceramic Filtration',
    summary:
      'Fine-pore ceramic dome and activated carbon stages purify tap water cleanly with zero power.',
    metric: 'Non-electric gravity',
    pinTop: '19%',
    pinLeft: '76%',
    glowTop: '22%',
  },
  {
    id: 'mineral',
    index: '02',
    title: 'Bio-Mineral Enrichment',
    summary:
      'Natural bio-mineral stones replenish essential trace minerals for crisp freshness in the glass tank.',
    metric: '20+ trace minerals',
    pinTop: '50%',
    pinLeft: '20%',
    glowTop: '51%',
  },
  {
    id: 'alkaline',
    index: '03',
    title: 'Balanced Alkaline pH',
    summary:
      'Alkaline conditioning maintains an approximate pH 7.5–8.5 balance through the stainless faucet.',
    metric: '~pH 7.5–8.5 balanced',
    pinTop: '68%',
    pinLeft: '74%',
    glowTop: '69%',
  },
];

const CORE_BENEFITS = [
  'Zero Electricity Required',
  'Multi-Stage Purification',
  'Complete System Included',
  'Parts & Service Support',
];

interface OverviewHeroSectionProps {
  isDark: boolean;
  onApplyInstallment: () => void;
  onExploreModels: () => void;
}

export function OverviewHeroSection({
  isDark,
  onApplyInstallment,
  onExploreModels,
}: OverviewHeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStageId, setSelectedStageId] = useState<string>('filtration');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const sectionRef = useRef<HTMLElement | null>(null);
  const tiltRafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const beamDriftY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const auroraDriftY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current);
      }
    };
  }, []);

  const activeStage =
    SYSTEM_STAGES.find((stage) => stage.id === selectedStageId) ??
    SYSTEM_STAGES[0];

  return (
    <section
      ref={sectionRef}
      id="top"
      data-section="Section 1: Overview Hero"
      aria-label="Bio-Mineral Pot BMP Noah Series Overview"
      className="relative flex w-full scroll-mt-[64px] sm:scroll-mt-[72px] lg:scroll-mt-[76px] flex-col justify-center overflow-hidden border-b border-slate-200/75 bg-gradient-to-b from-[#EAF3FF] via-[#F6FAFF] to-[#FFFFFF] dark:border-white/[0.08] dark:from-[#04060B] dark:via-[#070B14] dark:to-[#04060B] lg:min-h-[calc(100svh-76px)]"
    >
      {/* Higgsfield-Inspired Studio Light Beams & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="grid-tex absolute inset-0 opacity-55 dark:opacity-85" />
        <motion.div
          style={prefersReducedMotion ? undefined : { y: beamDriftY }}
          className="absolute inset-0 will-change-transform"
        >
          <div className="studio-beam-sky absolute -left-24 -top-28 h-[560px] w-96 -rotate-18" />
          <div className="studio-beam-soft absolute left-1/3 -top-32 h-[580px] w-88 -rotate-18" />
          <div className="studio-beam-cyan absolute -right-12 -top-24 h-[560px] w-96 -rotate-18" />
        </motion.div>
        <motion.div
          style={prefersReducedMotion ? undefined : { y: auroraDriftY }}
          className="aurora-mid opacity-80 will-change-transform"
        />
        <div
          className="absolute -left-24 -top-28 h-[500px] w-[500px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 right-0 h-[480px] w-[560px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(11, 77, 162, 0.12) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-11">
          {/* Left Editorial Column — Balanced 5-Col Measure */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: STUDIO_EASE,
            }}
            className="lg:col-span-5"
          >
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0B4DA2] dark:text-sky-400">
              Bio-Mineral Pot · BMP Noah Series
            </p>

            <h1 className="mt-3.5 max-w-[16ch] text-balance font-extrabold leading-[1.03] tracking-[-0.04em] text-slate-950 dark:text-white text-[clamp(2.1rem,3.9vw,3.45rem)]">
              Pure Mineral Water.{' '}
              <span className="text-[#0B4DA2] dark:bg-gradient-to-r dark:from-sky-300 dark:via-sky-400 dark:to-blue-400 dark:bg-clip-text dark:text-transparent">
                Engineered Beyond the Glass.
              </span>
            </h1>

            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
              The Bio-Mineral Pot Noah+ unites multi-stage gravity purification,
              natural mineral conditioning, non-electric operation, and lifetime
              parts support inside one countertop system built for Filipino homes.
            </p>

            {/* Clean 2x2 Architectural Benefits */}
            <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
              {CORE_BENEFITS.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.16,
                    delay: prefersReducedMotion ? 0 : 0.04 + idx * 0.025,
                    ease: STUDIO_EASE,
                  }}
                  className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-800 dark:text-slate-200"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#0B4DA2]/10 text-[#0B4DA2] dark:bg-sky-400/15 dark:text-sky-400">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            {/* Open Hairline-Divided Installment & Primary CTA Strip */}
            <div className="mt-8 border-t border-slate-200/85 pt-6 dark:border-white/10">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
                    As low as
                  </span>
                  <span className="tabular-nums font-grotesk text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#0B4DA2] dark:text-white sm:text-[34px]">
                    ₱1,250/mo
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[13px] font-medium text-slate-600 dark:text-slate-400">
                  <span className="tabular-nums font-semibold text-slate-800 dark:text-sky-300">
                    ₱1,888 downpayment
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-slate-300 dark:text-slate-600"
                  >
                    ·
                  </span>
                  <span>Service support</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <motion.button
                  type="button"
                  onClick={onApplyInstallment}
                  {...studioButtonMotionProps(prefersReducedMotion)}
                  className="studio-btn-glint inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B4DA2] px-6 text-[13.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(11,77,162,0.55)] transition-colors duration-150 hover:bg-[#083B7E] dark:bg-white dark:text-slate-950 dark:shadow-[0_14px_34px_-10px_rgba(56,189,248,0.45)] dark:hover:bg-sky-100 cursor-pointer sm:w-auto"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Apply for Installment</span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onExploreModels}
                  {...studioTapProps(prefersReducedMotion)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-slate-200/90 bg-white px-5 text-[13.5px] font-semibold text-slate-800 shadow-2xs transition-colors duration-150 hover:border-[#0B4DA2]/40 hover:text-[#0B4DA2] dark:border-white/14 dark:bg-white/[0.04] dark:text-white dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/[0.08] cursor-pointer sm:w-auto"
                >
                  <span>See Noah Models &amp; Prices</span>
                  <ArrowRight className="h-4 w-4 dark:text-sky-400" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Dual-Theme Interactive 3D Hardware Card */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : DURATION_SLOW,
              delay: prefersReducedMotion ? 0 : 0.03,
              ease: STUDIO_EASE,
            }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/85 bg-white shadow-[0_34px_80px_-28px_rgba(11,77,162,0.18),0_4px_16px_-6px_rgba(15,23,42,0.05)] dark:border-white/12 dark:bg-[#0B101A] dark:shadow-[0_38px_90px_-28px_rgba(0,0,0,0.88)]">
              <span aria-hidden="true" className="studio-rim-top" />
              {/* Unified Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-r from-[#F4F9FF] via-[#FAFDFE] to-white px-4 py-4 dark:border-white/[0.08] dark:bg-none dark:bg-white/[0.02] sm:px-7 sm:py-4.5">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.03em] text-[#0B4DA2] dark:text-sky-400">
                    Inside Your Waters Unit
                  </p>
                  <h2 className="mt-0.5 text-base font-bold tracking-[-0.02em] text-slate-950 dark:text-white sm:text-[21px]">
                    More Than What You See in the Glass.
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    BMP 1000 Noah+
                  </p>
                  <p className="tabular-nums text-[12px] font-semibold text-[#0B4DA2] dark:text-sky-400">
                    25,800.00 Php
                  </p>
                </div>
              </div>

              {/* Side-by-Side Split */}
              <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
                {/* Left: Volumetric Studio Product Chamber */}
                <div
                  onPointerMove={(e) => {
                    if (prefersReducedMotion) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const nx = (e.clientX - rect.left) / rect.width - 0.5;
                    const ny = (e.clientY - rect.top) / rect.height - 0.5;
                    if (tiltRafRef.current !== null) {
                      window.cancelAnimationFrame(tiltRafRef.current);
                    }
                    tiltRafRef.current = window.requestAnimationFrame(() => {
                      setTilt({
                        rx: -ny * 10,
                        ry: nx * 16,
                        px: nx * 14,
                        py: ny * 10,
                      });
                    });
                  }}
                  onPointerLeave={() => {
                    if (tiltRafRef.current !== null) {
                      window.cancelAnimationFrame(tiltRafRef.current);
                      tiltRafRef.current = null;
                    }
                    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
                  }}
                  className="relative flex min-h-[280px] touch-pan-y items-center justify-center overflow-hidden bg-gradient-to-b from-[#ECF4FF] via-[#F6FAFF] to-[#FFFFFF] px-4 py-6 dark:from-[#11192A] dark:via-[#0B101B] dark:to-[#080B12] md:col-span-6 md:min-h-[340px] lg:min-h-[360px]"
                  style={{
                    perspective: '1250px',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Dual Studio Key-Light */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      transform: `translate3d(calc(-50% + ${tilt.px * 0.45}px), calc(-50% + ${tilt.py * 0.35}px), -42px)`,
                      background: isDark
                        ? 'radial-gradient(ellipse at 50% 42%, rgba(56, 189, 248, 0.28) 0%, rgba(11, 77, 162, 0.18) 48%, transparent 74%)'
                        : 'radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.92) 0%, rgba(11, 77, 162, 0.16) 50%, transparent 74%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-[46%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
                    style={{
                      transform: `translate3d(calc(-50% - ${tilt.px * 0.35}px), calc(-50% - ${tilt.py * 0.25}px), -72px)`,
                      background: isDark
                        ? 'radial-gradient(circle at 50% 45%, rgba(14, 165, 233, 0.22) 0%, transparent 70%)'
                        : 'radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.18) 0%, transparent 70%)',
                    }}
                  />

                  {/* Depth-of-Field Floating 3D Water Droplets */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: [0, -7, 0],
                            x: -tilt.px * 0.45,
                          }
                    }
                    transition={{
                      y: { repeat: Infinity, duration: 4.8, ease: 'easeInOut' },
                      x: { type: 'spring', stiffness: 140, damping: 20 },
                    }}
                    className="pointer-events-none absolute left-[12%] top-[16%] z-0 h-7 w-6 opacity-60 blur-[0.7px]"
                    style={{
                      transform: 'translateZ(-32px) rotate(-14deg)',
                    }}
                  >
                    <WaterDropSvg idPrefix="s1-bg" showCaustic={false} />
                  </motion.div>

                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: [0, -9, 0],
                            x: tilt.px * 1.1,
                          }
                    }
                    transition={{
                      y: { repeat: Infinity, duration: 4.1, ease: 'easeInOut' },
                      x: { type: 'spring', stiffness: 150, damping: 18 },
                    }}
                    className="pointer-events-none absolute bottom-[14%] right-[8%] z-0 h-6 w-5 opacity-85"
                    style={{
                      transform: 'translateZ(18px) rotate(12deg)',
                      filter: isDark
                        ? 'drop-shadow(0 12px 18px rgba(56, 189, 248, 0.32))'
                        : 'drop-shadow(0 12px 16px rgba(11, 77, 162, 0.22))',
                    }}
                  >
                    <WaterDropSvg idPrefix="s1-fg" showCaustic={false} />
                  </motion.div>

                  {/* 3D Volumetric Studio Floor Disc */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center justify-center"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      className="absolute h-10 w-48 rounded-[100%] border"
                      style={{
                        transform: `translate3d(${-tilt.px * 0.2}px, 2px, -20px)`,
                        borderColor: isDark
                          ? 'rgba(56, 189, 248, 0.32)'
                          : 'rgba(255, 255, 255, 0.9)',
                        background: isDark
                          ? 'radial-gradient(ellipse at 50% 45%, rgba(56,189,248,0.22) 0%, rgba(11,77,162,0.12) 62%, transparent 88%)'
                          : 'radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.72) 0%, rgba(56,189,248,0.16) 62%, transparent 88%)',
                        boxShadow: isDark
                          ? '0 10px 30px -10px rgba(56, 189, 248, 0.35)'
                          : '0 10px 26px -10px rgba(11, 77, 162, 0.22)',
                      }}
                    />
                    {!prefersReducedMotion && (
                      <motion.div
                        animate={{
                          scale: [0.95, 1.09, 0.95],
                          opacity: [0.38, 0.12, 0.38],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 4.4,
                          ease: 'easeInOut',
                        }}
                        className="absolute h-9 w-52 rounded-[100%] border border-[#0B4DA2]/25 dark:border-sky-400/30"
                      />
                    )}
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              scaleX: [1, 0.89, 1],
                              opacity: [0.85, 0.55, 0.85],
                            }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: 4.4,
                        ease: 'easeInOut',
                      }}
                      className="h-5 w-40 rounded-[100%] blur-md"
                      style={{
                        transform: `translateX(${-tilt.px * 0.25}px)`,
                        background: isDark
                          ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(56,189,248,0.16) 52%, transparent 76%)'
                          : 'radial-gradient(ellipse at center, rgba(15,35,85,0.28) 0%, rgba(11,77,162,0.10) 50%, transparent 76%)',
                      }}
                    />
                  </div>

                  {/* Interactive 3D Spring-Tilting & Levitating Cutout */}
                  <motion.div
                    animate={{
                      rotateX: tilt.rx,
                      rotateY: tilt.ry,
                      x: tilt.px * 0.3,
                      y: prefersReducedMotion ? 0 : [0, -7, 0],
                      z: 24,
                    }}
                    transition={{
                      rotateX: { type: 'spring', stiffness: 185, damping: 22 },
                      rotateY: { type: 'spring', stiffness: 185, damping: 22 },
                      x: { type: 'spring', stiffness: 185, damping: 22 },
                      y: prefersReducedMotion
                        ? { duration: 0.2 }
                        : { repeat: Infinity, duration: 4.4, ease: 'easeInOut' },
                    }}
                    className="relative z-10 flex h-[215px] items-center justify-center sm:h-[260px]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 h-28 w-36 -translate-x-1/2 -translate-y-1/2 -z-10 rounded-full transition-[top,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        top: activeStage.glowTop,
                        transform: 'translate(-50%, -50%) translateZ(-12px)',
                        background: isDark
                          ? 'radial-gradient(circle, rgba(56, 189, 248, 0.42) 0%, rgba(11, 77, 162, 0.16) 50%, transparent 74%)'
                          : 'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(11, 77, 162, 0.12) 50%, transparent 74%)',
                      }}
                    />

                    <img
                      src={bmp1000Img}
                      alt="Waters Bio-Mineral Pot BMP 1000 Noah+"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="h-full w-auto select-none object-contain"
                      style={{
                        transform: 'translateZ(20px)',
                        filter: isDark
                          ? 'drop-shadow(0 24px 28px rgba(0, 0, 0, 0.6)) contrast(1.04) saturate(1.06)'
                          : 'drop-shadow(0 22px 24px rgba(15, 35, 85, 0.22)) contrast(1.04) saturate(1.07)',
                      }}
                    />

                    {/* Perimeter Numbered Target Pins */}
                    {SYSTEM_STAGES.map((stage) => {
                      const isActive = stage.id === activeStage.id;
                      return (
                        <motion.button
                          key={stage.id}
                          type="button"
                          onClick={() => setSelectedStageId(stage.id)}
                          aria-label={`Inspect ${stage.index} ${stage.title}`}
                          aria-pressed={isActive}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                          transition={{ duration: 0.12 }}
                          style={{
                            top: stage.pinTop,
                            left: stage.pinLeft,
                            transform: 'translate(-50%, -50%) translateZ(48px)',
                          }}
                          className="group absolute flex min-h-[44px] min-w-[44px] items-center justify-center p-1.5 cursor-pointer focus:outline-none"
                        >
                          {isActive && (
                            <span className="hotspot-ping absolute inset-1 rounded-full bg-[#0B4DA2]/35 dark:bg-sky-400/45" />
                          )}
                          <span
                            className={`tabular-nums relative flex items-center justify-center rounded-full border font-bold tracking-tight transition-all duration-200 ${
                              isActive
                                ? 'h-6 w-6 border-white bg-[#0B4DA2] text-[10px] text-white shadow-[0_6px_16px_-4px_rgba(11,77,162,0.65)] ring-2 ring-[#0B4DA2]/25 scale-105 dark:bg-sky-400 dark:text-slate-950 dark:shadow-[0_6px_18px_-2px_rgba(56,189,248,0.7)] dark:ring-sky-400/35'
                                : 'h-5 w-5 border-white/95 bg-white/92 text-[9px] text-slate-700 shadow-[0_4px_12px_-3px_rgba(15,35,85,0.28)] backdrop-blur-sm group-hover:scale-110 group-hover:border-[#0B4DA2] group-hover:bg-[#0B4DA2] group-hover:text-white dark:border-white/40 dark:bg-slate-900/90 dark:text-slate-200 dark:shadow-[0_4px_12px_-3px_rgba(0,0,0,0.65)] dark:group-hover:border-sky-300 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950'
                            }`}
                          >
                            {stage.index}
                          </span>
                        </motion.button>
                      );
                    })}
                  </motion.div>
                </div>

                {/* Right: Spacious Interactive System Details Stack */}
                <div
                  role="tablist"
                  aria-label="Inside BMP Noah filtration stages"
                  className="flex flex-col justify-stretch divide-y divide-slate-100 border-t border-slate-100 bg-white dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#0B0F17] md:col-span-6 md:border-l md:border-t-0"
                >
                  {SYSTEM_STAGES.map((stage) => {
                    const isActive = stage.id === activeStage.id;
                    return (
                      <motion.button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedStageId(stage.id)}
                        {...studioTapProps(prefersReducedMotion)}
                        className={`group relative flex flex-1 flex-col justify-center px-4 py-4 text-left transition-colors duration-150 cursor-pointer sm:px-6 sm:py-4.5 ${
                          isActive
                            ? 'bg-gradient-to-r from-sky-50/90 via-sky-50/45 to-white dark:from-sky-500/14 dark:via-sky-500/5 dark:to-transparent'
                            : 'bg-white hover:bg-slate-50/85 dark:bg-transparent dark:hover:bg-white/[0.03]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={prefersReducedMotion ? undefined : 'heroStageActiveBar'}
                            transition={tabIndicatorTransition(prefersReducedMotion)}
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 w-[2.5px] rounded-r-full bg-[#0B4DA2] dark:bg-sky-400"
                          />
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`tabular-nums inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10.5px] font-bold transition-colors duration-150 ${
                                isActive
                                  ? 'bg-[#0B4DA2] text-white shadow-[0_6px_14px_-4px_rgba(11,77,162,0.55)] dark:bg-sky-400 dark:text-slate-950 dark:shadow-[0_6px_16px_-4px_rgba(56,189,248,0.6)]'
                                  : 'bg-slate-100 text-slate-500 group-hover:bg-sky-50 group-hover:text-[#0B4DA2] dark:bg-white/[0.06] dark:text-slate-400 dark:group-hover:bg-sky-400/15 dark:group-hover:text-sky-300'
                              }`}
                            >
                              {stage.index}
                            </span>
                            <span
                              className={`text-[14px] font-bold tracking-[-0.015em] transition-colors ${
                                isActive
                                  ? 'text-[#0B4DA2] dark:text-white'
                                  : 'text-slate-900 group-hover:text-[#0B4DA2] dark:text-slate-200 dark:group-hover:text-white'
                              }`}
                            >
                              {stage.title}
                            </span>
                          </span>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                              isActive
                                ? 'translate-x-0.5 text-[#0B4DA2] dark:text-sky-400'
                                : 'text-slate-300 group-hover:translate-x-0.5 group-hover:text-slate-500 dark:text-slate-600 dark:group-hover:text-slate-400'
                            }`}
                          />
                        </div>

                        <p className="mt-2 pl-8.5 text-[13px] leading-[1.58] text-slate-600 dark:text-slate-400">
                          {stage.summary}
                        </p>

                        <p
                          className={`tabular-nums mt-2 pl-8.5 text-[11.5px] font-semibold ${
                            isActive
                              ? 'text-[#0B4DA2] dark:text-sky-400'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {stage.metric}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              <span aria-hidden="true" className="studio-rim-bottom" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
