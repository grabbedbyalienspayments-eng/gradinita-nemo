import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import AboutSection from './components/AboutSection';
import BenefitsSection from './components/BenefitsSection';
import ProgramsSection from './components/ProgramsSection';
import DailyScheduleSection from './components/DailyScheduleSection';
import ActivitiesSection from './components/ActivitiesSection';
import NutritionSection from './components/NutritionSection';
import GallerySection from './components/GallerySection';
import InfoSection from './components/InfoSection';
import FinalCTASection from './components/FinalCTASection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VisitModal from './components/VisitModal';
import LegalModal, { LegalDoc } from './components/LegalModal';
import WaveDivider from './components/WaveDivider';

// Shark character between sections
const SharkDecoration = () => (
  <div className="relative overflow-hidden" style={{ height: '0px' }}>
    <img
      src="https://storage.readdy-site.link/project_files/7933631b-3f50-439e-ac17-6dacf017716c/9bb605c0-0c7f-4f08-8a79-0bebb14aa34d_467-4675218_shark-clipart-finding-nemo-finding-nemo-shark-png-removebg-preview.png?v=0d15efd62d457cf9075c0a93ebfabfbd"
      alt=""
      className="pointer-events-none select-none hidden lg:block"
      style={{
        position: 'absolute',
        right: '5%',
        top: '-80px',
        width: '200px',
        opacity: 0.18,
        filter: 'drop-shadow(0 0 16px rgba(78,205,196,0.30)) brightness(1.3)',
        zIndex: 5,
        transform: 'scaleX(-1)',
      }}
    />
  </div>
);

// ── Mobile-only Nemo bridge between Hero and TrustSection ──────────────────
const MobileNemoBridge = () => {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const handleScroll = () => {
      if (!imgRef.current) return;
      const y = window.scrollY;
      imgRef.current.style.transform = `translateX(-50%) translateY(${y * 0.55}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="lg:hidden"
      style={{
        position: 'relative',
        height: '0px',
        overflow: 'visible',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <div
        ref={imgRef}
        style={{
          position: 'absolute',
          top: '-160px',
          left: '50%',
          transform: 'translateX(-50%)',
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      >
        <img
          src="https://storage.readdy-site.link/project_files/7933631b-3f50-439e-ac17-6dacf017716c/ff4e486a-cf51-4de9-b7f7-9cb29956fad7_7a4748e27ea4ca3c637d0cd23a019164-removebg-preview.png?v=026a81941d027e2bf64923f4d0e5956b"
          alt=""
          style={{
            width: '280px',
            opacity: 0.42,
            filter: 'drop-shadow(0 4px 28px rgba(78,205,196,0.60)) brightness(1.15) saturate(1.15)',
          }}
        />
      </div>
    </div>
  );
};

const HomePage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null);

  return (
    <div className="font-nunito">
      <Header onOpenModal={() => setModalOpen(true)} />
      <main>
        <Hero onOpenModal={() => setModalOpen(true)} />

        {/* Mobile Nemo bridge — visible only on mobile, sinks behind TrustSection on scroll */}
        <MobileNemoBridge />

        {/* Hero → Trust: seabed aquatic transition — z-index 2 so Nemo bridge goes behind */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <WaveDivider topColor="#042530" bottomColor="#EEF9F8" waveStyle="seabed" height={72} />
          <TrustSection />
        </div>

        {/* Trust → About: dome */}
        <WaveDivider topColor="#ffffff" bottomColor="#FFF4E8" height={56} />
        <AboutSection />

        {/* About → Benefits: coral into deep dark ocean */}
        <WaveDivider topColor="#FFF4E8" bottomColor="#04293a" waveStyle="coral" height={72} />
        <BenefitsSection />

        {/* Benefits → Programs: seabed out of ocean */}
        <WaveDivider topColor="#0a4a5e" bottomColor="#EEF9F8" waveStyle="seabed" height={72} />
        <ProgramsSection />

        {/* Programs → Daily: angle for rhythm */}
        <WaveDivider topColor="#ffffff" bottomColor="#EEF9F8" waveStyle="angle" height={48} />
        <DailyScheduleSection />

        {/* Daily → Activities: dome */}
        <WaveDivider topColor="#EEF9F8" bottomColor="#ffffff" height={56} />
        <ActivitiesSection />

        {/* Activities → Nutrition: coral into deep ocean */}
        <SharkDecoration />
        <WaveDivider topColor="#ffffff" bottomColor="#041e28" waveStyle="coral" height={72} />
        <NutritionSection />

        {/* Nutrition → Gallery: seabed out */}
        <WaveDivider topColor="#052535" bottomColor="#EEF9F8" waveStyle="seabed" height={72} />
        <GallerySection />

        {/* Gallery → Info: dome */}
        <WaveDivider topColor="#EEF9F8" bottomColor="#FFF4E8" height={56} />
        <InfoSection />

        {/* Info → CTA: no divider — CTA has its own full-bleed bg */}
        <FinalCTASection onOpenModal={() => setModalOpen(true)} />
        <ContactSection onOpenPrivacy={() => setLegalDoc('privacy')} />
      </main>
      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenModal={() => setModalOpen(true)}
      />
      <VisitModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
};

export default HomePage;
