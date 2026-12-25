import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Crown, CheckCircle2 } from 'lucide-react';
import { FOUNDED_VENTURES } from '../data/portfolioData';
import { NICO_SPRING } from './NicoMotion';

const VENTURE_URLS: Record<string, string> = {
  koyjabo: 'https://koyjabo.com',
  sqatesting: 'https://sqatesting.com',
};

const VENTURE_BG: Record<string, string> = {
  koyjabo: '#FFE36E',
  sqatesting: '#CDBBFF',
};

export const FoundedSection: React.FC = () => {
  return (
    <section id="founded" className="nico-section cv-auto px-5 sm:px-8 md:px-10 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-start gap-2">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[64px] leading-[0.95] text-[#0E0E0E]">
            Founded &amp; Owned
          </h2>
          <span className="font-mono text-xs sm:text-sm font-medium text-[#6B6B6B] mt-1">
            02
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-xs sm:text-right">
          Independent products built, owned, and scaled from Dhaka, Bangladesh.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {FOUNDED_VENTURES.map((venture, idx) => {
          const url = VENTURE_URLS[venture.id] || 'https://fagun.sqatesting.com';
          const bg = VENTURE_BG[venture.id] || '#F3F3F3';

          return (
            <motion.div
              key={venture.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ ...NICO_SPRING, delay: idx * 0.08 }}
              className="rounded-[22px] p-6 sm:p-8 flex flex-col justify-between"
              style={{ backgroundColor: bg }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E0E0E] text-white text-xs font-semibold">
                    <Crown className="w-3.5 h-3.5 text-[#FFE36E]" />
                    <span>{venture.role}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white text-[#0E0E0E] text-xs font-mono font-medium">
                    {venture.period}
                  </span>
                </div>

                <div className="flex items-center gap-3.5 mb-4">
                  {venture.logoUrl && (
                    <img
                      src={venture.logoUrl}
                      alt={venture.company}
                      className="w-12 h-12 rounded-2xl object-contain bg-white p-1.5 shrink-0 shadow-sm"
                    />
                  )}
                  <div>
                    <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#0E0E0E] leading-tight">
                      {venture.company}
                    </h3>
                    <div className="text-xs text-[#0E0E0E]/75 font-medium mt-0.5">
                      {venture.location}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5 my-5">
                  {venture.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0E0E0E]/90 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0E0E0E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10">
                <div className="flex flex-wrap gap-1.5">
                  {venture.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full bg-white text-[11px] font-medium text-[#0E0E0E]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E0E0E] text-white hover:bg-white hover:text-[#0E0E0E] text-xs font-semibold transition-colors"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
