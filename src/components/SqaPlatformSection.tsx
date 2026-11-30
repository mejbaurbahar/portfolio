import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SQATESTING_PLATFORM } from '../data/portfolioData';

const CHIP_COLORS = ['#CDBBFF', '#B9DCFF', '#FFE36E', '#FFB3D1', '#CDBBFF'];

interface SqaPlatformSectionProps {
  fullPage?: boolean;
  onViewAll?: () => void;
}

export const SqaPlatformSection: React.FC<SqaPlatformSectionProps> = ({
  fullPage = false,
  onViewAll,
}) => {
  const articlesToShow = fullPage
    ? SQATESTING_PLATFORM.topArticles
    : SQATESTING_PLATFORM.topArticles.slice(0, 3);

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
            0{SQATESTING_PLATFORM.topArticles.length}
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
              href="https://www.sqatesting.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3F3F3] hover:bg-[#0E0E0E] hover:text-white text-xs font-medium text-[#0E0E0E] transition-colors"
            >
              <span>Visit sqatesting.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Editorial Cards with Real sqatesting.com Blog Posts & Featured Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {articlesToShow.map((article, idx) => {
          const chipBg = CHIP_COLORS[idx % CHIP_COLORS.length];
          return (
            <a
              key={article.title}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-[20px] overflow-hidden min-h-[360px] sm:min-h-[420px] p-4 sm:p-5 flex flex-col justify-between bg-[#0E0E0E]"
            >
              {/* Real Blog Featured Image */}
              {article.image && (
                <img
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" />

              {/* Top Pills */}
              <div className="relative z-10 flex items-start justify-between gap-2">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold text-[#0E0E0E]"
                  style={{ backgroundColor: chipBg }}
                >
                  {article.category}
                </span>

                <div
                  className="px-2.5 py-1.5 rounded-xl text-center text-[#0E0E0E] leading-tight shadow-sm"
                  style={{ backgroundColor: chipBg }}
                >
                  <div className="text-[10px] font-medium opacity-75">{article.dateLabel}</div>
                  <div className="font-display font-bold text-sm">{article.dayNum}</div>
                </div>
              </div>

              {/* Bottom Highlighted Title Chips */}
              <div className="relative z-10 mt-auto pt-16 space-y-2">
                <div
                  className="inline-block rounded-xl px-3 py-2 text-[#0E0E0E] font-display font-semibold text-base sm:text-lg leading-snug group-hover:translate-x-0.5 transition-transform shadow-md"
                  style={{ backgroundColor: chipBg }}
                >
                  {article.title}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-[#0E0E0E] shadow-sm"
                    style={{ backgroundColor: chipBg }}
                  >
                    <span>sqatesting.com</span>
                    <span className="opacity-70">{article.reads}</span>
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
