// Header state while scrolling; thresholds measured from nicotm.framer.website.
export type Phase = 'idle' | 'reading' | 'done';

export function readPhase(p: number, prev: Phase): Phase {
  if (p >= 0.999 || (prev === 'done' && p >= 0.94)) return 'done';
  return p > (prev === 'idle' ? 0.05 : 0.02) ? 'reading' : 'idle';
}
