import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { NICO_SPRING } from './NicoMotion';

interface RightNowSectionProps {
  onOpenContact: () => void;
}

const MONTHS = [
  { name: 'Dec', status: 'Open', free: true },
  { name: 'Jan', status: 'Next', free: true },
  { name: 'Feb', status: 'Free', free: true },
  { name: 'Mar', status: 'Free', free: true },
  { name: 'Apr', status: 'Booked', free: false },
  { name: 'May', status: 'Free', free: true },
];

const DESK_ITEMS = [
  { title: 'Fagun MCP v2 Autonomous Browser Engine', status: 'Active Development · Release 2026' },
  { title: 'Koy Jabo Multi-Modal GIS Transit Routing', status: '64 Districts · Production' },
  { title: 'LLM & TTS Guardrail Evaluation Harness', status: 'SOFOF Tech · Production' },
];

export const RightNowSection: React.FC<RightNowSectionProps> = ({ onOpenContact }) => {
  const [deskIdx, setDeskIdx] = useState(0);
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

  return (
    <section id="right-now" className="nico-section px-5 sm:px-8 md:px-10 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-[56px] leading-[0.95] text-[#0E0E0E]">
          Right now
        </h2>
        <span className="text-xs sm:text-sm text-[#6B6B6B]">
          5 of 6 upcoming slots open · Remote worldwide
        </span>
      </div>

      {/* Month Availability Strip matching nicotm.framer.website */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
        {MONTHS.map((m, idx) => (
          <motion.button
            key={m.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -3 }}
            transition={{ ...NICO_SPRING, delay: idx * 0.04 }}
            onClick={onOpenContact}
            className={`rounded-2xl p-4 text-left transition-colors cursor-pointer ${
              m.status === 'Next'
                ? 'bg-[#FFE36E] text-[#0E0E0E]'
                : m.free
                ? 'bg-[#F3F3F3] hover:bg-[#EAEAEA] text-[#0E0E0E]'
                : 'bg-[#F3F3F3]/60 text-[#6B6B6B]'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-semibold text-lg">{m.name}</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  m.free ? 'bg-[#22C55E] animate-nico-dot' : 'bg-black/20'
                }`}
              />
            </div>
            <div className="text-xs font-medium">{m.status}</div>
          </motion.button>
        ))}
      </div>

      {/* Bottom Desk & Live Clock Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 rounded-[18px] bg-[#B9DCFF] p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-medium text-[#0E0E0E]/70">On the desk</span>
            <div className="flex items-center gap-1.5">
              {DESK_ITEMS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setDeskIdx(idx)}
                  aria-label={`Desk item ${idx + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                    deskIdx === idx ? 'bg-[#0E0E0E]' : 'bg-black/20 hover:bg-black/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#0E0E0E] leading-tight mb-4">
            {DESK_ITEMS[deskIdx].title}
          </h3>

          <div className="rounded-xl bg-white px-4 py-3 flex items-center justify-between text-xs sm:text-sm font-medium text-[#0E0E0E]">
            <span>{DESK_ITEMS[deskIdx].status}</span>
            <span className="font-mono text-xs text-[#6B6B6B]">
              0{deskIdx + 1} / 0{DESK_ITEMS.length}
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-[18px] bg-[#0E0E0E] text-white overflow-hidden flex flex-col justify-between">
          <div className="p-5 sm:p-6">
            <div className="text-xs text-white/60 mb-1">Dhaka, Bangladesh · Remote (SOFOF, Jeddah)</div>
            <div className="font-display font-semibold text-4xl sm:text-5xl tracking-tight tabular-nums">
              {clock}
            </div>
          </div>

          <div className="bg-white text-[#0E0E0E] px-5 py-3.5 border border-black/10 rounded-b-[18px] space-y-1 text-xs font-medium">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-nico-dot" />
              <span>Open for Senior SDET &amp; QA Lead roles</span>
            </div>
            <div className="text-[#6B6B6B]">Sun to Thu · Remote Global</div>
          </div>
        </div>
      </div>
    </section>
  );
};
