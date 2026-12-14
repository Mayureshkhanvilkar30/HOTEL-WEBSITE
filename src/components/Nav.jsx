import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { brand, categories } from '../data/site.js';

export const pickCategory = (cat) => dispatchEvent(new CustomEvent('voyager:category', { detail: cat }));

const links = [
  { href: '#/#stays', label: 'Rooms & Villas' },
  { href: '#/#experiences', label: 'Experiences' },
  { href: '#/#contact', label: 'Contact Us' },
];

export default function Nav({ page, favCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drop && !menu) return;
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !dropRef.current?.contains(e.target) && !e.target.closest('.menu-sheet, .menu-pill'))) {
        setDrop(false);
        setMenu(false);
      }
    };
    addEventListener('pointerdown', close);
    addEventListener('keydown', close);
    return () => {
      removeEventListener('pointerdown', close);
      removeEventListener('keydown', close);
    };
  }, [drop, menu]);

  useEffect(() => {
    setMenu(false);
    setDrop(false);
  }, [page]);

  const solid = scrolled || page === 'stay';
  const go = (cat) => {
    setDrop(false);
    setMenu(false);
    pickCategory(cat);
  };

  return (
    <header className={`nav ${solid ? 'is-solid' : ''} ${page === 'stay' ? 'on-light' : ''}`}>
      <div className="nav-inner">
        <a className="logo" href="#/" aria-label={`${brand.name}, home`}>
          Voyager <span>Hotels</span>
        </a>
        <span className="nav-rule" aria-hidden="true" />
        <div className="nav-drop" ref={dropRef}>
          <button className="nav-drop-btn" aria-expanded={drop} onClick={() => setDrop((d) => !d)}>
            Stays <Icon name="chevron" size={14} />
          </button>
          {drop && (
            <ul className="nav-drop-list">
              {categories.map((c) => (
                <li key={c}>
                  <a href="#/#stays" onClick={() => go(c)}>
                    {c === 'All' ? 'All stays' : c}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <a className="nav-call" href={`tel:${brand.phone.replace(/\s/g, '')}`}>
            Book by phone
          </a>
          <a className="nav-icon" href="#/#stays" onClick={() => go('Saved')} aria-label={`Saved stays: ${favCount}`}>
            <Icon name="heart" />
            {favCount > 0 && <span className="badge">{favCount}</span>}
          </a>
          <button className="menu-pill" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu((m) => !m)}>
            <Icon name="menu" size={18} />
            <span className="menu-avatar">
              <Icon name="user" size={16} />
            </span>
          </button>
        </div>
      </div>
      {menu && (
        <div className="menu-sheet">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)}>
              {l.label}
              <Icon name="right" size={16} />
            </a>
          ))}
          <p className="menu-label">Browse stays</p>
          <div className="menu-chips">
            {categories.map((c) => (
              <a key={c} href="#/#stays" className="chip" onClick={() => go(c)}>
                {c}
              </a>
            ))}
          </div>
          <a className="btn btn-dark" href={`tel:${brand.phone.replace(/\s/g, '')}`}>
            <Icon name="phone" size={18} /> {brand.phone}
          </a>
        </div>
      )}
    </header>
  );
}
