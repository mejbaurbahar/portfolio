import React from 'react';
import { X, Download, Mail, Phone, MapPin, Globe, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[22px] bg-white text-[#0E0E0E] shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-6 py-4 bg-white/95 backdrop-blur-md border-b border-black/10">
          <span className="px-3 py-1 rounded-full bg-[#FFE36E] text-xs font-semibold text-[#0E0E0E]">
            Curriculum Vitae · Senior SDET
          </span>
          <div className="flex items-center gap-2">
            <a
              href="/MEJBAUR_BAHAR_Resume_SDET.pdf"
              download="MEJBAUR_BAHAR_Resume_SDET.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E0E0E] text-white text-xs font-semibold hover:bg-[#2A2A2A] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              aria-label="Close resume"
              className="w-9 h-9 rounded-full bg-[#F3F3F3] hover:bg-[#0E0E0E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/10">
            <div>
              <h2 className="font-display font-bold text-3xl text-[#0E0E0E]">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-sm font-medium text-[#4B32C3] mt-1">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <div className="space-y-1 text-xs text-[#555555]">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#333333] leading-relaxed">{PERSONAL_INFO.bio}</p>

          {/* Experience */}
          <div>
            <h3 className="font-display font-semibold text-lg text-[#0E0E0E] mb-3">
              Work Experience
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="rounded-2xl bg-[#F3F3F3] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className="font-display font-semibold text-sm sm:text-base text-[#0E0E0E]">
                      {exp.role} — {exp.company}
                    </div>
                    <span className="text-xs font-mono text-[#6B6B6B]">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#444444] mt-2">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-display font-semibold text-lg text-[#0E0E0E] mb-3">
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((c) => (
                <div key={c.id} className="rounded-2xl bg-[#EAE2FF] p-4">
                  <div className="font-display font-semibold text-sm text-[#0E0E0E]">
                    {c.name}
                  </div>
                  <div className="text-xs text-[#2D1E6B] mt-0.5">
                    {c.issuer} · {c.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-black/10 text-xs font-medium">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F3F3] hover:bg-[#E5E5E5]"
            >
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F3F3] hover:bg-[#E5E5E5]"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a
              href="https://sqatesting.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F3F3] hover:bg-[#E5E5E5]"
            >
              <Globe className="w-3.5 h-3.5" /> SQATesting.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
