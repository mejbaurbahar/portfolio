import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { NICO_SPRING } from './NicoMotion';

interface StartProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StartProjectModal: React.FC<StartProjectModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Senior SDET / QA Lead');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${scope}] Inquiry from ${name || 'Portfolio'}`);
    const body = encodeURIComponent(`From: ${name} (${email})\nScope: ${scope}\n\n${notes}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-6 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 48, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 32, opacity: 0, scale: 0.97 }}
            transition={NICO_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[24px] bg-white text-[#0E0E0E] p-6 sm:p-8 shadow-2xl border border-black/10"
          >
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF7EE] text-[#166534] text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-nico-dot" />
                <span>Available for Senior SDET &amp; AppSec</span>
              </div>

              <button
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-[#F3F3F3] hover:bg-[#0E0E0E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <img
                src="Assets/Icons/profile-hero.png"
                alt="Mejbaur Bahar Fagun"
                className="w-12 h-12 rounded-2xl bg-[#FFE36E] object-cover object-top"
              />
              <div>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#0E0E0E]">
                  Start a conversation
                </h2>
                <p className="text-xs sm:text-sm text-[#6B6B6B]">
                  New role, Playwright framework, or AppSec audit — I reply within 24 hours.
                </p>
              </div>
            </div>

            {/* Scope Pills */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {['Senior SDET / QA Lead', 'Playwright Automation', 'OWASP AppSec Audit', 'AI / LLM QA'].map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      scope === item
                        ? 'bg-[#0E0E0E] text-white'
                        : 'bg-[#F3F3F3] text-[#0E0E0E] hover:bg-[#EAEAEA]'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#F3F3F3] text-sm text-[#0E0E0E] placeholder:text-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#0E0E0E]"
                />
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#F3F3F3] text-sm text-[#0E0E0E] placeholder:text-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#0E0E0E]"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Tell me about your engineering team, stack, or QA goals..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F3F3F3] text-sm text-[#0E0E0E] placeholder:text-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#0E0E0E]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F3F3F3] hover:bg-[#EAEAEA] text-xs font-medium text-[#0E0E0E] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied email!' : PERSONAL_INFO.email}</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E0E0E] text-white hover:bg-[#2A2A2A] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitted ? 'Opening mail...' : 'Send brief'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
