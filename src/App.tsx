import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { GlowModeProvider } from './context/GlowModeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { SaasBentoGrid } from './components/SaasBentoGrid';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { TestimonialsSlider } from './components/TestimonialsSlider';
import { PricingAndProcess } from './components/PricingAndProcess';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { PORTFOLIO_CONFIG, type VideoWorkItem } from './data/portfolio';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetPlan, setPresetPlan] = useState<string | undefined>(undefined);
  const [activeModalVideo, setActiveModalVideo] = useState<VideoWorkItem | null>(null);

  // Smooth scrolling powered by Lenis (100% free & open-source)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openBooking = (plan?: string) => {
    setPresetPlan(plan);
    setBookingOpen(true);
  };

  const playShowreel = () => {
    const { showreel } = PORTFOLIO_CONFIG.hero;
    setActiveModalVideo({
      id: 'showreel-2026',
      title: showreel.title,
      client: PORTFOLIO_CONFIG.brand.name,
      category: 'long-form',
      niche: '2026 Showreel',
      formatLabel: '16:9 SHOWREEL',
      styleTag: 'Retention & Motion',
      duration: showreel.duration,
      embedUrl: showreel.embedUrl,
      thumbnail: showreel.posterImage,
      highlightTag: 'Showreel',
      description: 'High-retention hooks, kinetic typography, and pacing.',
    });
  };

  return (
    <GlowModeProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#0C0B0A] text-[#F5F2EB]">
        {/* Lightweight static studio grid (zero canvas overhead) */}
        <div aria-hidden className="bg-studio-grid pointer-events-none fixed inset-0 z-0 opacity-35" />

        <div className="relative z-10">
          <Navbar onOpenBooking={openBooking} />
          <main>
            <Hero onOpenBooking={openBooking} onPlayShowreel={playShowreel} />
            <Marquee />
            <SaasBentoGrid />
            <PortfolioShowcase
              activeModalVideo={activeModalVideo}
              onSelectVideo={setActiveModalVideo}
            />
            <BeforeAfterSlider />
            <TestimonialsSlider />
            <PricingAndProcess onSelectPlan={openBooking} />
          </main>
          <Footer onOpenBooking={openBooking} />
          <BookingModal
            open={bookingOpen}
            presetPlan={presetPlan}
            onClose={() => setBookingOpen(false)}
          />
        </div>
      </div>
    </GlowModeProvider>
  );
}

export default App;
