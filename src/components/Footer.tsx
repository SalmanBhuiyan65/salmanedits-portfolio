import { useState } from 'react';
import { ArrowUpRight, Copy, Check, MessageCircle, Send } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onOpenBooking: (presetPlan?: string) => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.brand.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0C0B0A]/60 pt-20 pb-12 backdrop-blur-md">
      {/* Bottom ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[700px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #FF5E1A 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Bold Conversion CTA Card (DesignMonks-style) */}
        <ScrollReveal y={28}>
        <ReactiveCard roundedClass="rounded-3xl">
          <div className="rounded-3xl p-8 text-center sm:p-14">
          <div className="mx-auto mb-5 flex flex-col items-center gap-3">
            <img
              src={PORTFOLIO_CONFIG.brand.avatar}
              alt={PORTFOLIO_CONFIG.brand.fullName}
              className="h-28 w-28 rounded-full object-cover ring-2 ring-[#FF5E1A]/75 shadow-[0_0_32px_rgba(255,94,26,0.35)] sm:h-32 sm:w-32"
            />
            <p className="font-mono text-xs text-[#9E9890]">
              Hey, I’m <span className="font-semibold text-[#F5F2EB]">{PORTFOLIO_CONFIG.brand.fullName}</span> — I personally handle your edits from raw clip to final export.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5E1A]/40 bg-[#FF5E1A]/10 px-4 py-1 font-mono text-xs text-[#FF9E44]">
            <span className="h-2 w-2 rounded-full bg-[#FF5E1A]" />
            {PORTFOLIO_CONFIG.brand.availability}
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            Ready to Turn Your Raw Footage Into High-Retention Hits?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#9E9890] sm:text-base">
            Book a free 15-minute discovery call or message me directly on WhatsApp, Telegram, or
            Email.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5E1A] px-7 py-3.5 text-sm font-bold text-[#0C0B0A] shadow-[0_0_36px_rgba(255,94,26,0.4)] transition-all hover:scale-[1.03] hover:bg-[#FF9E44] cursor-pointer"
            >
              <span>Book a Free Discovery Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[#292522] bg-[#0C0B0A] px-5 py-3.5 text-sm font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied {PORTFOLIO_CONFIG.brand.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#FF5E1A]" />
                  <span>{PORTFOLIO_CONFIG.brand.email}</span>
                </>
              )}
            </button>

            <a
              href={PORTFOLIO_CONFIG.brand.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#292522] bg-[#0C0B0A] px-5 py-3.5 text-sm font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A]"
            >
              <MessageCircle className="h-4 w-4 text-[#FF5E1A]" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.brand.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#292522] bg-[#0C0B0A] px-5 py-3.5 text-sm font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A]"
            >
              <Send className="h-4 w-4 text-[#FF5E1A]" />
              <span>Telegram</span>
            </a>
          </div>
          </div>
        </ReactiveCard>
        </ScrollReveal>

        {/* Bottom Legal & Links */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#292522] pt-8 text-xs text-[#9E9890] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_CONFIG.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PORTFOLIO_CONFIG.brand.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FF5E1A]"
            >
              YouTube
            </a>
            <a
              href={PORTFOLIO_CONFIG.brand.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FF5E1A]"
            >
              Instagram
            </a>
            <a
              href={PORTFOLIO_CONFIG.brand.socials.x}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FF5E1A]"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
