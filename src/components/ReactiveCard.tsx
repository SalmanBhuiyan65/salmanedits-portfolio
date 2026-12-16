import { useRef, type ReactNode } from 'react';
import { useGlowMode } from '../context/GlowModeContext';

interface ReactiveCardProps {
  children: ReactNode;
  className?: string;
  roundedClass?: string;
  onClick?: () => void;
}

export function ReactiveCard({
  children,
  className = '',
  roundedClass = 'rounded-3xl',
  onClick,
}: ReactiveCardProps) {
  const { mode } = useGlowMode();
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current || mode === 'showreel-only') return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  if (mode === 'showreel-only') {
    return (
      <div
        onClick={onClick}
        className={`group relative ${roundedClass} border border-white/10 bg-[#161412]/80 transition-colors duration-300 hover:border-[#FF5E1A]/60 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      className={`group relative p-[1px] ${roundedClass} ${className}`}
      style={{
        background:
          mode === 'always-on'
            ? 'linear-gradient(135deg, rgba(255,94,26,0.35), rgba(225,29,72,0.22), rgba(79,70,229,0.28))'
            : 'rgba(255,255,255,0.1)',
      }}
    >
      {/* Always-on subtle outer halo for Option 2 */}
      {mode === 'always-on' && (
        <div
          aria-hidden
          className={`pointer-events-none absolute -inset-1 -z-10 ${roundedClass} opacity-45 blur-md transition-opacity duration-300 group-hover:opacity-90`}
          style={{
            background:
              'linear-gradient(135deg, rgba(255,94,26,0.45), rgba(255,158,68,0.25), rgba(225,29,72,0.35), rgba(79,70,229,0.35))',
          }}
        />
      )}

      {/* Cursor-tracking liquid border glow (Option 1 & Option 2) */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${roundedClass} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        style={{
          background:
            'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(255,94,26,0.95), rgba(255,158,68,0.65) 35%, rgba(225,29,72,0.45) 65%, transparent 100%)',
        }}
      />

      {/* Inner card surface */}
      <div className={`relative h-full w-full ${roundedClass} bg-[#161412]/95`}>
        {children}
      </div>
    </div>
  );
}
