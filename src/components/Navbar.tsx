import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NICO_SPRING, RollButton } from './NicoMotion';

export type PageId = 'home' | 'work' | 'studio' | 'news';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; color: string }[] = [
  { id: 'home', label: 'Home', color: '#CDBBFF' },
  { id: 'work', label: 'Work', color: '#FFE36E' },
  { id: 'studio', label: 'Studio', color: '#FFB3D1' },
  { id: 'news', label: 'News', color: '#A8D8FF' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenContact,
  onOpenResume,
}) => {
  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -52, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...NICO_SPRING, delay: 0.08 }}
      className="fixed top-[6px] sm:top-[8px] left-1/2 -translate-x-1/2 z-50"
    >
      {/* Dynamic Island Notch attached to the top bezel */}
      <motion.nav
        aria-label="Main"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        layout
        transition={{ duration: 0.4, ease: [0.16, 0.84, 0.24, 1] }}
        className="flex items-center gap-2 sm:gap-2.5 bg-[#0E0E0E] text-white px-2.5 sm:px-3 h-[48px] sm:h-[50px] rounded-b-[20px] shadow-[0_8px_28px_rgba(0,0,0,0.22)]"
      >
        {/* Avatar + Wordmark */}
        <button
          onClick={() => handleNav('home')}
          aria-label="fagun™, home"
          className="flex items-center gap-2 pr-1 cursor-pointer group shrink-0"
        >
          <motion.img
            whileHover={{ rotate: -8, scale: 1.08 }}
            transition={NICO_SPRING}
            src="Assets/Icons/profile-hero.png"
            alt="Mejbaur Bahar Fagun"
            className="w-7 h-7 rounded-full object-cover bg-[#FFE36E]"
          />
          <span className="font-display font-bold text-sm sm:text-[15px] tracking-tight text-white">
            fagun<sup className="text-[9px] font-medium text-white/60 ml-0.5">™</sup>
          </span>
        </button>

        {/* Desktop: 4 Colored Dots at rest -> Expands to Home / Work / Studio / News on hover */}
        <div className="hidden md:flex items-center px-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                title={item.label}
                className={`relative flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${
                  hovered
                    ? `px-2.5 py-1 gap-1.5 ${
                        isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:text-white'
                      }`
                    : 'px-1.5 py-1'
                }`}
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    isActive && !hovered ? 'w-2.5 h-2.5 scale-110' : 'w-2 h-2'
                  }`}
                  style={{ backgroundColor: item.color }}
                />
                <AnimatePresence initial={false}>
                  {hovered && (
                    <motion.span
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 'auto', opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 0.84, 0.24, 1] }}
                      className="overflow-hidden whitespace-nowrap text-xs font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Rolling Let's Talk Pill */}
        <RollButton
          variant="white"
          onClick={() => {
            setMobileOpen(false);
            onOpenContact();
          }}
          className="px-3 sm:px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-nico-dot" />
            <span>Let&apos;s talk</span>
          </span>
        </RollButton>
      </motion.nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={NICO_SPRING}
            className="md:hidden mt-2 bg-[#0E0E0E] text-white rounded-2xl p-3 border border-white/10 shadow-2xl flex flex-col gap-1 min-w-[220px]"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-left ${
                  activePage === item.id ? 'bg-white/15' : 'hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <span className="text-white/40 text-xs">↗</span>
              </button>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/10 text-sm font-medium text-left border-t border-white/10 mt-1 pt-2.5"
            >
              <span>Download CV</span>
              <span className="text-white/40 text-xs">PDF</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
