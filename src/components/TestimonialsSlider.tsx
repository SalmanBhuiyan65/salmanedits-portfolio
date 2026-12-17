import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ClientTestimonial } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';

const ITALIC_TITLES = ['The Quran: A Verse Translation', 'The Modern Muslim Man Method'];

function renderWithItalics(text: string) {
  const regex = new RegExp(`(${ITALIC_TITLES.join('|')})`, 'g');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    ITALIC_TITLES.includes(part) ? (
      <em key={idx} className="italic text-[#F5F2EB]/90">
        {part}
      </em>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

function ClientAvatar({
  src,
  name,
  initials,
}: {
  src: string;
  name: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF5E1A]/40 bg-[#FF5E1A]/15 font-display text-sm font-extrabold text-[#FF9E44]">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/15"
    />
  );
}

function TestimonialCard({ item }: { item: ClientTestimonial }) {
  return (
    <ReactiveCard
      roundedClass="rounded-3xl"
      className="h-full transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className={`flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
          item.isLead ? 'ring-1 ring-[#FF5E1A]/45' : ''
        }`}
      >
        {/* 1. Metadata Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag, idx) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                item.isLead && idx === 0
                  ? 'bg-[#FF5E1A]/20 text-[#FF9E44] border border-[#FF5E1A]/40'
                  : 'border border-white/10 bg-[#0C0B0A]/80 text-[#9E9890]'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 2. Bold Headline Pull-Quote */}
        <h3 className="mt-5 font-display text-lg font-bold leading-snug text-[#F5F2EB] sm:text-xl">
          “{item.pullQuote}”
        </h3>

        {/* 3. Body Quote */}
        <p className="mt-4 text-sm leading-relaxed text-[#9E9890] sm:text-[15px]">
          “{renderWithItalics(item.body)}”
        </p>

        {/* 4. Author Footer (Aligned to Bottom) */}
        <div className="mt-auto pt-6">
          <div className="border-t border-white/10 pt-5">
            <div className="flex items-center gap-3.5">
              <ClientAvatar src={item.avatar} name={item.name} initials={item.initials} />
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#F5F2EB]">{item.name}</p>
                <p className="text-xs leading-snug text-[#9E9890]">
                  {renderWithItalics(item.role)}
                </p>
              </div>
            </div>

            {/* Clickable Social Links */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={item.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0C0B0A]/80 px-3 py-1.5 font-mono text-[11px] text-[#FF9E44] transition-colors hover:border-[#FF5E1A] hover:text-[#F5F2EB]"
              >
                <svg className="h-3.5 w-3.5 text-[#FF5E1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{item.handle}</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={item.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0C0B0A]/80 px-3 py-1.5 font-mono text-[11px] text-[#9E9890] transition-colors hover:border-[#FF5E1A] hover:text-[#F5F2EB]"
              >
                <svg className="h-3.5 w-3.5 text-[#FF5E1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </ReactiveCard>
  );
}

export function TestimonialsSlider() {
  const { clientResults } = PORTFOLIO_CONFIG;

  return (
    <section id="results" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            {clientResults.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            {clientResults.heading}
          </h2>
          <p className="mt-4 text-sm font-medium leading-relaxed text-[#9E9890] sm:text-base">
            {clientResults.credibilityStrip}
          </p>
        </div>

        {/* 3-Column Equal-Height Testimonial Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {clientResults.testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
