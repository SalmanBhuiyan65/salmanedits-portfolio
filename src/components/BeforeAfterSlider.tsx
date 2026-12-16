import { useState, useRef } from 'react';
import { MoveHorizontal, CheckCircle2, CircleSlash } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const { beforeAfter } = PORTFOLIO_CONFIG;

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos(Math.round((x / rect.width) * 100));
  };

  return (
    <section id="compare" className="border-y border-white/10 bg-[#161412]/25 py-20 backdrop-blur-sm sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            {beforeAfter.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            {beforeAfter.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#9E9890] sm:text-base">
            {beforeAfter.subtitle}
          </p>
        </div>

        {/* Interactive Drag Comparison Monitor */}
        <div
          ref={containerRef}
          onMouseMove={(e) => {
            if (e.buttons === 1) updatePosition(e.clientX);
          }}
          onClick={(e) => updatePosition(e.clientX)}
          onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
          className="relative mx-auto mt-12 aspect-video max-w-5xl touch-none select-none overflow-hidden rounded-3xl border border-[#292522] bg-[#0C0B0A] shadow-2xl cursor-ew-resize"
        >
          {/* AFTER (Final Edit - full background) */}
          <img
            src={beforeAfter.afterImage}
            alt="Final Edit"
            draggable={false}
            className="h-full w-full object-cover contrast-110 saturate-125"
          />
          <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#FF5E1A] px-3.5 py-1 font-mono text-[11px] font-bold text-[#0C0B0A] shadow-lg sm:top-6 sm:right-6">
            {beforeAfter.afterLabel}
          </div>

          {/* BEFORE (Raw Footage - clipped by sliderPos) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={beforeAfter.beforeImage}
              alt="Raw Footage"
              draggable={false}
              className="h-full w-full object-cover grayscale-[85%] contrast-75 brightness-90 saturate-50"
            />
            <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-[#292522] bg-[#0C0B0A]/85 px-3.5 py-1 font-mono text-[11px] text-[#9E9890] backdrop-blur-md sm:top-6 sm:left-6">
              {beforeAfter.beforeLabel}
            </div>
          </div>

          {/* Playhead Divider Line & Handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#FF5E1A] shadow-[0_0_20px_#FF5E1A]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0C0B0A] bg-[#FF5E1A] text-[#0C0B0A] shadow-[0_0_28px_rgba(255,94,26,0.7)]">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Range Slider Fallback for Accessibility / Precision */}
        <div className="mx-auto mt-5 flex max-w-md items-center gap-3">
          <span className="font-mono text-xs text-[#9E9890]">RAW</span>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Before and After comparison slider"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#292522] accent-[#FF5E1A]"
          />
          <span className="font-mono text-xs text-[#FF5E1A]">FINAL</span>
        </div>

        {/* Spec Breakdown Comparison Cards */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#292522] bg-[#0C0B0A]/80 p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[#9E9890]">
              What You Send (Raw)
            </p>
            <ul className="mt-4 space-y-3">
              {beforeAfter.beforeSpecs.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5 text-sm text-[#9E9890]">
                  <CircleSlash className="mt-0.5 h-4 w-4 shrink-0 text-[#9E9890]/60" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#FF5E1A]/40 bg-[#161412] p-6 shadow-[0_0_40px_rgba(255,94,26,0.08)]">
            <p className="font-mono text-xs uppercase tracking-wider text-[#FF5E1A]">
              What SalmanEdits Delivers
            </p>
            <ul className="mt-4 space-y-3">
              {beforeAfter.afterSpecs.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5 text-sm text-[#F5F2EB]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5E1A]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
