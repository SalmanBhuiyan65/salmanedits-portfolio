import { createContext, useContext, useState, type ReactNode } from 'react';

export type GlowMode = 'hover-edge' | 'always-on' | 'showreel-only';

interface GlowModeContextValue {
  mode: GlowMode;
  setMode: (mode: GlowMode) => void;
}

const GlowModeContext = createContext<GlowModeContextValue | null>(null);

export function GlowModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<GlowMode>('always-on');
  return (
    <GlowModeContext.Provider value={{ mode, setMode }}>
      {children}
    </GlowModeContext.Provider>
  );
}

export function useGlowMode() {
  const ctx = useContext(GlowModeContext);
  if (!ctx) throw new Error('useGlowMode must be used inside GlowModeProvider');
  return ctx;
}

const OPTIONS: { id: GlowMode; label: string }[] = [
  { id: 'hover-edge', label: '1. Hover Edge' },
  { id: 'always-on', label: '2. Always-On' },
  { id: 'showreel-only', label: '3. Showreel Only' },
];

export function GlowModeSwitcher() {
  const { mode, setMode } = useGlowMode();

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-1.5">
      <span className="rounded-full border border-white/10 bg-[#0C0B0A]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9E9890] backdrop-blur-md">
        Preview Glow Style
      </span>
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#161412]/90 p-1 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        {OPTIONS.map((opt) => {
          const active = mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMode(opt.id)}
              className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-[#FF5E1A] text-[#0C0B0A] shadow-[0_0_16px_rgba(255,94,26,0.45)]'
                  : 'text-[#9E9890] hover:text-[#F5F2EB]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
