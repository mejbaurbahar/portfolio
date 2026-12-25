import React from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { PageId } from './Navbar';

interface FooterProps {
  onOpenResume: () => void;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume, onNavigate }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="nico-frame overflow-hidden">
      {/* Top 4-Card Row */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3.5">
        {/* Yellow Resume / CV Card */}
        <div className="md:col-span-5 rounded-[18px] bg-[#FFE36E] p-5 sm:p-6 flex flex-col justify-between min-h-[210px]">
          <div className="text-xs font-medium text-[#0E0E0E]/75 mb-2">
            📄 Verified Resume
          </div>
          <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#0E0E0E] leading-tight mb-4">
            Senior SDET &amp; AppSec CV.
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E0E0E] text-white text-xs font-semibold hover:bg-[#2A2A2A] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View interactive CV</span>
            </button>
            <a
              href="/MEJBAUR_BAHAR_Resume_SDET.pdf"
              download="MEJBAUR_BAHAR_Resume_SDET.pdf"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white text-[#0E0E0E] text-xs font-semibold hover:bg-[#F3F3F3] transition-colors"
            >
              <span>Download PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Pages Card */}
        <div className="md:col-span-2 rounded-[18px] bg-[#F3F3F3] p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-[#6B6B6B] mb-4">Pages</div>
          <ul className="space-y-2 text-sm font-medium text-[#0E0E0E]">
            <li>
              <button onClick={() => go('home')} className="hover:underline cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => go('work')} className="hover:underline cursor-pointer">
                Work <sup className="text-[10px] text-[#6B6B6B]">{PROJECTS.length}</sup>
              </button>
            </li>
            <li>
              <button onClick={() => go('studio')} className="hover:underline cursor-pointer">
                Studio
              </button>
            </li>
            <li>
              <button onClick={() => go('news')} className="hover:underline cursor-pointer">
                News <sup className="text-[10px] text-[#6B6B6B]">05</sup>
              </button>
            </li>
          </ul>
        </div>

        {/* Follow Card */}
        <div className="md:col-span-2 rounded-[18px] bg-[#F3F3F3] p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-[#6B6B6B] mb-4">Follow</div>
          <ul className="space-y-2 text-sm font-medium text-[#0E0E0E]">
            <li>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                GitHub <ArrowUpRight className="w-3 h-3 text-[#6B6B6B]" />
              </a>
            </li>
            <li>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                LinkedIn <ArrowUpRight className="w-3 h-3 text-[#6B6B6B]" />
              </a>
            </li>
            <li>
              <a
                href="https://sqatesting.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                SQATesting <ArrowUpRight className="w-3 h-3 text-[#6B6B6B]" />
              </a>
            </li>
            <li>
              <a
                href="https://koyjabo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Koy Jabo <ArrowUpRight className="w-3 h-3 text-[#6B6B6B]" />
              </a>
            </li>
          </ul>
        </div>

        {/* Location & Contact Card */}
        <div className="md:col-span-3 rounded-[18px] bg-[#F3F3F3] p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-[#6B6B6B] mb-4">📍 Base</div>
          <div className="space-y-1.5 text-sm text-[#0E0E0E]">
            <div className="font-medium">{PERSONAL_INFO.location}</div>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="block text-xs text-[#6B6B6B] hover:text-[#0E0E0E]">
              {PERSONAL_INFO.email}
            </a>
            <div className="text-xs text-[#6B6B6B]">{PERSONAL_INFO.phone}</div>
          </div>
        </div>
      </div>

      {/* Bottom Mega Lavender Brand Band */}
      <div className="bg-[#CDBBFF] px-5 sm:px-8 md:px-10 pt-8 pb-6 flex flex-col justify-between">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div className="font-display font-extrabold text-[18vw] sm:text-[14vw] lg:text-[150px] leading-[0.82] tracking-[-0.05em] text-[#31217A] select-none">
            fagun<sup className="text-[0.26em] font-semibold text-[#31217A]/60 ml-1">TM</sup>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-xs font-medium text-[#0E0E0E]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              Available for Senior SDET
            </span>
            <p className="text-xs sm:text-sm text-[#31217A] max-w-xs lg:text-right font-medium">
              Senior SDET, Test Automation Architect &amp; Certified Ethical Hacker.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#31217A]/15 text-xs text-[#31217A]/80 font-medium">
          <span>© 2026 Mejbaur Bahar Fagun</span>
          <div className="flex items-center gap-4">
            <a href="/llms.txt" className="hover:underline">
              llms.txt
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:underline cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
