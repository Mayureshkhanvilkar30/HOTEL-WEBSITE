import { useEffect, useState } from 'react';
import SearchBar from './SearchBar.jsx';
import { slides } from '../data/site.js';
import { prefersReducedMotion } from '../lib/util.js';

const SLIDE_MS = 7000;
// Where each circle sits on the ring, by distance from the active slide (degrees, 180 = far left)
const ANGLES = [180, 214, 240, 148];

export default function Hero({ search, setSearch, onSearch, ready = true }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still] = useState(prefersReducedMotion);

  useEffect(() => {
    if (paused || still || !ready) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, paused, still, ready]);

  const slide = slides[active];
  const words = slide.title.toUpperCase().split(' ');

  return (
    <section className={`hero ${ready ? 'is-ready' : ''}`} data-parallax="0.0001" aria-roledescription="carousel" aria-label="Voyager Hotels highlights">
      <div className="hero-bg" aria-hidden="true" data-parallax="0.32">
        {slides.map((s, i) => (
          <div key={s.id} className={`hero-img ${i === active ? 'is-on' : ''}`} style={{ backgroundImage: `url(${s.image})` }} />
        ))}
        <div className="mist">
          <span className="cloud c1" />
          <span className="cloud c2" />
          <span className="cloud c3" />
          <span className="cloud c4" />
        </div>
        <div className="hero-fade" />
      </div>

      <div className="hero-content">
        <h1 className="hero-title" key={slide.id + ready} aria-live="polite">
          {ready && words.map((w, i) => (
            <span className="word" key={i} style={{ '--d': `${i * 90}ms` }}>
              {w}
            </span>
          ))}
        </h1>

        <div
          className="orbit"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="orbit-ring" aria-hidden="true" />
          <div className="orbit-caption" key={slide.id}>
            <h2>{slide.caption}</h2>
            <p>{slide.text}</p>
          </div>
          {slides.map((s, i) => {
            const k = (i - active + slides.length) % slides.length;
            return (
              <button
                key={s.id}
                className={`orbit-dot ${k === 0 ? 'is-active' : ''}`}
                style={{ '--a': `${ANGLES[k] ?? 180}deg`, backgroundImage: `url(${s.image})` }}
                aria-label={`Show slide ${i + 1}: ${s.caption}`}
                aria-current={k === 0}
                onClick={() => setActive(i)}
              >
                {k === 0 && !still && !paused && ready && <svg className="orbit-timer" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" /></svg>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="hero-search">
        <SearchBar search={search} setSearch={setSearch} onSubmit={onSearch} />
      </div>
    </section>
  );
}
