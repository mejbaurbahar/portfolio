import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SQATESTING_PLATFORM } from '../data/portfolioData';

const FEATURED_ARTICLES = [
  {
    ...SQATESTING_PLATFORM.topArticles[0],
    chipBg: '#CDBBFF',
    dateLabel: 'May 2026',
    dayNum: '18K',
    image: 'Assets/project/koyjabo.png',
    gradient: 'from-[#1F1638] via-[#2D1E6B] to-[#0E0E0E]',
  },
  {
    ...SQATESTING_PLATFORM.topArticles[1],
    chipBg: '#B9DCFF',
    dateLabel: 'Apr 2026',
    dayNum: '14K',
    image: 'Assets/project/xss_recon.png',
    gradient: 'from-[#10263B] via-[#1B3A5C] to-[#0E0E0E]',
  },
  {
    ...SQATESTING_PLATFORM.topArticles[2],
    chipBg: '#FFE36E',
    dateLabel: 'Mar 2026',
    dayNum: '22K',
    image: 'Assets/project/bugs_matrix.png',
    gradient: 'from-[#2A2208] via-[#3D310D] to-[#0E0E0E]',
  },
];

interface SqaPlatformSectionProps {
  fullPage?: boolean;
  onViewAll?: () => void;
}

export const SqaPlatformSection: React.FC<SqaPlatformSectionProps> = ({
  fullPage = false,
  onViewAll,
}) => {
  const articlesToShow = fullPage
    ? SQATESTING_PLATFORM.topArticles.map((a, i) => ({
        ...a,
        chipBg: ['#CDBBFF', '#B9DCFF', '#FFE36E', '#FFB3D1', '#CDBBFF'][i % 5],
        dateLabel: ['May 2026', 'Apr 2026', 'Mar 2026', 'Feb 2026', 'Jan 2026'][i % 5],
        dayNum: ['18K', '14K', '22K', '11K', '31K'][i % 5],
        gradient: [
          'from-[#1F1638] via-[#2D1E6B] to-[#0E0E0E]',
          'from-[#10263B] via-[#1B3A5C] to-[#0E0E0E]',
          'from-[#2A2208] via-[#3D310D] to-[#0E0E0E]',
          'from-[#3B1024] via-[#5C1B38] to-[#0E0E0E]',
          'from-[#122620] via-[#1B3B31] to-[#0E0E0E]',
        ][i % 5],
      }))
    : FEATURED_ARTICLES;

  return (
    <section
      id="community"
      className={`nico-section px-5 sm:px-8 md:px-10 ${
        fullPage ? 'pt-20 pb-14 min-h-[85vh]' : 'py-10 sm:py-14'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-start gap-2">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[64px] leading-[0.95] text-[#0E0E0E]">
            SQATesting
          </h2>
          <span className="font-mono text-xs sm:text-sm font-medium text-[#6B6B6B] mt-1">
            05
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs sm:text-sm text-[#6B6B6B]">
            {SQATESTING_PLATFORM.monthlyReaders} monthly QA readers · {SQATESTING_PLATFORM.countriesReached} countries
          </span>
          {!fullPage && onViewAll ? (
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3F3F3] hover:bg-[#0E0E0E] hover:text-white text-xs font-medium text-[#0E0E0E] transition-colors cursor-pointer"
            >
              <span>All articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <a
              href="https://sqatesting.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3F3F3] hover:bg-[#0E0E0E] hover:text-white text-xs font-medium text-[#0E0E0E] transition-colors"
            >
              <span>Visit SQATesting.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {articlesToShow.map((article) => (
          <a
            key={article.title}
            href="https://sqatesting.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative rounded-[20px] overflow-hidden min-h-[360px] sm:min-h-[420px] p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br ${article.gradient}`}
          >
            {/* Top Pills */}
            <div className="relative z-10 flex items-start justify-between gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold text-[#0E0E0E]"
                style={{ backgroundColor: article.chipBg }}
              >
                {article.category}
              </span>

              <div
                className="px-2.5 py-1.5 rounded-xl text-center text-[#0E0E0E] leading-tight"
                style={{ backgroundColor: article.chipBg }}
              >
                <div className="text-[10px] font-medium opacity-75">{article.dateLabel}</div>
                <div className="font-display font-bold text-sm">{article.dayNum}</div>
              </div>
            </div>

            {/* Bottom Highlighted Title Chips */}
            <div className="relative z-10 mt-auto pt-16 space-y-2">
              <div
                className="inline-block rounded-xl px-3 py-2 text-[#0E0E0E] font-display font-semibold text-lg sm:text-xl leading-snug group-hover:translate-x-0.5 transition-transform"
                style={{ backgroundColor: article.chipBg }}
              >
                {article.title}
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-[#0E0E0E]"
                  style={{ backgroundColor: article.chipBg }}
                >
                  <span>SQATesting.com</span>
                  <span className="opacity-70">{article.reads}</span>
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
