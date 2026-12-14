import Icon from './Icon.jsx';
import { brand, destinations } from '../data/site.js';
import { pickCategory } from './Nav.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a className="logo" href="#/">
            Voyager <span>Hotels</span>
          </a>
          <p>{brand.tagline}.</p>
          <div className="socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><Icon name="x" /></a>
          </div>
        </div>
        <div>
          <h3>Stays</h3>
          <ul>
            {['Villas', 'Suites', 'Rooms', 'Cabins'].map((c) => (
              <li key={c}><a href="#/#stays" onClick={() => pickCategory(c)}>{c}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Destinations</h3>
          <ul>
            {destinations.slice(1, 6).map((d) => (
              <li key={d}><a href="#/#search">{d}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li><Icon name="phone" size={16} /><a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></li>
            <li><Icon name="mail" size={16} /><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li><Icon name="pin" size={16} /><span>{brand.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true" data-parallax="0.0001">
        <span>VOYAGER</span>
      </div>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p>Images are for representation only. Prices and availability may change.</p>
      </div>
      <p className="designed-by">
        Designed by
        <svg className="db-mark" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M26.4 9.5A12 12 0 1 0 28 16" />
          <circle cx="26.6" cy="5.6" r="1.9" />
        </svg>
        <strong>Voyager</strong>
      </p>
    </footer>
  );
}
