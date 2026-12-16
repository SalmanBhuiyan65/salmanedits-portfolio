import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Sparkles, Film, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type VideoWorkItem } from '../data/portfolio';
import { ReactiveCard } from './ReactiveCard';

type FilterTab = 'all' | 'short-form' | 'long-form';

interface PortfolioShowcaseProps {
  activeModalVideo: VideoWorkItem | null;
  onSelectVideo: (video: VideoWorkItem | null) => void;
}

export function PortfolioShowcase({ activeModalVideo, onSelectVideo }: PortfolioShowcaseProps) {
  const [filter, setFilter] = useState<FilterTab>('all');

  const filteredWorks = PORTFOLIO_CONFIG.works.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Edits', count: PORTFOLIO_CONFIG.works.length },
    {
      id: 'short-form',
      label: 'Short-Form (9:16)',
      count: PORTFOLIO_CONFIG.works.filter((w) => w.category === 'short-form').length,
    },
    {
      id: 'long-form',
      label: 'Long-Form (16:9)',
      count: PORTFOLIO_CONFIG.works.filter((w) => w.category === 'long-form').length,
    },
  ];

  const isModalShort = activeModalVideo?.category === 'short-form';

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5E1A]">
              SELECTED EDITS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-5xl">
              Built for Retention.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#9E9890] sm:text-base">
              Switch between vertical 9:16 Reels/Shorts and widescreen 16:9 YouTube storytelling.
              Click any card to watch.
            </p>
          </div>

          <div className="glass-surface inline-flex flex-wrap gap-2 rounded-full p-1.5">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                    active ? 'text-[#0C0B0A]' : 'text-[#9E9890] hover:text-[#F5F2EB]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                      className="absolute inset-0 rounded-full bg-[#FF5E1A]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.label}
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-[#0C0B0A]/80' : 'text-[#9E9890]/70'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((item) => {
              const isVertical = item.category === 'short-form';
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => onSelectVideo(item)}
                  className="cursor-pointer"
                >
                  <ReactiveCard roundedClass="rounded-3xl" className="h-full transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex h-full flex-col overflow-hidden rounded-3xl">
                  {/* Thumbnail Container */}
                  <div
                    className={`relative overflow-hidden bg-[#0C0B0A] ${
                      isVertical ? 'aspect-[9/12]' : 'aspect-video'
                    }`}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A] via-transparent to-[#0C0B0A]/40" />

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
                    <div className="absolute inset-0 flex items-center justify-center">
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
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F5F2EB] group-hover:text-[#FF9E44] transition-colors">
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
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Video Preview Lightbox Modal */}
      <AnimatePresence>
        {activeModalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full overflow-hidden rounded-3xl border border-white/15 bg-[#161412] shadow-2xl ${
                isModalShort ? 'max-w-md' : 'max-w-3xl'
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="font-mono text-xs text-[#FF9E44]">
                    {activeModalVideo.client} • {activeModalVideo.styleTag}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#F5F2EB]">
                    {activeModalVideo.title}
                  </h3>
                </div>
                <button
                  onClick={() => onSelectVideo(null)}
                  className="rounded-full border border-white/15 bg-[#0C0B0A] p-2 text-[#9E9890] hover:text-[#F5F2EB] cursor-pointer"
                  aria-label="Close Video Preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className={`w-full bg-[#0C0B0A] ${isModalShort ? 'aspect-[9/16] max-h-[70vh] mx-auto' : 'aspect-video'}`}>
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
