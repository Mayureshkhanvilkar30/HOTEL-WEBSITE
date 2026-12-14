import { useEffect, useMemo, useState } from 'react';
import Hero from './Hero.jsx';
import StayCard, { Stars } from './StayCard.jsx';
import Icon from './Icon.jsx';
import CountUp from './CountUp.jsx';
import { brand, categories, experiences, reviews, slides, stats, stays } from '../data/site.js';
import { nightsBetween, plural, prettyDate } from '../lib/util.js';

const FIRST = 8;

function Stays({ favs, toggleFav, applied, clearApplied }) {
  const [cat, setCat] = useState('All');
  const [all, setAll] = useState(false);

  useEffect(() => {
    const on = (e) => {
      setCat(e.detail);
      setAll(true);
    };
    addEventListener('voyager:category', on);
    return () => removeEventListener('voyager:category', on);
  }, []);

  const list = useMemo(
    () =>
      stays.filter(
        (s) =>
          (cat === 'All' || (cat === 'Saved' ? favs.includes(s.slug) : s.type === cat)) &&
          (!applied || applied.city === 'All destinations' || s.city === applied.city) &&
          (!applied || s.guests >= applied.adults + applied.children),
      ),
    [cat, favs, applied],
  );
  const shown = all ? list : list.slice(0, FIRST);
  const nights = applied ? nightsBetween(applied.from, applied.to) : 0;

  return (
    <section className="section stays" id="stays" aria-labelledby="stays-title">
      <div className="section-head" data-reveal="up">
        <h2 id="stays-title" className="serif">
          {cat === 'Saved' ? 'Your Saved Stays' : 'Recommended Places to Stay'}
        </h2>
        {list.length > FIRST && (
          <button className="pill-btn" onClick={() => setAll((a) => !a)}>
            {all ? 'Show less' : 'See All'}
          </button>
        )}
      </div>

      <div className="chips" role="group" aria-label="Filter stays" data-reveal="up" style={{ '--i': 1 }}>
        {[...categories, 'Saved'].map((c) => (
          <button key={c} className={`chip ${cat === c ? 'is-on' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c === 'Saved' && <Icon name="heart" size={14} />}
            {c}
            {c === 'Saved' && favs.length > 0 && <span className="chip-count">{favs.length}</span>}
          </button>
        ))}
      </div>

      {applied && (
        <p className="results-line">
          <span>
            {plural(list.length, 'stay')} {applied.city === 'All destinations' ? 'everywhere' : `in ${applied.city}`} for{' '}
            {plural(applied.adults + applied.children, 'guest')}, {prettyDate(applied.from)} to {prettyDate(applied.to)} ({plural(nights, 'night')})
          </span>
          <button className="link-btn" onClick={clearApplied}>
            Clear search
          </button>
        </p>
      )}

      {shown.length ? (
        <div className="grid" key={cat + (applied ? applied.city : '')}>
          {shown.map((s, i) => (
            <StayCard key={s.slug} stay={s} index={i} fav={favs.includes(s.slug)} onFav={toggleFav} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name={cat === 'Saved' ? 'heart' : 'search'} size={28} />
          <p>{cat === 'Saved' ? 'Tap the heart on any stay to save it here.' : 'No stays match that search. Try another destination or fewer guests.'}</p>
          <button className="pill-btn" onClick={() => { setCat('All'); clearApplied(); }}>
            Show all stays
          </button>
        </div>
      )}
    </section>
  );
}

function Stats() {
  return (
    <section className="stats" aria-label="Voyager Hotels in numbers">
      {stats.map((s, i) => (
        <div key={s.label} data-reveal="up" style={{ '--i': i }}>
          <strong>
            <CountUp value={s.value} />
          </strong>
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  );
}

function Experiences() {
  return (
    <section className="section" id="experiences" aria-labelledby="exp-title">
      <div className="section-head" data-reveal="left">
        <div>
          <p className="eyebrow">Beyond the room</p>
          <h2 id="exp-title" className="serif">Experiences at Voyager</h2>
        </div>
      </div>
      <div className="exp-grid">
        {experiences.map((e, i) => (
          <article className={`exp exp-${i}`} key={e.title} data-reveal="zoom" style={{ '--i': i }}>
            <img src={e.image} alt="" loading="lazy" decoding="async" data-zoom="0.18" />
            <div>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section" aria-labelledby="rev-title">
      <div className="section-head" data-reveal="left">
        <div>
          <p className="eyebrow">Guest stories</p>
          <h2 id="rev-title" className="serif">What Our Guests Say</h2>
        </div>
      </div>
      <div className="rev-grid">
        {reviews.map((r, i) => (
          <figure className="rev" key={r.name} data-reveal="up" style={{ '--i': i }}>
            <Stars value={r.rating} size={16} />
            <blockquote>“{r.text}”</blockquote>
            <figcaption>
              <span className="avatar">{r.name[0]}</span>
              <span>
                <strong>{r.name}</strong>
                {r.from} · stayed at {r.stay}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="cta" id="contact" aria-labelledby="cta-title" data-reveal="fade">
      <div className="cta-bg" aria-hidden="true" data-parallax="0.22" style={{ backgroundImage: `url(${slides[0].image})` }} />
      <div className="cta-card" data-reveal="right">
        <p className="eyebrow">Plan your stay</p>
        <h2 id="cta-title" className="serif">Your next escape starts here</h2>
        <p>Tell us your dates and who is coming. Our team will help you pick the right villa or room and plan everything else.</p>
        <div className="cta-actions">
          <a className="btn btn-orange" href="#/#search">
            Check availability <Icon name="arrow" size={18} />
          </a>
          <a className="btn btn-ghost" href={`tel:${brand.phone.replace(/\s/g, '')}`}>
            <Icon name="phone" size={18} /> {brand.phone}
          </a>
        </div>
        <ul className="cta-facts">
          <li>Check-in from {brand.checkIn}</li>
          <li>Check-out by {brand.checkOut}</li>
          <li>Free cancellation up to 7 days before</li>
        </ul>
      </div>
    </section>
  );
}

export default function Home({ favs, toggleFav, search, setSearch, ready }) {
  const [applied, setApplied] = useState(null);

  const onSearch = () => {
    setApplied({ ...search });
    document.getElementById('stays')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero search={search} setSearch={setSearch} onSearch={onSearch} ready={ready} />
      <Stays favs={favs} toggleFav={toggleFav} applied={applied} clearApplied={() => setApplied(null)} />
      <Stats />
      <Experiences />
      <Reviews />
      <Contact />
    </>
  );
}
