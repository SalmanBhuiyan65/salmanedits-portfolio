import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface NavbarProps {
  onOpenBooking: (presetPlan?: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Results', href: '#results' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-6 sm:py-2.5 ${
          scrolled
            ? 'border-[#292522] bg-[#161412]/85 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
            : 'border-[#292522]/60 bg-[#161412]/55 backdrop-blur-md'
        }`}
      >
        {/* Brand Wordmark + Salman Avatar */}
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="relative">
            <img
              src={PORTFOLIO_CONFIG.brand.avatar}
              alt={PORTFOLIO_CONFIG.brand.fullName}
              className="h-8 w-8 rounded-full object-cover ring-1 ring-[#FF5E1A]/60"
            />
            <span className="absolute -right-0.5 -bottom-0.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5E1A] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5E1A] ring-2 ring-[#161412]" />
            </span>
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[#F5F2EB] transition-colors group-hover:text-[#FF9E44] sm:text-lg">
            {PORTFOLIO_CONFIG.brand.name}
          </span>
          <span className="hidden rounded-full border border-[#292522] bg-[#0C0B0A]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9E9890] lg:inline-block">
            {PORTFOLIO_CONFIG.brand.availability}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9E9890] transition-colors hover:text-[#F5F2EB]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5E1A] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#0C0B0A] shadow-[0_0_24px_rgba(255,94,26,0.35)] transition-all hover:scale-[1.03] hover:bg-[#FF9E44] active:scale-[0.98] sm:px-4 sm:py-2 sm:text-sm cursor-pointer"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292522] bg-[#0C0B0A] text-[#F5F2EB] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#292522] bg-[#161412]/95 p-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#F5F2EB] hover:bg-[#292522]/50"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
