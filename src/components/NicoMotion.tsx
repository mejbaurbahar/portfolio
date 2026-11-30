import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';

export const NICO_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 26,
  mass: 0.9,
};

export const NICO_EASE = [0.25, 1, 0.5, 1] as const;

/**
 * Exact nicotm.framer.website rolling-text pill button:
 * Two stacked label layers that roll vertically on hover with a smooth fill transition.
 */
interface RollButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'white' | 'yellow';
  className?: string;
}

export const RollButton: React.FC<RollButtonProps> = ({
  children,
  variant = 'dark',
  className = '',
  ...props
}) => {
  const baseStyles = {
    dark: 'bg-[#0E0E0E] text-white hover:bg-[#222222]',
    light: 'bg-[#F3F3F3] text-[#0E0E0E] hover:bg-[#E5E5E5]',
    white: 'bg-white text-[#0E0E0E] hover:bg-[#FFE36E]',
    yellow: 'bg-[#FFE36E] text-[#0E0E0E] hover:bg-white',
  }[variant];

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={NICO_SPRING}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-full font-medium transition-colors duration-300 cursor-pointer ${baseStyles} ${className}`}
      {...(props as any)}
    >
      <span className="relative block overflow-hidden leading-none py-0.5">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </motion.button>
  );
};

/**
 * Rolling Odometer Number matching nicotm.framer.website's digit stack animation.
 */
interface RollingNumberProps {
  value: string;
  className?: string;
}

export const RollingNumber: React.FC<RollingNumberProps> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView) setHasAnimated(true);
  }, [isInView]);

  const chars = value.split('');

  return (
    <span ref={ref} className={`inline-flex items-baseline overflow-hidden ${className}`}>
      {chars.map((char, idx) => {
        const isDigit = /\d/.test(char);
        if (!isDigit) {
          return (
            <motion.span
              key={`${idx}-${char}`}
              initial={{ opacity: 0, y: 16 }}
              animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: NICO_EASE }}
            >
              {char}
            </motion.span>
          );
        }

        const digit = parseInt(char, 10);
        return (
          <span
            key={`${idx}-${char}`}
            className="relative inline-block h-[1.05em] overflow-hidden align-baseline"
          >
            <motion.span
              initial={{ y: '0%' }}
              animate={hasAnimated ? { y: `-${digit * 10}%` } : { y: '0%' }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col leading-[1.05em]"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n} className="block h-[1.05em]">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

/**
 * Smooth GPU-composited statement reveal on scroll.
 */
export const ScrollRevealStatement: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  return (
    <motion.p
      initial={{ opacity: 0.25, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: NICO_EASE }}
      className={className}
    >
      {text}
    </motion.p>
  );
};

/**
 * Floating ambient cursor badge matching the Nico / Lea / Jonas badges on nicotm.framer.website
 */
interface FloatingCursorTagProps {
  label: string;
  bg: string;
  textColor?: string;
  className?: string;
  delay?: number;
}

export const FloatingCursorTag: React.FC<FloatingCursorTagProps> = ({
  label,
  bg,
  textColor = '#0E0E0E',
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      animate={{
        y: [0, -6, 0, 4, 0],
        x: [0, 4, 0, -4, 0],
      }}
      transition={{
        y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay },
        x: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      className={`pointer-events-none select-none hidden md:inline-flex items-center gap-1.5 z-20 ${className}`}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="-mt-3">
        <path
          d="M2 2L14 7L8.5 9L6.5 14.5L2 2Z"
          fill={bg}
          stroke="#0E0E0E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="px-3 py-1 rounded-full text-xs font-semibold shadow-md border border-black/10"
        style={{ backgroundColor: bg, color: textColor }}
      >
        {label}
      </span>
    </motion.div>
  );
};
