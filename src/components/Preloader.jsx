import { useEffect, useState } from 'react';
import { slides, stays } from '../data/site.js';

const MIN_MS = 1400; // long enough to read the logo, short enough not to annoy
const MAX_MS = 6000; // never hold the page hostage to a slow photo

// Loads the hero photos, the first cards and the fonts, counting 0 to 100% while it does
export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const urls = [...slides.map((s) => s.image), ...stays.slice(0, 4).map((s) => s.image)];
    const jobs = [
      ...urls.map(
        (u) =>
          new Promise((res) => {
            const i = new Image();
            i.onload = i.onerror = res;
            i.src = u;
          }),
      ),
      document.fonts?.ready ?? Promise.resolve(),
    ];
    let loaded = 0;
    let shown = 0;
    let raf = 0;
    const start = performance.now();
    jobs.forEach((j) => j.then(() => loaded++));

    // the number eases towards the real progress, and can't beat the minimum time
    const tick = (now) => {
      const real = loaded / jobs.length;
      const timeCap = Math.min(1, (now - start) / MIN_MS);
      const goal = Math.min(real, timeCap);
      shown += (goal - shown) * 0.12;
      if (goal === 1 && shown > 0.995) shown = 1;
      if (now - start > MAX_MS) shown = 1;
      setPct(Math.round(shown * 100));
      if (shown < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLeaving(true), 200);
    };
    raf = requestAnimationFrame(tick);
    document.documentElement.classList.add('is-loading');
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    document.documentElement.classList.remove('is-loading');
    onDone();
  }, [leaving, onDone]);

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} aria-hidden={leaving} role="status" aria-label="Loading Voyager Hotels">
      <div className="pre-inner">
        <p className="pre-logo">
          <span>Voyager</span> <span>Hotels</span>
        </p>
        <div className="pre-bar">
          <span style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <p className="pre-count">{String(pct).padStart(3, '0')}%</p>
      </div>
    </div>
  );
}
