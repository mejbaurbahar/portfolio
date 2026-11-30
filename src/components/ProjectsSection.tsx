import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Sparkles, ShieldAlert, Zap, Layers, Wrench } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { NICO_SPRING, RollButton } from './NicoMotion';

const CATEGORIES = [
  { id: 'all', label: 'All work', count: PROJECTS.length },
  { id: 'automation', label: 'Automation' },
  { id: 'security', label: 'AppSec' },
  { id: 'ai-qa', label: 'AI / LLM QA' },
  { id: 'performance', label: 'Performance' },
  { id: 'tools', label: 'Tools' },
];

const COLOR_DOT: Record<Project['colorScheme'], string> = {
  cyan: '#B9DCFF',
  purple: '#CDBBFF',
  emerald: '#FFE36E',
  amber: '#FFE36E',
  rose: '#FFB3D1',
};

interface ProjectsSectionProps {
  fullPage?: boolean;
  onViewAll?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  fullPage = false,
  onViewAll,
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAllGrid, setShowAllGrid] = useState<boolean>(fullPage);

  const fagunMcp = PROJECTS.find((p) => p.id === 'fagun-mcp') || PROJECTS[0];
  const koyJabo = PROJECTS.find((p) => p.id === 'koyjabo-platform') || PROJECTS[1];
  const bugMatrix = PROJECTS.find((p) => p.id === 'bug-matrix-extension') || PROJECTS[4];

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className={`nico-section px-5 sm:px-8 md:px-10 ${
        fullPage ? 'pt-20 pb-14 min-h-[85vh]' : 'py-6 sm:py-10'
      }`}
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-start gap-2">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[64px] leading-[0.95] text-[#0E0E0E]">
            {fullPage ? 'All work' : 'Selected work'}
          </h2>
          <span className="font-mono text-xs sm:text-sm font-medium text-[#6B6B6B] mt-1">
            {PROJECTS.length}
          </span>
        </div>

        <RollButton
          variant="dark"
          onClick={() => {
            if (!fullPage && onViewAll) {
              onViewAll();
            } else {
              setShowAllGrid(!showAllGrid);
            }
          }}
          className="self-start sm:self-auto px-4 py-2 text-xs sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            <span>{fullPage ? (showAllGrid ? 'Featured bento' : 'All projects') : `All work (${PROJECTS.length})`}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </RollButton>
      </div>

      {/* Featured 3-Card Asymmetric Bento */}
      <AnimatePresence mode="wait">
        {!showAllGrid && (
          <motion.div
            key="bento"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={NICO_SPRING}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4"
          >
            {/* Left Large Featured Card — Fagun MCP */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={NICO_SPRING}
              onClick={() => setSelectedProject(fagunMcp)}
              className="lg:col-span-7 relative rounded-[18px] overflow-hidden bg-[#121216] min-h-[380px] sm:min-h-[520px] lg:min-h-[600px] group cursor-pointer flex flex-col justify-between p-5 sm:p-7"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(205,187,255,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(255,227,110,0.16),transparent_50%)]" />
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#CDBBFF] text-[#0E0E0E] text-xs font-semibold">
                  {fagunMcp.categoryLabel} · 2026
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-mono">
                  Open Source MCP
                </span>
              </div>

              <div className="relative z-10 my-auto py-6">
                <div className="rounded-2xl bg-[#1A1A20]/90 border border-white/10 p-4 sm:p-6 shadow-2xl backdrop-blur-sm group-hover:border-[#CDBBFF]/40 transition-all duration-300 group-hover:scale-[1.015]">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFB3D1]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFE36E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B9DCFF]" />
                    <span className="ml-2 text-xs font-mono text-white/50">
                      mcp-server/src/index.ts
                    </span>
                  </div>
                  <p className="font-display text-xl sm:text-2xl md:text-3xl font-medium text-white leading-snug mb-3">
                    {fagunMcp.shortDescription}
                  </p>
                  <pre className="text-[11px] sm:text-xs font-mono text-[#CDBBFF] overflow-x-auto leading-relaxed">
                    {`server.setRequestHandler(CallToolRequestSchema, async (req) => {\n  const audit = await runComprehensiveAudit(page);\n  return { evidence: "100% reproducible", bugs: audit.findings };\n});`}
                  </pre>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0E0E0E] text-xs sm:text-sm font-medium shadow-md group-hover:bg-[#FFE36E] group-hover:-translate-y-0.5 transition-all duration-300">
                  <strong className="font-semibold">Fagun MCP</strong>
                  <span className="text-[#6B6B6B]">Autonomous QA</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>

                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#0E0E0E] text-xs font-medium shadow-md">
                  <span>⚡</span>
                  <span>100% Evidence-Backed</span>
                </span>
              </div>
            </motion.div>

            {/* Right Stacked 2 Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Top-Right Card — Koy Jabo */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={NICO_SPRING}
                onClick={() => setSelectedProject(koyJabo)}
                className="relative rounded-[18px] overflow-hidden bg-[#EAF4EC] min-h-[260px] sm:min-h-[290px] group cursor-pointer flex flex-col justify-between p-4 sm:p-5"
              >
                <img
                  src="Assets/project/koyjabo.png"
                  alt={koyJabo.title}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#B9DCFF] text-[#0E0E0E] text-xs font-semibold">
                    Smart Mobility · 2025
                  </span>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0E0E0E] text-xs sm:text-sm font-medium shadow-md group-hover:bg-[#FFE36E] group-hover:-translate-y-0.5 transition-all duration-300">
                    <strong className="font-semibold">Koy Jabo</strong>
                    <span className="text-[#6B6B6B]">64 Districts</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0E0E0E] text-xs font-medium shadow-md">
                    <span>🚌</span>
                    <span>170M+ Citizens</span>
                  </span>
                </div>
              </motion.div>

              {/* Bottom-Right Card — Bug Matrix */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={NICO_SPRING}
                onClick={() => setSelectedProject(bugMatrix)}
                className="relative rounded-[18px] overflow-hidden bg-[#F5F2EB] min-h-[260px] sm:min-h-[290px] group cursor-pointer flex flex-col justify-between p-4 sm:p-5"
              >
                <img
                  src="Assets/project/bugs_matrix.png"
                  alt={bugMatrix.title}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FFE36E] text-[#0E0E0E] text-xs font-semibold">
                    Chrome Web Store, 2025
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-medium backdrop-blur-sm">
                    5,000+ QA Users
                  </span>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0E0E0E] text-xs sm:text-sm font-medium shadow-md group-hover:bg-[#FFE36E] group-hover:-translate-y-0.5 transition-all duration-300">
                    <strong className="font-semibold">Bug Matrix</strong>
                    <span className="text-[#6B6B6B]">SQA Hub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0E0E0E] text-xs font-medium shadow-md">
                    <span>⭐</span>
                    <span>4.9 / 5.0 Rating</span>
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filterable Full Project Grid */}
      <div className={showAllGrid ? 'mt-2' : 'mt-6 pt-6 border-t border-black/10'}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    if (!showAllGrid && cat.id !== 'all') setShowAllGrid(true);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#0E0E0E] text-white scale-[1.03]'
                      : 'bg-[#F3F3F3] text-[#0E0E0E] hover:bg-[#E5E5E5]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#6B6B6B]">
            Click any project to inspect architecture &amp; code
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {(showAllGrid ? filteredProjects : filteredProjects.slice(3, 9)).map((project, idx) => (
            <motion.button
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -3, backgroundColor: '#EAEAEA' }}
              transition={{ ...NICO_SPRING, delay: idx * 0.04 }}
              onClick={() => setSelectedProject(project)}
              className="group text-left rounded-[16px] bg-[#F3F3F3] p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#0E0E0E]"
                    style={{ backgroundColor: COLOR_DOT[project.colorScheme] }}
                  >
                    {project.category === 'security' && <ShieldAlert className="w-3 h-3" />}
                    {project.category === 'performance' && <Zap className="w-3 h-3" />}
                    {project.category === 'ai-qa' && <Sparkles className="w-3 h-3" />}
                    {project.category === 'automation' && <Layers className="w-3 h-3" />}
                    {project.category === 'tools' && <Wrench className="w-3 h-3" />}
                    {project.categoryLabel}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#0E0E0E] group-hover:bg-[#0E0E0E] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg text-[#0E0E0E] leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed line-clamp-2">
                  {project.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-black/5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-medium text-[#0E0E0E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
