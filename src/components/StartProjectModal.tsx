import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactLinks } from './ContactLinks';
import { PageId } from './Navbar';
import { NICO_SPRING } from './NicoMotion';

interface StartProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (page: PageId) => void;
  activePage?: PageId;
  onDraft?: (name: string | null) => void;
}

const NEED_OPTIONS = [
  { label: 'Test Automation', icon: '⚡' },
  { label: 'AppSec Audit', icon: '🛡️' },
  { label: 'AI / LLM QA', icon: '✨' },
  { label: 'k6 Performance', icon: '🚀' },
  { label: 'Senior SDET Role', icon: '💼' },
  { label: 'Not sure yet', icon: '🤔' },
];

const BUDGET_OPTIONS = ['Full-Time', 'Under $5k', '$5–15k', '$15k+'];
const WHEN_OPTIONS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr'];

type FocusField = 'name' | 'email' | 'company' | 'needs' | 'budget' | 'when' | 'message';

export const StartProjectModal: React.FC<StartProjectModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  activePage,
  onDraft,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [needs, setNeeds] = useState('Not sure yet');
  const [budget, setBudget] = useState('');
  const [when, setWhen] = useState('');
  const [message, setMessage] = useState('');
  const [focused, setFocused] = useState<FocusField>('name');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sent, setSent] = useState(false);

  // Closing with unsent input shows a "Draft saved" note in the header.
  const submitted = useRef(false);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      submitted.current = false;
      onDraft?.(null);
    } else if (wasOpen.current) {
      wasOpen.current = false;
      if (!submitted.current && (name || email || message)) onDraft?.(name.trim().split(/\s+/)[0]);
    }
  }, [isOpen]);

  // Grow out of the header notch: start at its size, spring to the full sheet.
  const { from, to } = useMemo(
    () => ({
      from: document.querySelector<HTMLElement>('nav[aria-label="Main"]')?.offsetWidth ?? 300,
      to: Math.min(1180, document.documentElement.clientWidth - 48),
    }),
    [isOpen]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const completion = useMemo(() => {
    let score = 0;
    if (name.trim()) score += 0.25;
    if (email.trim()) score += 0.25;
    if (needs && needs !== 'Not sure yet') score += 0.15;
    if (budget) score += 0.1;
    if (when) score += 0.1;
    if (message.trim()) score += 0.15;
    return Math.min(1, score);
  }, [name, email, needs, budget, when, message]);

  const isReady = Boolean(name.trim() && email.trim() && message.trim());

  const ctaLabel = useMemo(() => {
    if (sent) return 'Opening your mail app...';
    if (!name.trim()) return 'Add your name';
    if (!email.trim()) return 'Add your email';
    if (!message.trim()) return 'Write a short message';
    return 'Send brief';
  }, [name, email, message, sent]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleNav = (page: PageId) => {
    onClose();
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReady) return;
    const subject = encodeURIComponent(`[${needs}] Inquiry from ${name} (${company || 'Direct'})`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nNeeds: ${needs}\nBudget/Type: ${budget || 'N/A'}\nTimeline: ${when || 'Flexible'}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    submitted.current = true;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.22 } }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[8px] bg-[#0E0E0E]/[0.28] overflow-y-auto pb-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Start a project"
            initial={{ width: from }}
            animate={{ width: to }}
            exit={{ width: from, transition: { type: 'spring', stiffness: 320, damping: 33 } }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="nico-notch relative shrink-0"
          >
          <motion.div
            initial={{ height: 50 }}
            animate={{ height: 'auto' }}
            exit={{ height: 50, transition: { type: 'spring', stiffness: 380, damping: 36 } }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="w-full bg-[#0E0E0E] rounded-b-[20px] overflow-hidden shadow-[0_30px_90px_rgba(14,14,14,0.3)]"
          >
            {/* Top Black Header Bar matching nicotm.framer.website */}
            <div className="text-white px-3 h-[50px] flex items-center justify-between gap-4 overflow-hidden">
              <div className="flex items-center gap-2">
                <img
                  src="Assets/Icons/profile-hero.png"
                  alt="Mejbaur Bahar Fagun"
                  className="w-7 h-7 rounded-full object-cover bg-[#FFE36E]"
                />
                <span className="font-display font-bold text-sm sm:text-[15px] tracking-tight">
                  fagun<sup className="text-[9px] font-medium text-white/60 ml-0.5">™</sup>
                </span>
              </div>

              <div className="hidden md:flex items-center gap-1 text-xs font-medium text-white/75">
                {(['home', 'work', 'studio', 'news'] as PageId[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleNav(p)}
                    className={`capitalize px-3.5 py-2 rounded-full hover:text-white transition-colors cursor-pointer ${p === activePage ? 'bg-white/10 text-white' : ''}`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-full bg-white text-[#0E0E0E] hover:bg-[#FFE36E] text-xs font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Split 2-Column Body */}
            <div
              style={{ width: to }}
              className="relative left-1/2 -translate-x-1/2 grid grid-cols-1 lg:grid-cols-12 gap-[5px] p-[5px]"
            >
              {/* Left Column: Lavender Live Brief Preview Card */}
              <div className="lg:col-span-5 rounded-[14px] bg-[#CDBBFF] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
                {/* Subtle Watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display font-extrabold text-[130px] leading-none text-[#31217A]/[0.1] absolute -bottom-5 left-2 tracking-[-0.05em]"
                >
                  fagun
                </div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0E0E0E] text-xs font-medium mb-5 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-nico-dot" />
                    <span>Available for Senior SDET</span>
                  </div>

                  {/* Live Brief Card */}
                  <div className="rounded-2xl bg-white p-4 shadow-lg border border-black/5">
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="Assets/Icons/profile-hero.png"
                          alt="Fagun"
                          className="w-8 h-8 rounded-full object-cover bg-[#FFE36E]"
                        />
                        <div className="leading-tight">
                          <div className="font-display font-bold text-xs text-[#0E0E0E]">
                            fagun™
                          </div>
                          <div className="text-[11px] text-[#6B6B6B]">New inquiry brief</div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F3F3F3] text-[11px] font-medium text-[#0E0E0E]">
                        <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 -rotate-90">
                          <circle
                            cx="10"
                            cy="10"
                            r="7"
                            fill="none"
                            stroke="#D4D4D4"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="10"
                            cy="10"
                            r="7"
                            fill="none"
                            stroke={isReady ? '#22C55E' : '#7C65FF'}
                            strokeWidth="2.5"
                            strokeDasharray={44}
                            strokeDashoffset={44 * (1 - completion)}
                            className="transition-all duration-300"
                          />
                        </svg>
                        <span>{isReady ? 'Ready' : 'Draft'}</span>
                      </div>
                    </div>

                    {/* Live Mirrored Rows */}
                    <div className="space-y-1 text-xs">
                      {[
                        { key: 'name' as FocusField, label: 'From', val: name, placeholder: 'Your name' },
                        { key: 'email' as FocusField, label: 'Email', val: email, placeholder: 'you@company.com' },
                        { key: 'company' as FocusField, label: 'Org', val: company, placeholder: 'Company or team' },
                        { key: 'needs' as FocusField, label: 'Needs', val: needs, placeholder: 'Not sure yet' },
                        { key: 'budget' as FocusField, label: 'Scope', val: budget, placeholder: 'Pick a range' },
                        { key: 'when' as FocusField, label: 'Start', val: when, placeholder: 'Pick a month' },
                      ].map((row) => {
                        const isActive = focused === row.key;
                        return (
                          <div
                            key={row.key}
                            className={`flex items-center gap-3 px-2.5 py-1.5 rounded-lg transition-colors ${
                              isActive ? 'bg-[#F1ECFF]' : ''
                            }`}
                          >
                            <span className="w-12 text-[#6B6B6B] shrink-0">{row.label}</span>
                            {row.val ? (
                              <span className="font-medium text-[#0E0E0E] truncate">{row.val}</span>
                            ) : (
                              <span className="inline-block h-2.5 w-28 rounded-full bg-[#F3F3F3]" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Message Preview */}
                    <div
                      className={`mt-3 rounded-xl p-3 text-xs min-h-[64px] transition-colors ${
                        focused === 'message' ? 'bg-[#F1ECFF]' : 'bg-[#F3F3F3]'
                      }`}
                    >
                      <span className={message ? 'text-[#0E0E0E]' : 'text-[#888888]'}>
                        {message || 'Tell me about your product, stack, or role...'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Contact Pills */}
                <div className="relative z-10 flex flex-wrap items-center gap-2 mt-5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0E0E0E] text-xs font-medium shadow-sm hover:bg-[#FFE36E] transition-colors cursor-pointer"
                  >
                    {copiedEmail && <Check className="w-3 h-3 text-emerald-600" />}
                    <span>{copiedEmail ? 'Copied!' : PERSONAL_INFO.email}</span>
                  </button>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="px-3.5 py-1.5 rounded-full bg-white text-[#0E0E0E] text-xs font-medium shadow-sm hover:bg-[#FFE36E] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <form
                onSubmit={handleSubmit}
                className="rounded-[14px] bg-white lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4"
              >
                <div>
                  <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#0E0E0E] leading-none mb-1.5">
                    Start a project
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B6B6B] mb-5">
                    I reply within 24 hours · Based in Dhaka, BD (Remote Worldwide).
                  </p>

                  {/* 3-Col Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
                    <label className="block rounded-xl bg-[#F3F3F3] focus-within:bg-[#F1ECFF] focus-within:ring-1 focus-within:ring-[#7C65FF] px-3.5 py-2.5 transition-colors">
                      <span className="block text-[11px] font-medium text-[#6B6B6B] mb-0.5">
                        Name *
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onFocus={() => setFocused('name')}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-transparent text-sm text-[#0E0E0E] placeholder:text-[#9A9A9A] focus:outline-none"
                      />
                    </label>

                    <label className="block rounded-xl bg-[#F3F3F3] focus-within:bg-[#F1ECFF] focus-within:ring-1 focus-within:ring-[#7C65FF] px-3.5 py-2.5 transition-colors">
                      <span className="block text-[11px] font-medium text-[#6B6B6B] mb-0.5">
                        Email *
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onFocus={() => setFocused('email')}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent text-sm text-[#0E0E0E] placeholder:text-[#9A9A9A] focus:outline-none"
                      />
                    </label>

                    <label className="block rounded-xl bg-[#F3F3F3] focus-within:bg-[#F1ECFF] focus-within:ring-1 focus-within:ring-[#7C65FF] px-3.5 py-2.5 transition-colors">
                      <span className="block text-[11px] font-medium text-[#6B6B6B] mb-0.5">
                        Company
                      </span>
                      <input
                        type="text"
                        placeholder="Company or team"
                        value={company}
                        onFocus={() => setFocused('company')}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full bg-transparent text-sm text-[#0E0E0E] placeholder:text-[#9A9A9A] focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* What do you need? */}
                  <div
                    onClick={() => setFocused('needs')}
                    className="rounded-xl bg-[#F3F3F3] p-3.5 mb-3"
                  >
                    <div className="text-[11px] font-medium text-[#6B6B6B] mb-2">
                      What do you need?
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {NEED_OPTIONS.map((opt) => {
                        const active = needs === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => {
                              setFocused('needs');
                              setNeeds(opt.label);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0E0E0E] text-white'
                                : 'bg-white text-[#0E0E0E] hover:bg-[#EAEAEA]'
                            }`}
                          >
                            <span>{opt.icon}</span>
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget & When */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
                    <div
                      onClick={() => setFocused('budget')}
                      className="rounded-xl bg-[#F3F3F3] p-3.5"
                    >
                      <div className="text-[11px] font-medium text-[#6B6B6B] mb-2">
                        Scope / Budget
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {BUDGET_OPTIONS.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => {
                              setFocused('budget');
                              setBudget(b);
                            }}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              budget === b
                                ? 'bg-[#0E0E0E] text-white'
                                : 'bg-white text-[#0E0E0E] hover:bg-[#EAEAEA]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div
                      onClick={() => setFocused('when')}
                      className="rounded-xl bg-[#F3F3F3] p-3.5"
                    >
                      <div className="text-[11px] font-medium text-[#6B6B6B] mb-2">When?</div>
                      <div className="flex flex-wrap gap-1.5">
                        {WHEN_OPTIONS.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => {
                              setFocused('when');
                              setWhen(m);
                            }}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              when === m
                                ? 'bg-[#0E0E0E] text-white'
                                : 'bg-white text-[#0E0E0E] hover:bg-[#EAEAEA]'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <label className="block rounded-xl bg-[#F3F3F3] focus-within:bg-[#F1ECFF] focus-within:ring-1 focus-within:ring-[#7C65FF] p-3.5 transition-colors">
                    <span className="block text-[11px] font-medium text-[#6B6B6B] mb-1">
                      Message *
                    </span>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell me about your product, stack, or role..."
                      value={message}
                      onFocus={() => setFocused('message')}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-transparent text-sm text-[#0E0E0E] placeholder:text-[#9A9A9A] focus:outline-none resize-none"
                    />
                  </label>
                </div>

                {/* Dynamic Submit Button */}
                <button
                  type="submit"
                  className={`w-full py-3.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    isReady
                      ? 'bg-[#0E0E0E] text-white hover:bg-[#2A2A2A]'
                      : 'bg-[#F3F3F3] text-[#6B6B6B]'
                  }`}
                >
                  {ctaLabel}
                </button>
                <p className="text-xs text-[#6B6B6B]">No mail app? Reach me directly:</p>
                <ContactLinks className="bg-[#F3F3F3] hover:bg-[#E5E5E5] text-[#0E0E0E]" />
              </form>
            </div>
          </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
