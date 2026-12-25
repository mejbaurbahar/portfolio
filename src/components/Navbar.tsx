import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Menu, Pencil, X } from 'lucide-react';
import { NICO_SPRING, RollButton } from './NicoMotion';
import { useScrollStatus } from './useScrollStatus';

export type PageId = 'home' | 'work' | 'studio' | 'news';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenContact: () => void;
  draft?: string | null;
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
  draft,
  onOpenResume,
}) => {
  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stretch, setStretch] = useState(0); // -5..5, follows the pointer
  const { phase, progress, label, minutes, showNext } = useScrollStatus();
  const saved = draft !== null && draft !== undefined;
  const live = phase !== 'idle' || saved;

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
      {/* Dynamic Island Notch attached to the top bezel: swells on hover, squishes on press */}
      <motion.nav
        aria-label="Main"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setStretch(0); }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          const r = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          setStretch(Math.round(Math.sign(x) * Math.min(1, Math.abs(x) * 2) ** 2 * 5));
        }}
        animate={{ height: hovered ? 54 : 50, paddingLeft: 12 + Math.max(0, -stretch), paddingRight: 12 + Math.max(0, stretch) }}
        whileTap={{ scaleX: 0.975 }}
        transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        className="nico-notch relative flex items-center gap-2 sm:gap-2.5 bg-[#0E0E0E] text-white rounded-b-[20px] shadow-[0_8px_28px_rgba(0,0,0,0.22)] w-max max-w-[calc(100vw-48px)]"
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
          <AnimatePresence initial={false}>
            {!live && (
              <motion.span
                initial={{ width: 0, opacity: 0, y: -12 }}
                animate={{ width: 'auto', opacity: 1, y: 0 }}
                exit={{ width: 0, opacity: 0, y: -12 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                className="overflow-hidden whitespace-nowrap font-display font-bold text-sm sm:text-[15px] tracking-tight text-white"
              >
                fagun<sup className="text-[9px] font-medium text-white/60 ml-0.5">™</sup>
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Scroll status: progress ring, then "All read", then the next step */}
        <AnimatePresence initial={false}>
          {live && (
            <motion.button
              initial={{ width: 0, opacity: 0, y: 12 }}
              animate={{ width: 'auto', opacity: 1, y: 0 }}
              exit={{ width: 0, opacity: 0, y: -12 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              onClick={() => (saved || showNext ? onOpenContact() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
              aria-label={saved ? 'Reopen your draft' : showNext ? 'Next: start a project' : 'Back to top'}
              className="flex items-center gap-2 min-w-0 overflow-hidden whitespace-nowrap text-xs sm:text-[13px] cursor-pointer"
            >
              {saved ? (
                <>
                  <span className="w-5 h-5 rounded-full bg-[#FFE36E] flex items-center justify-center shrink-0">
                    <Pencil className="w-3 h-3 text-[#0E0E0E]" />
                  </span>
                  <span className="font-semibold">Draft saved</span>
                  <span className="text-white/60 hidden sm:inline">{draft || 'Continue'}</span>
                </>
              ) : (<>
              {phase === 'done' && !showNext ? (
                <span className="w-5 h-5 rounded-full bg-[#22C55E] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-[#0E0E0E]" strokeWidth={3} />
                </span>
              ) : (
                <svg viewBox="0 0 20 20" className="w-5 h-5 -rotate-90 shrink-0" aria-hidden="true">
                  <circle cx="10" cy="10" r="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2.5" />
                  <circle cx="10" cy="10" r="8" fill="none" stroke="#CDBBFF" strokeWidth="2.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />
                </svg>
              )}
              <span className="font-semibold">{showNext ? 'Next' : phase === 'done' ? 'All read' : label}</span>
              {(showNext || phase === 'reading') && (
                <span className="text-white/60 hidden sm:inline">{showNext ? 'Start a project' : `${minutes} min left`}</span>
              )}
              </>)}
            </motion.button>
          )}
        </AnimatePresence>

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
                      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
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
