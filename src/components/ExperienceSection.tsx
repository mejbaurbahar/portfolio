import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Trophy, MapPin } from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO } from '../data/portfolioData';
import {
  NICO_SPRING,
  RollingNumber,
  ScrollRevealStatement,
  FloatingCursorTag,
} from './NicoMotion';

export const ExperienceSection: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((e) => e.id === activeExpId) || EXPERIENCES[0];

  return (
    <section id="experience" className="nico-frame cv-auto px-5 sm:px-8 md:px-10 py-8 sm:py-12 relative">
      {/* Editorial Statement Header with Scroll Word Reveal & Floating Cursor Badges */}
      <div className="relative flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8 sm:mb-12">
        <div className="relative max-w-4xl">
          <ScrollRevealStatement
            text="Mejbaur Bahar Fagun is a Senior SDET & Ethical Hacker building enterprise automation, AppSec audits, and AI/ML quality systems, and he stays until zero-defect release."
            className="font-display font-medium text-2xl sm:text-4xl md:text-[44px] leading-[1.15] tracking-[-0.03em] text-[#0E0E0E]"
          />

          {/* Floating Cursor Badges matching Nico / Lea / Jonas */}
          <FloatingCursorTag
            label="Playwright"
            bg="#FFE36E"
            className="absolute -bottom-5 left-[28%]"
            delay={0}
          />
          <FloatingCursorTag
            label="AppSec"
            bg="#FFB3D1"
            className="absolute -top-4 left-[58%]"
            delay={1.2}
          />
          <FloatingCursorTag
            label="AI/ML QA"
            bg="#CDBBFF"
            className="absolute -bottom-4 right-[8%]"
            delay={2.4}
          />
        </div>

        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={NICO_SPRING}
          href="#credentials"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('credentials')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="self-start shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F3F3F3] hover:bg-[#E5E5E5] text-xs font-medium text-[#0E0E0E] transition-colors"
        >
          <img
            src="Assets/Icons/profile-hero.png"
            alt="Fagun"
            className="w-5 h-5 rounded-full object-cover bg-[#FFE36E]"
          />
          <span>Credentials &amp; Orgs</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </motion.a>
      </div>

      {/* 5-Card Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left 8 Columns: 2x2 Bento */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Card 1: Lavender — 15,000+ Tests Automated */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...NICO_SPRING, delay: 0.05 }}
            className="sm:col-span-7 rounded-[18px] bg-[#CDBBFF] p-5 sm:p-6 flex flex-col justify-between min-h-[250px] relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="font-display font-semibold text-5xl sm:text-6xl text-[#0E0E0E] tracking-tight">
                <RollingNumber value={PERSONAL_INFO.testsAutomated} />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[11px] font-semibold text-[#0E0E0E]">
                Playwright · CI
              </span>
            </div>

            <div className="flex items-end justify-between gap-4 mt-6">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-medium text-[#0E0E0E]">
                    Playwright <strong className="font-semibold">98%</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-medium text-[#0E0E0E]">
                    Cypress <strong className="font-semibold">92%</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-medium text-[#0E0E0E]">
                    k6 <strong className="font-semibold">94%</strong>
                  </span>
                </div>
                <div className="font-medium text-sm text-[#0E0E0E]">
                  Automated tests in CI/CD
                </div>
                <div className="text-xs text-[#0E0E0E]/70">
                  Flakiness rate {PERSONAL_INFO.flakinessRate}
                </div>
              </div>

              {/* Animated Ascending Bar Chart */}
              <div className="hidden sm:flex items-end gap-1.5 h-28 shrink-0">
                {[32, 48, 64, 80].map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ ...NICO_SPRING, delay: 0.15 + i * 0.08 }}
                    style={{ height: `${h}px`, originY: 1 }}
                    className="w-6 rounded-t-md bg-black/10"
                  />
                ))}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...NICO_SPRING, delay: 0.5 }}
                  style={{ originY: 1 }}
                  className="w-8 h-28 rounded-t-md bg-[#0E0E0E] flex items-start justify-center pt-1.5"
                >
                  <span className="text-[9px] font-semibold text-white">2026</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Yellow — 25+ Frameworks Built */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...NICO_SPRING, delay: 0.12 }}
            className="sm:col-span-5 rounded-[18px] bg-[#FFE36E] p-5 sm:p-6 flex flex-col justify-between min-h-[250px]"
          >
            <div className="flex items-start justify-between">
              <div className="font-display font-semibold text-5xl sm:text-6xl text-[#0E0E0E] tracking-tight">
                <RollingNumber value={PERSONAL_INFO.frameworksBuilt} />
              </div>
              <span className="text-xl">🏷️</span>
            </div>

            <div className="my-4 flex flex-wrap items-center gap-2">
              {['Playwright', 'OWASP', 'k6', 'MCP', 'Appium'].map((badge) => (
                <span
                  key={badge}
                  className="px-2.5 py-1 rounded-md bg-black/10 text-[11px] font-mono font-semibold text-[#0E0E0E]"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div>
              <div className="font-medium text-sm text-[#0E0E0E]">
                Enterprise frameworks built
              </div>
              <div className="text-xs text-[#0E0E0E]/70">
                {PERSONAL_INFO.yearsExperience} years of SDET &amp; AppSec delivery
              </div>
            </div>
          </motion.div>

          {/* Card 3: Sky Blue — 4 Verified Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...NICO_SPRING, delay: 0.18 }}
            className="sm:col-span-5 rounded-[18px] bg-[#B9DCFF] p-5 sm:p-6 flex flex-col justify-between min-h-[240px]"
          >
            <div className="flex items-start justify-between">
              <div className="font-display font-semibold text-5xl sm:text-6xl text-[#0E0E0E] tracking-tight">
                <RollingNumber value="4" />
              </div>
              <Trophy className="w-6 h-6 text-[#0E0E0E]" />
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {['CEH', 'CAP', 'ISTQB', 'Playwright'].map((cert) => (
                  <span
                    key={cert}
                    className="px-2.5 py-1 rounded-full bg-white text-[11px] font-semibold text-[#0E0E0E]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
              <div className="font-medium text-sm text-[#0E0E0E]">
                Verified certifications
              </div>
              <div className="text-xs text-[#0E0E0E]/70">
                EC-Council, SecOps Group &amp; ISTQB
              </div>
            </div>
          </motion.div>

          {/* Card 4: Pink — 81% Regression Speedup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...NICO_SPRING, delay: 0.24 }}
            className="sm:col-span-7 rounded-[18px] bg-[#FFB3D1] p-5 sm:p-6 flex flex-col justify-between min-h-[240px] relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="font-display font-semibold text-5xl sm:text-6xl text-[#0E0E0E] tracking-tight">
                <RollingNumber value="81%" />
              </div>
              <span className="px-3 py-1 rounded-full bg-white text-[11px] font-semibold text-[#0E0E0E]">
                Markopolo AI
              </span>
            </div>

            <div className="flex items-end justify-between gap-4 mt-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[11px] font-medium text-[#0E0E0E] mb-3">
                  CI/CD Regression Speedup
                </span>
                <div className="font-medium text-sm text-[#0E0E0E]">
                  Regression cycle cut
                </div>
                <div className="text-xs text-[#0E0E0E]/75">
                  Playwright + Python parallel sharding
                </div>
              </div>

              {/* Animated Before / After Comparison */}
              <div className="flex items-end gap-2 shrink-0">
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...NICO_SPRING, delay: 0.3 }}
                  style={{ originY: 1 }}
                  className="w-16 h-16 rounded-t-lg bg-black/15 p-2 flex flex-col justify-between"
                >
                  <span className="text-[10px] text-[#0E0E0E]/70">Before</span>
                  <span className="font-display font-semibold text-sm text-[#0E0E0E]">4 hrs</span>
                </motion.div>
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...NICO_SPRING, delay: 0.42 }}
                  style={{ originY: 1 }}
                  className="w-20 h-28 rounded-t-lg bg-[#0E0E0E] p-2.5 flex flex-col justify-between text-white"
                >
                  <span className="text-[10px] text-white/60">After</span>
                  <span className="font-display font-semibold text-lg">45m</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 4 Columns: Black Career Switcher Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ...NICO_SPRING, delay: 0.28 }}
          className="lg:col-span-4 rounded-[18px] bg-[#0E0E0E] text-white p-6 flex flex-col justify-between min-h-[500px]"
        >
          <div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl leading-tight mb-2">
              {EXPERIENCES.length} roles, one quality standard.
            </h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-5">
              Click any role to inspect career milestones, architecture impact, and stack.
            </p>

            {/* Role Selector List */}
            <div className="space-y-1">
              {EXPERIENCES.map((exp) => {
                const isActive = exp.id === activeExp.id;
                return (
                  <motion.button
                    key={exp.id}
                    whileHover={{ x: isActive ? 0 : 3 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => setActiveExpId(exp.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0E0E0E]'
                        : 'text-white/65 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {exp.logoUrl ? (
                        <img
                          src={exp.logoUrl}
                          alt={exp.company}
                          className="w-6 h-6 rounded-full object-contain bg-white p-0.5 shrink-0"
                        />
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-[#FFE36E] text-[#0E0E0E] text-[10px] font-bold flex items-center justify-center shrink-0">
                          {exp.company.slice(0, 2)}
                        </span>
                      )}
                      <span className="font-display font-semibold text-sm truncate">
                        {exp.company}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono shrink-0 ${
                        isActive ? 'text-[#0E0E0E]/70' : 'text-white/40'
                      }`}
                    >
                      {exp.period.split('·')[0].trim()}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Active Role Details with Crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-5 pt-4 border-t border-white/10"
            >
              <div className="flex items-center gap-1.5 text-xs text-[#FFE36E] font-medium mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-nico-dot" />
                <span>{activeExp.role}</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-white/50 mb-2.5">
                <MapPin className="w-3 h-3" />
                <span>{activeExp.location}</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed line-clamp-3 mb-3">
                {activeExp.highlights[0]}
              </p>
              <div className="flex flex-wrap gap-1">
                {activeExp.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium text-white/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
