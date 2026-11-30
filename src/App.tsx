import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, PageId } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { FoundedSection } from './components/FoundedSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { PlansSection } from './components/PlansSection';
import { InteractiveLab } from './components/InteractiveLab';
import { SqaPlatformSection } from './components/SqaPlatformSection';
import { RightNowSection } from './components/RightNowSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { StartProjectModal } from './components/StartProjectModal';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);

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
              transition={{ duration: 0.25 }}
            >
              <Hero
                onOpenResume={() => setIsResumeOpen(true)}
                onOpenContact={handleOpenContact}
              />
              <ProjectsSection onViewAll={() => { setActivePage('work'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
              <FoundedSection />
              <ExperienceSection />
              <SkillsSection onOpenContact={handleOpenContact} />
              <CertificationsSection />
              <PlansSection onOpenContact={handleOpenContact} />
              <SqaPlatformSection onViewAll={() => { setActivePage('news'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
              <RightNowSection onOpenContact={handleOpenContact} />
              <InteractiveLab />
            </motion.div>
          )}

          {activePage === 'work' && (
            <motion.div
              key="work"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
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
              transition={{ duration: 0.25 }}
              className="pt-14"
            >
              <FoundedSection />
              <ExperienceSection />
              <SkillsSection onOpenContact={handleOpenContact} />
              <CertificationsSection />
              <InteractiveLab />
              <RightNowSection onOpenContact={handleOpenContact} />
            </motion.div>
          )}

          {activePage === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <SqaPlatformSection fullPage />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dark CTA Band + Footer (present on every page like nicotm.framer.website) */}
        <ContactSection />
        <Footer
          onOpenResume={() => setIsResumeOpen(true)}
          onNavigate={setActivePage}
        />
      </main>

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <StartProjectModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onNavigate={setActivePage}
      />
    </div>
  );
}
