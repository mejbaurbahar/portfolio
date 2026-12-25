// Header state while scrolling; thresholds measured from nicotm.framer.website.
export type Phase = 'idle' | 'reading' | 'done';

export function readPhase(p: number, prev: Phase): Phase {
  if (p >= 0.999 || (prev === 'done' && p >= 0.94)) return 'done';
  return p > (prev === 'idle' ? 0.05 : 0.02) ? 'reading' : 'idle';
}

// Custom scrollbar thumb: size and offset inside a track of `track` px.
export function thumbGeometry(scrollY: number, viewport: number, total: number, track: number) {
  const height = Math.min(track, Math.max(32, (viewport / total) * track));
  const max = total - viewport;
  return { height, top: max > 0 ? (Math.min(max, Math.max(0, scrollY)) / max) * (track - height) : 0 };
}
