import React, { Suspense, lazy, useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import { DevModeProvider } from './context/DevModeContext';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/ui/Navbar';
import { SocialDock } from './components/ui/SocialDock';
import { DeveloperModeModal } from './components/ui/DeveloperModeModal';
import { LoadingScreen } from './components/sections/LoadingScreen';
import { HeroSection } from './components/sections/HeroSection';

// Lazy load heavy sections for performance
const AboutSection = lazy(() => import('./components/sections/AboutSection').then(m => ({ default: m.AboutSection })));
const SkillsSection = lazy(() => import('./components/sections/SkillsSection').then(m => ({ default: m.SkillsSection })));
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection').then(m => ({ default: m.ProjectsSection })));
const LokaSection = lazy(() => import('./components/sections/LokaSection').then(m => ({ default: m.LokaSection })));
const TimelineSection = lazy(() => import('./components/sections/TimelineSection').then(m => ({ default: m.TimelineSection })));
const ContactSection = lazy(() => import('./components/sections/ContactSection').then(m => ({ default: m.ContactSection })));
const PreFooterCTA = lazy(() => import('./components/sections/PreFooterCTA').then(m => ({ default: m.PreFooterCTA })));
const Footer = lazy(() => import('./components/sections/Footer').then(m => ({ default: m.Footer })));
const CinematicOutro = lazy(() => import('./components/sections/CinematicOutro').then(m => ({ default: m.CinematicOutro })));
const SceneCanvas = lazy(() => import('./components/canvas/SceneCanvas').then(m => ({ default: m.SceneCanvas })));

const SectionFallback = () => (
  <div className="w-full py-32 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[#22D3EE]/40 border-t-[#22D3EE] rounded-full animate-spin" />
  </div>
);

export const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleRestart = () => {
    setIsLoading(true);
  };

  return (
    <div className="relative min-h-screen bg-[#070B14] text-[#F8FAFC] overflow-x-hidden">
      {/* Loading Boot Sequence */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* 3D Background Scene - lazy loaded & only on desktop for performance */}
      <Suspense fallback={null}>
        <SceneCanvas />
      </Suspense>

      {/* Global UI Overlays */}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <SocialDock />
      <DeveloperModeModal />

      {/* Portfolio Sections - Lazy loaded for speed */}
      <main className="relative z-10">
        <HeroSection />

        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <SkillsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ProjectsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <LokaSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TimelineSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <PreFooterCTA />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <CinematicOutro onRestart={handleRestart} />
        <Footer />
      </Suspense>
    </div>
  );
};

export function App() {
  return (
    <AudioProvider>
      <DevModeProvider>
        <AppContent />
      </DevModeProvider>
    </AudioProvider>
  );
}

export default App;
