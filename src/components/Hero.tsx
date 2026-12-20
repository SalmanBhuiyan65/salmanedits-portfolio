import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Play, ArrowUpRight, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';

interface HeroProps {
  onOpenBooking: (presetPlan?: string) => void;
  onPlayShowreel: () => void;
}

export function Hero({ onOpenBooking, onPlayShowreel }: HeroProps) {
  const { hero, stats } = PORTFOLIO_CONFIG;
  const [targetIdx, setTargetIdx] = useState(0);
  const showreelRef = useRef<HTMLDivElement>(null);

  const handleShowreelPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!showreelRef.current) return;
    const rect = showreelRef.current.getBoundingClientRect();
    showreelRef.current.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    showreelRef.current.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTargetIdx((prev) => (prev + 1) % hero.cyclingTargets.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [hero.cyclingTargets.length]);

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-12 sm:pt-40 sm:pb-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <div className="glass-surface inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-center sm:px-4">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FF5E1A]" />
            <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-[#F5F2EB] sm:text-xs sm:tracking-widest">
              {hero.eyebrow}
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mx-auto max-w-4xl text-center font-display text-[32px] font-extrabold leading-[1.1] tracking-tight text-balance text-[#F5F2EB] sm:text-6xl sm:leading-[1.04] lg:text-7xl"
        >
          {hero.headlineLine1}{' '}
          <span className="relative inline-block bg-gradient-to-r from-[#FF5E1A] via-[#FF9E44] to-[#FF5E1A] bg-clip-text text-transparent">
            {hero.headlineHighlight}
          </span>
          <br />
          {hero.headlineLine2}
        </motion.h1>

        {/* Playfield-inspired Animated Cycling Line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-5 flex flex-col items-center justify-center gap-1.5 text-center text-sm font-medium text-[#9E9890] sm:flex-row sm:flex-wrap sm:gap-2 sm:text-lg"
        >
          <LayoutGroup>
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            >
              Engineered for
            </motion.span>
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="relative inline-flex h-8 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#161412]/80 px-4 whitespace-nowrap backdrop-blur-md"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={hero.cyclingTargets[targetIdx]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block font-semibold text-[#FF9E44]"
                >
                  {hero.cyclingTargets[targetIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.span>
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            >
              that refuse to get skipped.
            </motion.span>
          </LayoutGroup>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-[#9E9890] sm:text-base"
        >
          {hero.subheadline}
        </motion.p>

        {/* Personal Brand Intro Chip (Salman Bhuiyan) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.21 }}
          className="mt-6 flex justify-center"
        >
          <div className="glass-surface inline-flex items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5">
            <img
              src={PORTFOLIO_CONFIG.brand.avatar}
              alt={PORTFOLIO_CONFIG.brand.fullName}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-[#FF5E1A]/60"
            />
            <div className="text-left">
              <p className="font-display text-xs font-bold text-[#F5F2EB] sm:text-sm">
                {PORTFOLIO_CONFIG.brand.fullName}
              </p>
              <p className="font-mono text-[10px] text-[#FF9E44]">
                {PORTFOLIO_CONFIG.brand.role}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Dual Conversion CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4"
        >
          <button
            onClick={() => onOpenBooking()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5E1A] px-7 py-3.5 text-base font-bold text-[#0C0B0A] shadow-[0_0_36px_rgba(255,94,26,0.45)] transition-all hover:scale-[1.03] hover:bg-[#FF9E44] active:scale-[0.98] sm:w-auto cursor-pointer"
          >
            <span>{hero.primaryCta}</span>
            <ArrowUpRight className="h-5 w-5" />
          </button>

          <button
            onClick={onPlayShowreel}
            className="glass-surface inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold text-[#F5F2EB] transition-all hover:border-[#FF5E1A]/60 hover:bg-[#1F1C19]/80 sm:w-auto cursor-pointer"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5E1A]/20 text-[#FF5E1A]">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <span>{hero.secondaryCta}</span>
          </button>
        </motion.div>

        {/* Playfield-inspired macOS Studio Window Showreel Frame */}
        <motion.div
          ref={showreelRef}
          onPointerMove={handleShowreelPointerMove}
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="group/reel relative mx-auto mt-14 max-w-5xl"
        >
          {/* Flowing + Mouse-Reactive Liquid Aura strictly outside Showreel edges */}
          <div
            aria-hidden
            className="animate-liquid-1 pointer-events-none absolute -inset-8 -z-10 rounded-[44px] opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 25% 35%, rgba(255,94,26,0.55), transparent 70%), radial-gradient(ellipse 60% 55% at 78% 70%, rgba(225,29,72,0.45), rgba(79,70,229,0.35) 55%, transparent 80%)',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] opacity-0 blur-2xl transition-opacity duration-300 group-hover/reel:opacity-100"
            style={{
              background:
                'radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), rgba(255,94,26,0.7), rgba(255,158,68,0.4) 40%, rgba(225,29,72,0.3) 70%, transparent 100%)',
            }}
          />

          <div
            onClick={onPlayShowreel}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onPlayShowreel()}
            className="group mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#161412]/75 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl cursor-pointer"
          >
            {/* macOS Window Top Chrome */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0C0B0A]/75 px-4 py-3 sm:px-6">
              <div className="flex shrink-0 items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              </div>
              <span className="truncate px-2 font-mono text-[11px] text-[#9E9890] sm:text-xs">
                SalmanEdits — Showreel_2026.prproj
              </span>
              <span className="shrink-0 rounded-full border border-white/10 bg-[#161412] px-2.5 py-0.5 font-mono text-[10px] text-[#FF9E44]">
                4K 60FPS
              </span>
            </div>

            {/* Video Poster Area */}
            <div className="relative aspect-video overflow-hidden bg-[#0C0B0A]">
              <img
                src={hero.showreel.posterImage}
                alt={hero.showreel.title}
                className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A] via-[#0C0B0A]/25 to-transparent" />

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#FF9E44]/50 bg-[#FF5E1A] text-[#0C0B0A] shadow-[0_0_55px_rgba(255,94,26,0.65)] transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-8 w-8 fill-current" />
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between sm:bottom-6 sm:left-6 sm:right-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#FF9E44]">
                    Click to stream showreel
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#F5F2EB] sm:text-2xl">
                    {hero.showreel.title}
                  </p>
                </div>
                <span className="hidden rounded-full border border-white/15 bg-[#0C0B0A]/80 px-3 py-1 font-mono text-xs text-[#F5F2EB] sm:inline-block">
                  ● REC
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Glassmorphic Highlight Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <ReactiveCard key={stat.label} roundedClass="rounded-2xl">
              <div className="p-5">
                <p className="font-display text-2xl font-extrabold text-[#F5F2EB] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#FF9E44]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#9E9890]">{stat.detail}</p>
              </div>
            </ReactiveCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
