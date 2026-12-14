import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/util.js';

/*
  Scroll effects for any element on the page, switched on with data attributes:
    data-reveal="up|left|right|zoom|fade"  fades in when it scrolls into view, out again when it leaves
    data-parallax="0.3"                     moves slower than the page (the number is the speed)
    data-zoom="0.15"                        grows as it passes through the screen (the number is how much)
  New elements (another page, a filter, more cards) are picked up on their own.
*/
export default function useScrollFx() {
  useEffect(() => {
    const still = prefersReducedMotion();
    const root = document.documentElement;
    let movers = [];

    const io = still
      ? null
      : new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) e.target.classList.add('is-in');
              // fade out only once it has fully left the screen, so nothing flickers at the edge
              else if (e.intersectionRatio === 0) e.target.classList.remove('is-in');
            }),
          { threshold: [0, 0.12], rootMargin: '0px 0px -6% 0px' },
        );

    const scan = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (el.__fx) return;
        el.__fx = true;
        if (io) io.observe(el);
        else el.classList.add('is-in');
      });
      movers = still ? [] : [...document.querySelectorAll('[data-parallax], [data-zoom]')];
      onScroll();
    };

    // Parallax, zoom and the scroll progress bar, all in one frame loop
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty('--scroll', max > 0 ? (scrollY / max).toFixed(4) : 0);
      for (const el of movers) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        // -1 when the element's centre is at the bottom of the screen, +1 at the top
        const t = Math.max(-1.2, Math.min(1.2, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
        if (el.dataset.parallax) {
          el.style.setProperty('--py', `${(t * r.height * +el.dataset.parallax).toFixed(1)}px`);
          el.style.setProperty('--pt', t.toFixed(4));
        }
        if (el.dataset.zoom) el.style.setProperty('--pz', (1 + ((t + 1) / 2) * +el.dataset.zoom).toFixed(4));
      }
    };
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    let pending = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(scan);
    });
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    scan();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);

    return () => {
      io?.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);
}
