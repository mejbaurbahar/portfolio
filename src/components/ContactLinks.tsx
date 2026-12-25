import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

// Ways to reach me that work without a desktop mail app (the forms only open mailto:).
const LINKS = [
  ['WhatsApp', `https://wa.me/${PERSONAL_INFO.phone.replace(/\D/g, '')}`],
  ['LinkedIn', PERSONAL_INFO.linkedin],
  ['Resume PDF', '/MEJBAUR_BAHAR_Resume_SDET.pdf'],
];

export const ContactLinks: React.FC<{ className: string }> = ({ className }) => (
  <div className="flex flex-wrap items-center gap-2">
    {LINKS.map(([label, href]) => (
      <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${className}`}>
        {label}
      </a>
    ))}
  </div>
);
