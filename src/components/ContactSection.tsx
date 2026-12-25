import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Copy, Check, ChevronUp, ChevronDown, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { NICO_SPRING, RollButton } from './NicoMotion';
import { ContactLinks } from './ContactLinks';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [duration, setDuration] = useState<number>(30);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [clock, setClock] = useState('9:58 PM');

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Date().toLocaleTimeString('en-US', {
            timeZone: 'Asia/Dhaka',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })
        );
      } catch {
        setClock('9:58 PM');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cycleDuration = (dir: 1 | -1) => {
    const steps = [15, 30, 45, 60];
    const idx = steps.indexOf(duration);
    const nextIdx = (idx + dir + steps.length) % steps.length;
    setDuration(steps[nextIdx]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`QA / SDET Inquiry (${duration}m intro) from ${name || 'Website'}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="contact"
      className="nico-frame-dark text-white px-5 sm:px-8 md:px-10 py-10 sm:py-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Headline + Copy Email */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[56px] leading-[1.02] tracking-[-0.04em]">
            Let&apos;s ship software people trust.
          </h2>

          <div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#1A1A1E] hover:bg-[#25252A] border border-white/10 transition-colors text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-xl bg-[#CDBBFF]/20 text-[#CDBBFF] flex items-center justify-center shrink-0">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </span>
              <div>
                <div className="text-[11px] text-white/55">
                  {copied ? 'Copied to clipboard!' : 'Copy address'}
                </div>
                <div className="text-sm font-medium text-white">
                  {PERSONAL_INFO.email}
                </div>
              </div>
            </button>
            <div className="mt-3">
              <ContactLinks className="bg-white/10 hover:bg-white/20 text-white" />
            </div>
          </div>
        </div>

        {/* Right Bento Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Left 7 Cols: Intro Call + Purple Info */}
          <div className="sm:col-span-7 flex flex-col gap-3.5">
            <div className="rounded-[18px] bg-[#1A1A1E] border border-white/10 p-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-white/55 mb-2">💬 Intro call</div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-semibold text-4xl sm:text-5xl tabular-nums">
                    {duration}
                  </span>
                  <span className="text-lg text-white/60">min</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => cycleDuration(1)}
                    aria-label="Increase duration"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => cycleDuration(-1)}
                    aria-label="Decrease duration"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <RollButton
                  variant="white"
                  onClick={() => setShowForm(!showForm)}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold"
                >
                  {showForm ? 'Close form' : 'Book a call'}
                </RollButton>
              </div>
            </div>

            <div className="rounded-[18px] bg-[#4B32C3] p-5 flex flex-col justify-between min-h-[130px]">
              <div className="text-xs text-white/75 flex items-center gap-1.5 mb-3">
                <span>🕒</span>
                <span>{clock} in Dhaka, BD · Remote (SOFOF, Jeddah)</span>
              </div>
              <p className="text-sm text-white/95 leading-relaxed">
                Tell me about your product, automation bottlenecks, or security goals.{' '}
                <strong className="font-semibold">I reply within 24 hours.</strong>
              </p>
            </div>
          </div>

          {/* Right 5 Cols: Lavender Portrait Card */}
          <div className="sm:col-span-5 rounded-[18px] bg-[#CDBBFF] text-[#0E0E0E] p-4 flex flex-col justify-between min-h-[250px]">
            <div className="flex-1 flex items-center justify-center py-2">
              <img
                src="Assets/Icons/profile-hero.png"
                alt="Mejbaur Bahar Fagun"
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl object-cover object-top"
              />
            </div>

            <div className="flex items-end justify-between gap-2 pt-2">
              <div>
                <div className="font-display font-semibold text-base text-[#0E0E0E]">
                  {PERSONAL_INFO.name}
                </div>
                <div className="text-[11px] text-[#2D1E6B] font-medium">
                  Senior SDET &amp; Ethical Hacker
                </div>
              </div>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded-full bg-white hover:bg-[#0E0E0E] hover:text-white flex items-center justify-center text-[#0E0E0E] transition-colors shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Quick Message Form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={NICO_SPRING}
            onSubmit={handleSubmit}
            className="mt-6 rounded-[18px] bg-[#1A1A1E] border border-white/10 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-3 overflow-hidden"
          >
          <input
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#CDBBFF]"
          />
          <input
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#CDBBFF]"
          />
          <div className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Project or role details..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#CDBBFF]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFE36E] text-[#0E0E0E] font-semibold text-xs sm:text-sm hover:bg-white transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{sent ? 'Check mail app' : 'Send'}</span>
            </button>
          </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
};
