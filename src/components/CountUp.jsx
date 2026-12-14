import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/util.js';

// Counts from 0 up to the number in `value` when it scrolls into view ("4.8", "24/7" and "12+" all work)
export default function CountUp({ value, duration = 1800 }) {
  const ref = useRef(null);
  const m = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[2]) : 0;
  const decimals = m && m[2].includes('.') ? m[2].split('.')[1].length : 0;
  const [n, setN] = useState(m ? 0 : null);

  useEffect(() => {
    if (!m) return;
    if (prefersReducedMotion()) return setN(target);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        if (!e.isIntersecting) return setN(0); // run again next time it comes into view
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          setN(target * (1 - Math.pow(1 - p, 4))); // fast start, soft landing
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} aria-label={String(value)}>
      <span aria-hidden="true">{m ? `${m[1]}${n.toFixed(decimals)}${m[3]}` : value}</span>
    </span>
  );
}
