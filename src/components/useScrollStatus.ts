import { useEffect, useState } from 'react';
import { Phase, readPhase } from './readPhase';

const LABELS: Record<string, string> = {
  work: 'Selected work', founded: 'Founded & owned', experience: 'Experience', skills: 'Skills',
  credentials: 'Certifications', contact: 'Contact',
};

export function useScrollStatus() {
  const [status, setStatus] = useState({ phase: 'idle' as Phase, progress: 0, label: '', minutes: 1 });
  const [showNext, setShowNext] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      let id = '';
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((s) => {
        if (s.getBoundingClientRect().top < window.innerHeight / 2) id = s.id;
      });
      const words = (document.querySelector('main')?.textContent ?? '').split(/\s+/).length;
      const label = LABELS[id] ?? (id ? id[0].toUpperCase() + id.slice(1).replace(/-/g, ' ') : 'Intro');
      const minutes = Math.max(1, Math.ceil(((1 - progress) * words) / 220));
      setStatus((s) => ({ phase: readPhase(progress, s.phase), progress, label, minutes }));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    if (status.phase !== 'done') { setShowNext(false); return; }
    const t = setTimeout(() => setShowNext(true), 2300);
    return () => clearTimeout(t);
  }, [status.phase]);

  return { ...status, showNext };
}
