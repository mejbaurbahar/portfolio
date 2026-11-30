import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ShieldCheck, Award } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES } from '../data/portfolioData';
import { NICO_SPRING, RollingNumber } from './NicoMotion';

interface ShowcaseItem {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  tags: string[];
  logoUrl?: string;
  link?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  ...CERTIFICATIONS.map((c) => ({
    id: c.id,
    name: c.name,
    subtitle: c.issuer,
    badge: c.credentialId,
    description: c.description,
    tags: c.skillsCovered.slice(0, 3),
    link: c.verificationUrl,
  })),
  ...EXPERIENCES.slice(0, 5).map((e) => ({
    id: e.id,
    name: e.company,
    subtitle: e.role,
    badge: e.period.split('·')[0].trim(),
    description: e.highlights[0],
    tags: e.skills.slice(0, 3),
    logoUrl: e.logoUrl,
  })),
];

export const CertificationsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(SHOWCASE_ITEMS[0].id);
  const selected = SHOWCASE_ITEMS.find((item) => item.id === selectedId) || SHOWCASE_ITEMS[0];

  return (
    <section id="credentials" className="nico-frame px-5 sm:px-8 md:px-10 py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-start gap-2">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[64px] leading-[0.95] text-[#0E0E0E]">
            Credentials &amp; Orgs
          </h2>
          <span className="font-mono text-xs sm:text-sm font-medium text-[#6B6B6B] mt-1">
            0{SHOWCASE_ITEMS.length}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#6B6B6B]">
          Pick a card to inspect verified impact.
        </p>
      </div>

      {/* Left Featured Lavender Card + Right 3x3 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Featured Card */}
        <div className="lg:col-span-4 rounded-[20px] bg-[#CDBBFF] p-5 sm:p-6 flex flex-col justify-between min-h-[320px]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6">
              <span className="font-display font-semibold text-sm text-[#2D1E6B]">
                Verified since 2021
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/80 text-[11px] font-mono font-semibold text-[#0E0E0E]">
                {selected.badge}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  {selected.logoUrl ? (
                    <img
                      src={selected.logoUrl}
                      alt={selected.name}
                      className="w-12 h-12 rounded-2xl object-contain bg-white p-2 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-[#2D1E6B]" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display font-semibold text-xl text-[#0E0E0E] leading-tight">
                      {selected.name}
                    </h3>
                    <p className="text-xs text-[#2D1E6B] font-medium">{selected.subtitle}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#0E0E0E]/85 leading-relaxed mb-4">
                  {selected.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="rounded-2xl bg-white p-3.5 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-[#F3F3F3] text-[11px] font-medium text-[#0E0E0E]"
                >
                  {tag}
                </span>
              ))}
            </div>
            {selected.link && (
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 w-8 h-8 rounded-full bg-[#CDBBFF] hover:bg-[#0E0E0E] hover:text-white flex items-center justify-center text-[#0E0E0E] transition-colors"
                title="Verify credential"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Right 3x3 Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SHOWCASE_ITEMS.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-[16px] p-4 sm:p-5 text-left transition-all flex flex-col justify-between min-h-[115px] cursor-pointer ${
                  active
                    ? 'bg-[#EAE2FF] ring-2 ring-[#7C65FF]'
                    : 'bg-[#F3F3F3] hover:bg-[#EAEAEA]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  {item.logoUrl ? (
                    <img
                      src={item.logoUrl}
                      alt={item.name}
                      className="w-8 h-8 rounded-lg object-contain bg-white p-1"
                    />
                  ) : (
                    <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                      <Award className="w-4 h-4 text-[#0E0E0E]" />
                    </span>
                  )}
                  <span className="text-[10px] font-mono text-[#6B6B6B]">{item.badge}</span>
                </div>

                <div>
                  <div className="font-display font-semibold text-sm text-[#0E0E0E] leading-snug line-clamp-1">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[#6B6B6B] line-clamp-1 mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Impact Quote Strip (matches Camille Roux quote block) */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 rounded-[18px] bg-[#F3F3F3] p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-[#6B6B6B] mb-2">Education &amp; Foundation</div>
          <div>
            <div className="font-display font-semibold text-lg text-[#0E0E0E]">
              B.Sc. in Computer Science &amp; Engineering
            </div>
            <div className="text-xs text-[#6B6B6B] mt-1">
              Bangladesh University · Core Algorithms, Security &amp; Software Engineering
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-[18px] bg-[#EAE2FF] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <p className="font-display font-medium text-xl sm:text-2xl text-[#0E0E0E] leading-snug">
            &ldquo;Quality isn&apos;t an afterthought before deploy —{' '}
            <span className="bg-[#3D298A] text-white px-2 py-0.5 rounded-md">
              it&apos;s engineered into every commit
            </span>{' '}
            with deterministic automation and offensive security.&rdquo;
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-white p-3.5">
              <div className="text-[11px] text-[#6B6B6B]">Production Leakage</div>
              <div className="font-display font-semibold text-2xl text-[#2D1E6B] mt-0.5">
                <RollingNumber value="−20%" />
              </div>
              <div className="text-[11px] text-[#6B6B6B]">8-engineer QA team OKRs</div>
            </div>
            <div className="rounded-xl bg-white p-3.5">
              <div className="text-[11px] text-[#6B6B6B]">Automated Coverage</div>
              <div className="font-display font-semibold text-2xl text-[#2D1E6B] mt-0.5">
                <RollingNumber value="85%" />
              </div>
              <div className="text-[11px] text-[#6B6B6B]">up from 60% at DEVxHUB</div>
            </div>
            <div className="rounded-xl bg-white p-3.5">
              <div className="text-[11px] text-[#6B6B6B]">Prompt Injection Defense</div>
              <div className="font-display font-semibold text-2xl text-[#2D1E6B] mt-0.5">
                <RollingNumber value="98.5%" />
              </div>
              <div className="text-[11px] text-[#6B6B6B]">caught across LLM evals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
