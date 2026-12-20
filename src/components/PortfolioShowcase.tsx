import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Sparkles, Film, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type VideoWorkItem } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';
import { ScrollReveal } from './ScrollReveal';

interface PortfolioShowcaseProps {
  activeModalVideo: VideoWorkItem | null;
  onSelectVideo: (video: VideoWorkItem | null) => void;
}

function VideoCard({
  item,
  onSelectVideo,
}: {
  item: VideoWorkItem;
  onSelectVideo: (video: VideoWorkItem) => void;
}) {
  const isVertical = item.category === 'short-form';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseEnter = () => {
    if (!item.previewVideo) return;
    setIsHovering(true);
    videoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (!item.previewVideo) return;
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <article
      onClick={() => onSelectVideo(item)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="cursor-pointer"
    >
      <ReactiveCard
        roundedClass="rounded-3xl"
        className="h-full transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="flex h-full flex-col overflow-hidden rounded-3xl">
          {/* Thumbnail Container */}
          <div
            className={`relative overflow-hidden bg-[#0C0B0A] ${
              isVertical ? 'aspect-[9/16]' : 'aspect-video'
            }`}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
            />

            {item.previewVideo && (
              <video
                ref={videoRef}
                src={item.previewVideo}
                muted
                loop
                playsInline
                preload="none"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  isHovering ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A] via-transparent to-[#0C0B0A]/35" />

              {/* Top Badges */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-[#0C0B0A]/80 px-3 py-1 font-mono text-[11px] text-[#F5F2EB] backdrop-blur-md">
                  {item.formatLabel}
                </span>
                <span className="rounded-full bg-[#FF5E1A]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0C0B0A]">
                  {item.duration}
                </span>
              </div>

              {/* Play Overlay */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                  item.previewVideo && isHovering ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FF9E44]/50 bg-[#0C0B0A]/75 text-[#FF5E1A] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF5E1A] group-hover:text-[#0C0B0A]">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </div>
              </div>

              {/* Bottom Style Tag */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0C0B0A]/85 px-2.5 py-1 font-mono text-[11px] text-[#FF9E44] backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-[#FF5E1A]" />
                  {item.styleTag}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between text-xs text-[#9E9890]">
                  <span className="font-mono uppercase tracking-wider text-[#FF9E44]">
                    {item.client}
                  </span>
                  <span>{item.niche}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#F5F2EB] transition-colors group-hover:text-[#FF9E44] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9E9890] line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[11px] text-[#9E9890]">
                  {item.highlightTag}
                </span>
                <span className="font-mono text-xs font-semibold text-[#FF5E1A]">
                  Watch →
                </span>
              </div>
            </div>
          </div>
      </ReactiveCard>
    </article>
  );
}

export function PortfolioShowcase({ activeModalVideo, onSelectVideo }: PortfolioShowcaseProps) {
  const shortFormWorks = PORTFOLIO_CONFIG.works.filter((w) => w.category === 'short-form');
  const longFormWorks = PORTFOLIO_CONFIG.works.filter((w) => w.category === 'long-form');
  const isModalShort = activeModalVideo?.category === 'short-form';

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
            SELECTED EDITS
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
            Built for Retention.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[#9E9890] sm:text-base">
            Vertical 9:16 Reels &amp; Shorts first, followed by widescreen 16:9 YouTube storytelling.
            Click any card to watch.
          </p>
        </div>
        </ScrollReveal>

        {/* 1. Short-Form Reels (9:16) — 4-Column Desktop Grid */}
        <div className="mt-12">
          <ScrollReveal y={18}>
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-xl font-bold text-[#F5F2EB] sm:text-2xl">
              Short-Form Reels · 9:16
            </h3>
            <span className="rounded-full border border-[#FF5E1A]/40 bg-[#FF5E1A]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF9E44]">
              {String(shortFormWorks.length).padStart(2, '0')} EDITS
            </span>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shortFormWorks.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 4) * 0.07} className="h-full">
                <VideoCard item={item} onSelectVideo={onSelectVideo} />
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* 2. Long-Form YouTube (16:9) — 3-Column Desktop Grid */}
        <div className="mt-16">
          <ScrollReveal y={18}>
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-xl font-bold text-[#F5F2EB] sm:text-2xl">
              Long-Form YouTube · 16:9
            </h3>
            <span className="rounded-full border border-[#FF5E1A]/40 bg-[#FF5E1A]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF9E44]">
              {String(longFormWorks.length).padStart(2, '0')} EDITS
            </span>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {longFormWorks.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 3) * 0.08} className="h-full">
                <VideoCard item={item} onSelectVideo={onSelectVideo} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Video Preview Lightbox Modal */}
      <AnimatePresence>
        {activeModalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeModalVideo.title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-h-[92vh] w-full overflow-y-auto rounded-3xl border border-white/15 bg-[#161412] shadow-2xl ${
                isModalShort ? 'max-w-md sm:max-w-[420px]' : 'max-w-6xl'
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#FF9E44]">
                    {activeModalVideo.client} • {activeModalVideo.styleTag}
                  </p>
                  <h3 className="truncate font-display text-base font-bold text-[#F5F2EB] sm:text-lg">
                    {activeModalVideo.title}
                  </h3>
                </div>
                <button
                  onClick={() => onSelectVideo(null)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0C0B0A] text-[#9E9890] hover:text-[#F5F2EB] cursor-pointer"
                  aria-label="Close Video Preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div
                className={`w-full bg-[#0C0B0A] ${
                  isModalShort ? 'mx-auto aspect-[9/16] max-h-[72vh] sm:max-h-[78vh]' : 'aspect-video'
                }`}
              >
                {activeModalVideo.embedUrl ? (
                  <iframe
                    src={activeModalVideo.embedUrl}
                    title={activeModalVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <Film className="h-10 w-10 text-[#FF5E1A]" />
                    <p className="mt-3 font-display text-lg font-bold text-[#F5F2EB]">
                      Video Unavailable
                    </p>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 text-sm text-[#9E9890]">
                {activeModalVideo.description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
