import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';
import { ScrollReveal } from './ScrollReveal';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <ScrollReveal>
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            QUICK ANSWERS
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            Frequently Asked Questions.
          </h2>
        </div>
        </ScrollReveal>

        <div className="mt-10 space-y-3">
          {PORTFOLIO_CONFIG.faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <ScrollReveal key={item.question} delay={idx * 0.06} y={18}>
              <ReactiveCard roundedClass="rounded-2xl">
                <div className="rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#F5F2EB] sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0C0B0A] text-[#FF5E1A] transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/10 px-6 pt-3 pb-5 text-sm leading-relaxed text-[#9E9890]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ReactiveCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
