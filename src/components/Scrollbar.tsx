import { useEffect, useRef } from 'react';
import { thumbGeometry } from './readPhase';

// Thumb in the right bezel that stretches with scroll speed, as on nicotm.framer.website.
export function Scrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = track.current!;
    const el = thumb.current!;
    const root = document.documentElement;
    let frame = 0, last = scrollY, stretch = 1, velocity = 0;
    const tick = () => {
      const g = thumbGeometry(scrollY, innerHeight, root.scrollHeight, bar.clientHeight);
      const target = 1 + Math.min(0.42, Math.abs(scrollY - last) / 120);
      last = scrollY;
      // spring: stiffness 300, damping 17
      velocity += (300 * (target - stretch) - 17 * velocity) / 60;
      stretch += velocity / 60;
      el.style.height = `${g.height}px`;
      el.style.transform = `translateY(${g.top}px) scaleY(${stretch})`;
      const moving = Math.abs(stretch - 1) > 0.002 || Math.abs(velocity) > 0.02 || target !== 1;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { frame ||= requestAnimationFrame(tick); };
    const drag = (e: PointerEvent) => {
      if (e.type === 'pointerdown') bar.setPointerCapture(e.pointerId);
      else if (!bar.hasPointerCapture(e.pointerId)) return;
      const r = bar.getBoundingClientRect();
      const half = el.offsetHeight / 2;
      const p = (e.clientY - r.top - half) / (r.height - half * 2);
      scrollTo({ top: p * (root.scrollHeight - innerHeight), behavior: 'instant' });
    };
    const resized = new ResizeObserver(wake);
    resized.observe(document.body);
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', wake);
    bar.addEventListener('pointerdown', drag);
    bar.addEventListener('pointermove', drag);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      removeEventListener('scroll', wake);
      removeEventListener('resize', wake);
      bar.removeEventListener('pointerdown', drag);
      bar.removeEventListener('pointermove', drag);
    };
  }, []);

  return (
    <div ref={track} className="nico-sb" aria-hidden="true">
      <div ref={thumb} />
    </div>
  );
}
