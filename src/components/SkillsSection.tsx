import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { NICO_SPRING, RollButton } from './NicoMotion';

interface SkillsSectionProps {
  onOpenContact: () => void;
}

const DISCIPLINES = [
  {
    title: 'Test Automation',
    icon: '⚡',
    bg: '#FFE36E',
    cta: 'See Playwright',
    targetId: '#work',
    description:
      'Resilient end-to-end suites with auto-healing locators, parallel CI sharding, and zero flakiness.',
    categoryIndex: 0,
  },
  {
    title: 'AppSec & Hacking',
    icon: '🛡️',
    bg: '#FFB3D1',
    cta: 'See XSS Recon',
    targetId: '#work',
    description:
      'Offensive security audits, OWASP Top 10 exploitation, Burp Suite, and automated DevSecOps gates.',
    categoryIndex: 1,
  },
  {
    title: 'Performance & API',
    icon: '🚀',
    bg: '#B9DCFF',
    cta: 'See k6 Suite',
    targetId: '#work',
    description:
      'Distributed load testing up to 15,000+ VUs, REST/GraphQL contract checks, and p99 latency gates.',
    categoryIndex: 2,
  },
  {
    title: 'AI/ML & QA Ops',
    icon: '✨',
    bg: '#CDBBFF',
    cta: 'See AI Lab',
    targetId: '#lab',
    description:
      'LLM guardrail evaluation, prompt injection defense, Dockerized CI/CD, and ISTQB shift-left culture.',
    categoryIndex: 4,
  },
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenContact }) => {
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const toggleSkill = (key: string) => {
    setExpandedSkill((prev) => (prev === key ? null : key));
  };

  return (
    <section id="skills" className="nico-frame cv-auto px-5 sm:px-8 md:px-10 py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-start gap-2">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[64px] leading-[0.95] text-[#0E0E0E]">
            What I do
          </h2>
          <span className="font-mono text-xs sm:text-sm font-medium text-[#6B6B6B] mt-1">
            04
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-xs sm:text-right">
          Pick a discipline. End-to-end quality engineering from first commit to production.
        </p>
      </div>

      {/* 4 Pastel Capability Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {DISCIPLINES.map((disc, idx) => {
          const category = SKILL_CATEGORIES[disc.categoryIndex];
          const topSkills = category ? category.skills.slice(0, 4) : [];

          return (
            <motion.div
              key={disc.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...NICO_SPRING, delay: idx * 0.07 }}
              className="rounded-[20px] p-2.5 flex flex-col justify-between"
              style={{ backgroundColor: disc.bg }}
            >
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="text-2xl">{disc.icon}</span>
                  <a
                    href={disc.targetId}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(disc.targetId)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3 py-1 rounded-full bg-white text-[#0E0E0E] text-xs font-medium hover:bg-[#0E0E0E] hover:text-white transition-colors"
                  >
                    {disc.cta}
                  </a>
                </div>

                <h3 className="font-display font-semibold text-2xl sm:text-[26px] text-[#0E0E0E] mb-2">
                  {disc.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#0E0E0E]/80 leading-relaxed min-h-[54px]">
                  {disc.description}
                </p>
              </div>

              {/* Inner White Sub-List */}
              <div className="rounded-[14px] bg-white p-2.5 space-y-1">
                {topSkills.map((skill) => {
                  const key = `${disc.title}-${skill.name}`;
                  const isOpen = expandedSkill === key;
                  return (
                    <div key={skill.name} className="rounded-xl overflow-hidden">
                      <button
                        onClick={() => toggleSkill(key)}
                        className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-[#F3F3F3] text-left transition-colors cursor-pointer"
                      >
                        <span className="text-xs sm:text-[13px] font-medium text-[#0E0E0E] truncate">
                          {skill.name}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={NICO_SPRING}
                          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[#0E0E0E]"
                          style={{ backgroundColor: disc.bg }}
                        >
                          <Plus className="w-3 h-3" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-2.5 pb-2.5 pt-1 text-[11px] text-[#555555]">
                              <div className="flex items-center justify-between mb-1">
                                <span>Proficiency</span>
                                <span className="font-mono font-semibold text-[#0E0E0E]">
                                  {skill.level}%
                                </span>
                              </div>
                              {skill.highlight && <p className="leading-snug">{skill.highlight}</p>}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Black CTA Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={NICO_SPRING}
        className="mt-4 rounded-[18px] bg-[#0E0E0E] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <img
            src="Assets/Icons/profile-hero.png"
            alt="Mejbaur Bahar Fagun"
            className="w-10 h-10 rounded-full object-cover bg-[#FFE36E] shrink-0"
          />
          <div>
            <div className="font-display font-semibold text-sm sm:text-base text-white">
              Need an SDET Lead or AppSec Audit?
            </div>
            <div className="text-xs text-white/65">
              Tell me about your stack and release bottlenecks — let&apos;s architect the solution.
            </div>
          </div>
        </div>

        <RollButton
          variant="white"
          onClick={onOpenContact}
          className="self-start sm:self-auto px-5 py-2.5 text-xs sm:text-sm font-semibold shrink-0"
        >
          Let&apos;s talk
        </RollButton>
      </motion.div>
    </section>
  );
};
