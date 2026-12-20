import { Check, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';
import { ScrollReveal } from './ScrollReveal';

interface PricingAndProcessProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingAndProcess({ onSelectPlan }: PricingAndProcessProps) {
  return (
    <section id="pricing" className="border-t border-white/10 bg-[#161412]/25 py-20 backdrop-blur-sm sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 3-Step Process Strip */}
        <div className="mb-20">
          <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            SIMPLE WORKFLOW
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            From Raw Clip to Viral Cut in 48h.
          </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PORTFOLIO_CONFIG.process.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.08} className="h-full">
              <div
                className="h-full rounded-3xl border border-[#292522] bg-[#0C0B0A] p-7 transition-colors hover:border-[#FF5E1A]/40"
              >
                <span className="font-mono text-sm font-bold text-[#FF5E1A]">STEP {item.step}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F5F2EB]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9E9890]">{item.description}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Retainer Pricing Tiers */}
        <ScrollReveal>
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            TRANSPARENT RETAINERS
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            Pick Your Growth Engine.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#9E9890] sm:text-base">
            No hidden fees or long-term lock-ins. Pause or scale your monthly editing volume anytime.
          </p>
        </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.pricing.map((tier, idx) => (
            <ScrollReveal key={tier.id} delay={idx * 0.1} className="h-full">
            <ReactiveCard
              roundedClass="rounded-3xl"
              className="h-full transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`relative flex h-full flex-col justify-between rounded-3xl p-8 ${
                  tier.highlighted ? 'shadow-[0_0_50px_rgba(255,94,26,0.14)]' : ''
                }`}
              >
              {tier.badge && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-[#FF5E1A] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0C0B0A]">
                  {tier.badge}
                </span>
              )}

              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F2EB]">{tier.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-extrabold text-[#F5F2EB]">
                    {tier.price}
                  </span>
                  <span className="font-mono text-sm text-[#9E9890]">{tier.cadence}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9E9890]">{tier.description}</p>

                <ul className="mt-6 space-y-3 border-t border-[#292522] pt-6">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F5F2EB]/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5E1A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectPlan(tier.name)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all cursor-pointer ${
                  tier.highlighted
                    ? 'bg-[#FF5E1A] text-[#0C0B0A] shadow-[0_0_30px_rgba(255,94,26,0.35)] hover:bg-[#FF9E44]'
                    : 'border border-[#292522] bg-[#161412] text-[#F5F2EB] hover:border-[#FF5E1A] hover:text-[#FF5E1A]'
                }`}
              >
                <span>{tier.ctaText}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              </div>
            </ReactiveCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Paid Test Edit Callout */}
        <ScrollReveal delay={0.12}>
        <div className="mt-8">
          <ReactiveCard roundedClass="rounded-2xl">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:px-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#FF9E44]">
                  RISK-FREE TRIAL
                </p>
                <p className="mt-1 text-sm text-[#F5F2EB] sm:text-base">
                  Not ready for a monthly retainer? Start with a single{' '}
                  <strong className="text-[#FF9E44]">Paid Test Edit</strong> to experience the
                  quality and 48h turnaround first.
                </p>
              </div>
              <button
                onClick={() => onSelectPlan('Single Paid Test Edit')}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#FF5E1A] bg-[#FF5E1A]/15 px-5 py-2.5 text-sm font-bold text-[#FF9E44] transition-all hover:bg-[#FF5E1A] hover:text-[#0C0B0A] cursor-pointer"
              >
                <span>Book a Paid Test Edit</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </ReactiveCard>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
