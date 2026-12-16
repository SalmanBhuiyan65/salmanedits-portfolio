import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const items = PORTFOLIO_CONFIG.whyWorkWithMe;
  const current = items[index];

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section id="results" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
              WHY SALMANEDITS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
              Why Creators Work With Me.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="glass-surface flex h-11 w-11 items-center justify-center rounded-full text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] hover:text-[#FF5E1A] cursor-pointer"
              aria-label="Previous Highlight"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="glass-surface flex h-11 w-11 items-center justify-center rounded-full text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] hover:text-[#FF5E1A] cursor-pointer"
              aria-label="Next Highlight"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="glass-surface mt-10 overflow-hidden rounded-3xl p-8 sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-sm font-bold text-[#FF5E1A]">
                  <Sparkles className="h-5 w-5" />
                  <span>PILLAR {current.iconLabel}</span>
                </div>
                <span className="rounded-full border border-[#FF5E1A]/40 bg-[#FF5E1A]/15 px-4 py-1.5 font-mono text-xs font-semibold text-[#FF9E44]">
                  {current.resultBadge}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-extrabold text-[#F5F2EB] sm:text-3xl">
                {current.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#9E9890] sm:text-xl">
                {current.quote}
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#FF9E44]">
                  {current.subtitle}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="mt-5 flex justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setIndex(i)}
              aria-label={`View highlight ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-8 bg-[#FF5E1A]' : 'w-2 bg-white/20 hover:bg-[#9E9890]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
