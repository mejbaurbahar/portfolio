import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { NICO_SPRING, RollingNumber, RollButton } from './NicoMotion';

interface PlansSectionProps {
  onOpenContact: () => void;
}

export const PlansSection: React.FC<PlansSectionProps> = ({ onOpenContact }) => {
  const [billing, setBilling] = useState<'upfront' | 'monthly'>('upfront');

  return (
    <section id="plans" className="nico-section px-5 sm:px-8 md:px-10 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-start gap-2">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[64px] leading-[0.95] text-[#0E0E0E]">
            Engagements
          </h2>
          <span className="font-mono text-xs sm:text-sm font-medium text-[#6B6B6B] mt-1">
            02
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs sm:text-sm text-[#6B6B6B]">
            Two models. Fixed scope, zero guesswork.
          </span>

          {/* Toggle matching Upfront -6% | Monthly */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#F3F3F3]">
            <button
              onClick={() => setBilling('upfront')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                billing === 'upfront'
                  ? 'bg-white text-[#0E0E0E] shadow-sm'
                  : 'text-[#6B6B6B] hover:text-[#0E0E0E]'
              }`}
            >
              <span>Full-Time / Sprint</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#CDBBFF] text-[10px] font-semibold text-[#0E0E0E]">
                Fast
              </span>
            </button>
            <button
              onClick={() => setBilling('monthly')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-white text-[#0E0E0E] shadow-sm'
                  : 'text-[#6B6B6B] hover:text-[#0E0E0E]'
              }`}
            >
              Advisory
            </button>
          </div>
        </div>
      </div>

      {/* 2 Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left Grey Card — QA & AppSec Audit Sprint */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={NICO_SPRING}
          className="rounded-[22px] bg-[#F3F3F3] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#0E0E0E] mb-1.5">
              Audit &amp; Framework
            </h3>
            <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-sm mb-6">
              One focused engagement: Playwright architecture, OWASP AppSec audit, or k6 load suite.
            </p>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-display font-semibold text-4xl sm:text-5xl text-[#0E0E0E]">
                <RollingNumber value={billing === 'upfront' ? '4–6 wks' : 'Monthly'} />
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFB3D1] text-[11px] font-semibold text-[#0E0E0E]">
                Turnkey Delivery
              </span>
            </div>
            <p className="text-xs text-[#6B6B6B] mb-6">
              Zero-flakiness CI/CD test suite handed over with full documentation.
            </p>

            <div className="space-y-2.5 mb-8">
              {[
                'Playwright / Cypress POM architecture',
                'OWASP Top 10 & API security audit',
                'GitHub Actions parallel CI sharding',
                'Allure trace & Slack failure alerts',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 text-sm text-[#0E0E0E]">
                  <span className="w-5 h-5 rounded-full bg-[#FFB3D1]/60 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#0E0E0E]" />
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-t border-black/10 text-xs mb-5">
              <div>
                <div className="text-[#6B6B6B]">Timeline</div>
                <div className="font-semibold text-[#0E0E0E]">4–6 weeks</div>
              </div>
              <div>
                <div className="text-[#6B6B6B]">Coverage</div>
                <div className="font-semibold text-[#0E0E0E]">85%+ target</div>
              </div>
              <div>
                <div className="text-[#6B6B6B]">Stack</div>
                <div className="font-semibold text-[#0E0E0E]">TS / Python</div>
              </div>
              <div>
                <div className="text-[#6B6B6B]">Availability</div>
                <div className="font-semibold text-[#0E0E0E]">Open now</div>
              </div>
            </div>

            <RollButton
              variant="dark"
              onClick={onOpenContact}
              className="w-full py-3.5 text-sm font-semibold"
            >
              Start a sprint
            </RollButton>
          </div>
        </motion.div>

        {/* Right Yellow Card — Senior SDET / QA Lead */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ...NICO_SPRING, delay: 0.1 }}
          className="rounded-[22px] bg-[#FFE36E] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#0E0E0E] mb-1.5">
              Senior SDET / QA Lead
            </h3>
            <p className="text-xs sm:text-sm text-[#0E0E0E]/75 max-w-sm mb-6">
              Embedded quality leadership for engineering teams shipping web, APIs, and AI/LLM products.
            </p>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-display font-semibold text-4xl sm:text-5xl text-[#0E0E0E]">
                <RollingNumber value={billing === 'upfront' ? 'Full-Time' : 'Retainer'} />
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold text-[#0E0E0E]">
                Remote Worldwide
              </span>
            </div>
            <p className="text-xs text-[#0E0E0E]/75 mb-6">
              6+ years leading 8-engineer QA teams, AI guardrails, and shift-left pipelines.
            </p>

            <div className="space-y-2.5 mb-8">
              {[
                'End-to-end SDET & QA team leadership',
                'AI/ML & LLM guardrail evaluation suites',
                'k6 performance & stress benchmarking',
                'Continuous DevSecOps & Burp Suite gates',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 text-sm text-[#0E0E0E]">
                  <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#0E0E0E]" />
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-t border-black/10 text-xs mb-5">
              <div>
                <div className="text-[#0E0E0E]/70">Experience</div>
                <div className="font-semibold text-[#0E0E0E]">6+ years</div>
              </div>
              <div>
                <div className="text-[#0E0E0E]/70">Location</div>
                <div className="font-semibold text-[#0E0E0E]">Global Remote</div>
              </div>
              <div>
                <div className="text-[#0E0E0E]/70">Certifications</div>
                <div className="font-semibold text-[#0E0E0E]">CEH · CAP · ISTQB</div>
              </div>
              <div>
                <div className="text-[#0E0E0E]/70">Status</div>
                <div className="font-semibold text-[#0E0E0E]">Available</div>
              </div>
            </div>

            <RollButton
              variant="dark"
              onClick={onOpenContact}
              className="w-full py-3.5 text-sm font-semibold"
            >
              Hire for Senior SDET
            </RollButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
