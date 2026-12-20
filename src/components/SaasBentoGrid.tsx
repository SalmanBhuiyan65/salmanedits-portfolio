import { CheckCircle2, Zap, Layers, Bell } from 'lucide-react';
import { ReactiveCard } from './ReactiveCard';
import { ScrollReveal } from './ScrollReveal';

export function SaasBentoGrid() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
        <div className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            STUDIO SYSTEM
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            Built Like a Post-Production Engine.
          </h2>
        </div>
        </ScrollReveal>

        {/* Playfield-inspired Unified 2x2 Hairline Bento Container */}
        <ScrollReveal delay={0.1}>
        <ReactiveCard roundedClass="rounded-3xl">
          <div className="grid overflow-hidden rounded-3xl md:grid-cols-2">
          {/* Cell 1: Hook Engineering */}
          <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 md:border-r">
            <div className="rounded-2xl border border-white/10 bg-[#0C0B0A]/80 p-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#9E9890]">
                <span className="flex items-center gap-1.5 text-[#FF9E44]">
                  <Zap className="h-3.5 w-3.5" />
                  00:00 — 00:03 HOOK LOCKED
                </span>
                <span>60FPS</span>
              </div>
              {/* Mini Timeline Waveform */}
              <div className="mt-4 flex h-12 items-end gap-1.5">
                {[38, 72, 95, 64, 88, 100, 76, 52, 84, 92, 60, 78, 90, 48].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-sm ${
                      i < 5 ? 'bg-[#FF5E1A]' : 'bg-white/15'
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#9E9890]">
              <strong className="font-semibold text-[#F5F2EB]">Hook Engineering.</strong> Every
              video opens with a tight 3-second visual and audio pattern-interrupt so viewers don’t
              scroll past.
            </p>
          </div>

          {/* Cell 2: Editing Workflow */}
          <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8">
            <div className="rounded-2xl border border-white/10 bg-[#0C0B0A]/80 p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9E9890]">
                <Layers className="h-3.5 w-3.5 text-[#FF5E1A]" />
                <span>PIPELINE</span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {['Raw Footage', 'Retention Cut', 'Motion + SFX', '4K Export'].map(
                  (node, idx, arr) => (
                    <div key={node} className="flex items-center gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                          idx === arr.length - 1
                            ? 'border-[#FF5E1A]/60 bg-[#FF5E1A]/15 text-[#FF9E44]'
                            : 'border-white/10 bg-[#161412] text-[#F5F2EB]'
                        }`}
                      >
                        {node}
                      </span>
                      {idx < arr.length - 1 && (
                        <span className="font-mono text-xs text-[#9E9890]">→</span>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#9E9890]">
              <strong className="font-semibold text-[#F5F2EB]">Repeatable Workflow.</strong> Drop
              raw clips in Drive or Frame.io and follow a structured pipeline from rough cut to
              final master.
            </p>
          </div>

          {/* Cell 3: 48h Delivery Alerts */}
          <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 md:border-r md:border-b-0">
            <div className="space-y-2.5">
              <div className="rounded-2xl border border-white/15 bg-[#0C0B0A]/90 p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono text-xs font-semibold text-[#F5F2EB]">
                    <Bell className="h-3.5 w-3.5 text-[#FF5E1A]" />
                    SalmanEdits
                  </span>
                  <span className="font-mono text-[10px] text-[#9E9890]">now</span>
                </div>
                <p className="mt-1.5 text-xs text-[#9E9890]">
                  Final cut exported &amp; ready for review — 4K 60fps master uploaded.
                </p>
              </div>
              <div className="mx-3 rounded-xl border border-white/10 bg-[#0C0B0A]/50 px-4 py-2 font-mono text-[11px] text-[#9E9890]/75">
                + 2 revision rounds included
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#9E9890]">
              <strong className="font-semibold text-[#F5F2EB]">48-Hour Delivery.</strong> Consistent
              turnaround times keep your YouTube and daily Shorts schedule moving without delays.
            </p>
          </div>

          {/* Cell 4: Quality & Polish Checks */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div className="rounded-2xl border border-white/10 bg-[#0C0B0A]/80 p-5">
              <div className="space-y-2">
                {[
                  'Audio leveled to -14 LUFS',
                  'Captions frame-synced',
                  'Color graded & balanced',
                ].map((check) => (
                  <div
                    key={check}
                    className="flex items-center gap-2 text-xs text-[#F5F2EB]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FF5E1A]" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[11px] text-[#9E9890]">Ready to publish</span>
                <span className="rounded-full bg-[#FF5E1A] px-3 py-0.5 font-mono text-[10px] font-bold text-[#0C0B0A]">
                  Approve ⌘↵
                </span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#9E9890]">
              <strong className="font-semibold text-[#F5F2EB]">Quality &amp; Polish Checks.</strong>{' '}
              Every export passes audio loudness, caption timing, and color checks before it hits
              your inbox.
            </p>
          </div>
          </div>
        </ReactiveCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
