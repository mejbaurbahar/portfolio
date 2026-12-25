import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function Reveal({ children }: { children: React.ReactNode }) {
  const still = useReducedMotion();
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ type: 'spring', duration: 0.55, bounce: 0.375 }}
    >
      {children}
    </motion.div>
  );
}
