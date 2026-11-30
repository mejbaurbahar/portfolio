import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { NICO_SPRING, RollButton } from './NicoMotion';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenContact }) => {
  const [localTime, setLocalTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        });
        setLocalTime(formatted);
      } catch {
        setLocalTime('9:58 PM');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="nico-frame px-5 sm:px-8 md:px-10 pt-6 pb-6 min-h-[88vh] flex flex-col justify-between relative overflow-hidden"
    >
      {/* Top Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...NICO_SPRING, delay: 0.05 }}
        className="flex items-center justify-between gap-3 pt-1"
      >
        <div className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#0E0E0E] flex items-center gap-2">
          <span>Hello</span>
          <motion.span
            animate={{ rotate: [0, 14, -8, 12, 0] }}
            transition={{ duration: 1.8, delay: 0.6, repeat: Infinity, repeatDelay: 5 }}
            className="inline-block origin-bottom-right"
          >
            👋
          </motion.span>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onOpenContact}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF7EE] text-[#166534] text-xs font-medium hover:bg-[#DCFCE7] transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-nico-dot" />
          <span className="hidden sm:inline">{PERSONAL_INFO.availability}</span>
          <span className="sm:hidden">Available for Senior SDET</span>
        </motion.button>
      </motion.div>

      {/* Main Signature Chip Headline */}
      <div className="my-auto pt-16 sm:pt-24 pb-10">
        <h1 className="sr-only">
          Mejbaur Bahar Fagun — Senior SDET, Test Automation, AppSec &amp; AI/ML QA
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 sm:gap-2.5 max-w-5xl">
            {/* Upper Block: Avatar Tile + 2 Rows */}
            <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3">
              {/* Yellow Square Avatar Tile */}
              <motion.button
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.04, rotate: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ ...NICO_SPRING, delay: 0.12 }}
                onClick={() => {
                  const el = document.getElementById('experience');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                title="Mejbaur Bahar Fagun — Senior SDET & CEH"
                className="w-28 h-28 sm:w-40 sm:h-40 md:w-[186px] md:h-[186px] shrink-0 rounded-[16px] bg-[#FFE36E] overflow-hidden relative group cursor-pointer"
              >
                <img
                  src="Assets/Icons/profile-hero.png"
                  alt="Mejbaur Bahar Fagun"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </motion.button>

              {/* Two Text Chip Rows */}
              <div className="flex flex-col gap-2 sm:gap-2.5">
                {/* Row 1 */}
                <div className="flex flex-wrap items-center gap-2">
                  <motion.a
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3, backgroundColor: '#EAEAEA' }}
                    transition={{ ...NICO_SPRING, delay: 0.18 }}
                    href="#work"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToWork();
                    }}
                    className="group inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-[14px] bg-[#F3F3F3] font-display font-medium text-3xl sm:text-5xl md:text-[62px] leading-none tracking-[-0.04em] text-[#0E0E0E]"
                  >
                    Autom
                    <span className="inline-block text-[#D63384] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:rotate-[360deg] group-hover:scale-110">
                      @
                    </span>
                    tion,
                  </motion.a>

                  <motion.a
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3, backgroundColor: '#EAEAEA' }}
                    transition={{ ...NICO_SPRING, delay: 0.24 }}
                    href="#skills"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-[14px] bg-[#F3F3F3] font-display font-medium text-3xl sm:text-5xl md:text-[62px] leading-none tracking-[-0.04em] text-[#0E0E0E]"
                  >
                    AppSec
                    <motion.span
                      initial={{ rotate: -26, scale: 0.3, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      transition={{ ...NICO_SPRING, delay: 0.52 }}
                      className="inline-block text-[#7C65FF] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
                    >
                      !
                    </motion.span>
                  </motion.a>
                </div>

                {/* Row 2 */}
                <div className="flex flex-wrap items-center gap-2">
                  <motion.span
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ rotate: 8, scale: 1.06 }}
                    transition={{ ...NICO_SPRING, delay: 0.3 }}
                    className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[12px] bg-[#CDBBFF] font-display font-medium text-2xl sm:text-4xl md:text-[46px] leading-none text-[#0E0E0E]"
                  >
                    &amp;
                  </motion.span>

                  <motion.a
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3, backgroundColor: '#EAEAEA' }}
                    transition={{ ...NICO_SPRING, delay: 0.36 }}
                    href="#lab"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-[14px] bg-[#F3F3F3] font-display font-medium text-3xl sm:text-5xl md:text-[62px] leading-none tracking-[-0.04em] text-[#0E0E0E]"
                  >
                    AI/ML QA
                  </motion.a>

                  <motion.span
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ rotate: -6, scale: 1.06 }}
                    transition={{ ...NICO_SPRING, delay: 0.42 }}
                    className="inline-flex items-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[12px] bg-[#FFB3D1] font-display font-medium text-xl sm:text-3xl md:text-[38px] leading-none text-[#0E0E0E]"
                  >
                    for
                  </motion.span>

                  <motion.span
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3 }}
                    transition={{ ...NICO_SPRING, delay: 0.46 }}
                    className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-[14px] bg-[#F3F3F3] font-display font-medium text-3xl sm:text-5xl md:text-[62px] leading-none tracking-[-0.04em] text-[#0E0E0E]"
                  >
                    web,
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Lower Row */}
            <div className="flex flex-wrap items-center gap-2">
              <motion.span
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -3 }}
                transition={{ ...NICO_SPRING, delay: 0.5 }}
                className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-[14px] bg-[#F3F3F3] font-display font-medium text-3xl sm:text-5xl md:text-[62px] leading-none tracking-[-0.04em] text-[#0E0E0E]"
              >
                APIs
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ rotate: 6, scale: 1.06 }}
                transition={{ ...NICO_SPRING, delay: 0.54 }}
                className="inline-flex items-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[12px] bg-[#FFE36E] font-display font-medium text-xl sm:text-3xl md:text-[38px] leading-none text-[#0E0E0E]"
              >
                and
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -3 }}
                transition={{ ...NICO_SPRING, delay: 0.58 }}
                className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 rounded-[14px] bg-[#F3F3F3] font-display font-medium text-3xl sm:text-5xl md:text-[62px] leading-none tracking-[-0.04em] text-[#0E0E0E]"
              >
                cloud.
              </motion.span>
            </div>
          </div>

          {/* Right-Aligned Rolling Action Pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...NICO_SPRING, delay: 0.62 }}
            className="flex flex-wrap items-center gap-2.5 shrink-0 pb-1"
          >
            <RollButton
              variant="dark"
              onClick={scrollToWork}
              className="px-5 py-3 text-sm"
            >
              See all work
            </RollButton>
            <a
              href="/MEJBAUR_BAHAR_Resume_SDET.pdf"
              download="MEJBAUR_BAHAR_Resume_SDET.pdf"
              className="group relative overflow-hidden inline-flex items-center justify-center rounded-full font-medium transition-colors duration-300 bg-[#F3F3F3] text-[#0E0E0E] hover:bg-[#E5E5E5] px-5 py-3 text-sm"
            >
              <span className="relative block overflow-hidden leading-none py-0.5">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:-translate-y-full">
                  Download CV
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-0"
                >
                  Download CV
                </span>
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-black/5 text-xs sm:text-[13px]"
      >
        <div className="flex items-center gap-2">
          <span className="text-[#6B6B6B]">Base</span>
          <span className="font-medium text-[#0E0E0E] truncate">{PERSONAL_INFO.location}</span>
        </div>

        <div className="flex items-center gap-2 lg:justify-center">
          <span className="text-[#6B6B6B]">Local time</span>
          <span className="font-medium text-[#0E0E0E] tabular-nums">{localTime}</span>
          <span className="inline-flex items-center gap-1 text-[#6B6B6B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-nico-dot" />
            Open now
          </span>
        </div>

        <div className="flex items-center gap-2 lg:justify-center">
          <span className="text-[#6B6B6B]">Latest</span>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToWork();
            }}
            className="font-medium text-[#0E0E0E] hover:underline truncate"
          >
            Fagun MCP, 2026
          </a>
        </div>

        <div className="flex items-center gap-2 lg:justify-end">
          <span className="text-[#6B6B6B]">Mail</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="font-medium text-[#0E0E0E] hover:underline truncate"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>
      </motion.div>
    </section>
  );
};
