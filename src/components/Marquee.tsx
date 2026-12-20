import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function Marquee() {
  const items = PORTFOLIO_CONFIG.marqueeCreators;
  // Duplicate array for seamless infinite CSS loop
  const loopItems = [...items, ...items];

  return (
    <section className="border-y border-white/10 bg-[#161412]/35 py-8 backdrop-blur-md overflow-hidden">
      <ScrollReveal y={18}>
      <div className="mx-auto mb-5 max-w-6xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9E9890]">
          Post-Production Stack &amp; Editing Specialties
        </p>
      </div>

      <div className="marquee-wrapper space-y-3">
        {/* Row 1: Leftward */}
        <div className="animate-marquee-left items-center gap-4">
          {loopItems.map((creator, idx) => (
            <div
              key={`r1-${idx}`}
              className="mx-2 flex items-center gap-3 rounded-full border border-[#292522] bg-[#0C0B0A] px-5 py-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF5E1A]" />
              <span className="font-display text-sm font-bold tracking-wide text-[#F5F2EB]">
                {creator.name}
              </span>
              <span className="rounded-full bg-[#161412] px-2.5 py-0.5 font-mono text-[11px] text-[#FF9E44]">
                {creator.metric}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2: Rightward */}
        <div className="animate-marquee-right items-center gap-4">
          {[...loopItems].reverse().map((creator, idx) => (
            <div
              key={`r2-${idx}`}
              className="mx-2 flex items-center gap-3 rounded-full border border-[#292522]/70 bg-[#161412]/80 px-5 py-2"
            >
              <span className="font-mono text-xs text-[#9E9890]">{creator.metric}</span>
              <span className="text-[#292522]">•</span>
              <span className="font-display text-sm font-semibold tracking-wide text-[#F5F2EB]/90">
                {creator.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
