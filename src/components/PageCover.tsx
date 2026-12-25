import { motion } from 'motion/react';
import { PageId } from './Navbar';

const EASE_IO = [0.76, 0, 0.24, 1] as const;

// Black panel that wipes up over the page, shows the page name, then leaves upwards.
export function PageCover({ page, leaving, onCovered, onDone }: {
  page: PageId; leaving: boolean; onCovered: () => void; onDone: () => void;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '102%' }}
      animate={{ y: leaving ? '-102%' : '0%' }}
      transition={{ duration: leaving ? 0.8 : 0.7, ease: EASE_IO }}
      onAnimationComplete={leaving ? onDone : onCovered}
      className="fixed inset-[6px] sm:inset-[8px] z-[60] rounded-[15px] bg-[#0E0E0E] flex items-center justify-center overflow-hidden"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: leaving ? 0.4 : 1 }}
        transition={leaving ? { duration: 0.5, ease: EASE_IO } : { type: 'spring', duration: 0.55, bounce: 0.375, delay: 0.42 }}
        className="font-display font-bold capitalize text-white text-[clamp(44px,5.4vw,88px)]"
      >
        {page}
      </motion.span>
    </motion.div>
  );
}
