import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { GlowModeProvider } from './context/GlowModeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { SaasBentoGrid } from './components/SaasBentoGrid';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { TestimonialsSlider } from './components/TestimonialsSlider';
import { PricingAndProcess } from './components/PricingAndProcess';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { PORTFOLIO_CONFIG, type VideoWorkItem } from './data/portfolio';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetPlan, setPresetPlan] = useState<string | undefined>(undefined);
  const [activeModalVideo, setActiveModalVideo] = useState<VideoWorkItem | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling powered by Lenis (100% free & open-source)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.75,
      wheelMultiplier: 0.7,
      touchMultiplier: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Modal UX Polish: Escape key closes active modal & locks background scroll
  const isAnyModalOpen = bookingOpen || Boolean(activeModalVideo);
  useEffect(() => {
    if (!isAnyModalOpen) {
      document.body.style.overflow = '';
      lenisRef.current?.start();
      return;
    }

    document.body.style.overflow = 'hidden';
    lenisRef.current?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBookingOpen(false);
        setActiveModalVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [isAnyModalOpen]);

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
            <TestimonialsSlider />
            <PricingAndProcess onSelectPlan={openBooking} />
            <FaqSection />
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
