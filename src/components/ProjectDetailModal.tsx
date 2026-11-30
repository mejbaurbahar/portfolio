import React from 'react';
import { X, Github, ExternalLink, CheckCircle2, Layers, Cpu, Code2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[22px] bg-white text-[#0E0E0E] shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-md border-b border-black/10">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#CDBBFF] text-[#0E0E0E] text-xs font-semibold">
              {project.categoryLabel}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#F3F3F3] hover:bg-[#0E0E0E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display font-semibold text-2xl sm:text-4xl text-[#0E0E0E] leading-tight mb-3">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B4B4B] leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Metrics Row */}
          {project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`rounded-2xl p-4 ${
                    idx === 0
                      ? 'bg-[#FFE36E]'
                      : idx === 1
                      ? 'bg-[#B9DCFF]'
                      : 'bg-[#FFB3D1]'
                  }`}
                >
                  <div className="text-[11px] font-medium text-[#0E0E0E]/70 mb-1">
                    {m.label}
                  </div>
                  <div className="font-display font-semibold text-lg text-[#0E0E0E]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Architecture & Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F3F3F3] p-5">
              <div className="flex items-center gap-2 font-display font-semibold text-base text-[#0E0E0E] mb-3">
                <Layers className="w-4 h-4" />
                <span>Architecture</span>
              </div>
              <ul className="space-y-2">
                {project.architectureDetails.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#0E0E0E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F3F3F3] p-5">
              <div className="flex items-center gap-2 font-display font-semibold text-base text-[#0E0E0E] mb-3">
                <Cpu className="w-4 h-4" />
                <span>Key Capabilities</span>
              </div>
              <ul className="space-y-2">
                {project.features.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#0E0E0E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Code Snippet */}
          {project.codeSnippet && (
            <div className="rounded-2xl bg-[#0E0E0E] text-white p-5 overflow-hidden">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-white/70">
                  <Code2 className="w-4 h-4 text-[#FFE36E]" />
                  <span>{project.codeSnippet.filename}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-mono text-[#CDBBFF]">
                  {project.codeSnippet.language}
                </span>
              </div>
              <pre className="text-xs font-mono text-white/90 overflow-x-auto leading-relaxed">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Tags & Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-black/10">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#F3F3F3] text-xs font-medium text-[#0E0E0E]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3F3F3] hover:bg-[#E5E5E5] text-xs font-semibold text-[#0E0E0E] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E0E0E] hover:bg-[#2A2A2A] text-xs font-semibold text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Link</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
