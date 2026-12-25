import React, { useState, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, PageId } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';

const FoundedSection = lazy(() => import('./components/FoundedSection').then(m => ({ default: m.FoundedSection })));
const ExperienceSection = lazy(() => import('./components/ExperienceSection').then(m => ({ default: m.ExperienceSection })));
const SkillsSection = lazy(() => import('./components/SkillsSection').then(m => ({ default: m.SkillsSection })));
const CertificationsSection = lazy(() => import('./components/CertificationsSection').then(m => ({ default: m.CertificationsSection })));
const PlansSection = lazy(() => import('./components/PlansSection').then(m => ({ default: m.PlansSection })));
const SqaPlatformSection = lazy(() => import('./components/SqaPlatformSection').then(m => ({ default: m.SqaPlatformSection })));
const RightNowSection = lazy(() => import('./components/RightNowSection').then(m => ({ default: m.RightNowSection })));
const InteractiveLab = lazy(() => import('./components/InteractiveLab').then(m => ({ default: m.InteractiveLab })));
const ContactSection = lazy(() => import('./components/ContactSection').then(m => ({ default: m.ContactSection })));
const Footer = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const ResumeModal = lazy(() => import('./components/ResumeModal').then(m => ({ default: m.ResumeModal })));
const StartProjectModal = lazy(() => import('./components/StartProjectModal').then(m => ({ default: m.StartProjectModal })));

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);

  const closeContact = useCallback(() => setIsContactModalOpen(false), []);

  const handleOpenContact = () => {
    setIsContactModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0E0E0E] p-[8px] selection:bg-[#FFE36E] selection:text-[#0E0E0E]">
      {/* Fixed Rounded Black Viewport Frame matching nicotm.framer.website */}
      <div className="nico-viewport-frame" aria-hidden="true" />

      {/* Top Dynamic Island Notch Header */}
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      <main className="bg-white">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Hero
                onOpenResume={() => setIsResumeOpen(true)}
                onOpenContact={handleOpenContact}
              />
              <ProjectsSection onViewAll={() => { setActivePage('work'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
              <Suspense fallback={null}>
                <FoundedSection />
                <ExperienceSection />
                <SkillsSection onOpenContact={handleOpenContact} />
                <CertificationsSection />
                <PlansSection onOpenContact={handleOpenContact} />
                <SqaPlatformSection onViewAll={() => { setActivePage('news'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
                <RightNowSection onOpenContact={handleOpenContact} />
                <InteractiveLab />
              </Suspense>
            </motion.div>
          )}

          {activePage === 'work' && (
            <motion.div
              key="work"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <ProjectsSection fullPage />
            </motion.div>
          )}

          {activePage === 'studio' && (
            <motion.div
              key="studio"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="pt-14"
            >
              <Suspense fallback={null}>
                <FoundedSection />
                <ExperienceSection />
                <SkillsSection onOpenContact={handleOpenContact} />
                <CertificationsSection />
                <InteractiveLab />
                <RightNowSection onOpenContact={handleOpenContact} />
              </Suspense>
            </motion.div>
          )}

          {activePage === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <Suspense fallback={null}>
                <SqaPlatformSection fullPage />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dark CTA Band + Footer */}
        <Suspense fallback={null}>
          <ContactSection />
          <Footer
            onOpenResume={() => setIsResumeOpen(true)}
            onNavigate={setActivePage}
          />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}

        {/* Always mounted so the close animation can play */}
        <StartProjectModal
          isOpen={isContactModalOpen}
          onClose={closeContact}
          onNavigate={setActivePage}
          activePage={activePage}
        />
      </Suspense>
    </div>
  );
}
