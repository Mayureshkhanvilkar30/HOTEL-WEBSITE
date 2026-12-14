import Icon from './Icon.jsx';
import { rupees } from '../lib/util.js';

export function Stars({ value, size = 14 }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={size} className={n <= Math.round(value) ? 'on' : ''} />
      ))}
    </span>
  );
}

export default function StayCard({ stay, fav, onFav, index = 0 }) {
  // The ring that follows the pointer over the photo
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <article className="card" data-reveal="up" style={{ '--i': index % 4 }}>
      <a className="card-link" href={`#/stay/${stay.slug}`} onPointerMove={move}>
        <img src={stay.image} alt="" loading="lazy" decoding="async" />
        <span className="card-lens" aria-hidden="true">View</span>
        <span className="price-pill">
          {rupees(stay.price)}
          <small>/night</small>
        </span>
        <span className="card-info">
          <strong>{stay.name}</strong>
          <span className="card-place">
            <Icon name="pin" size={14} />
            {stay.place}, {stay.city}
          </span>
          <span className="card-rate">
            <Stars value={stay.rating} />
            {stay.rating.toFixed(1)}
          </span>
        </span>
      </a>
      <button
        className={`heart ${fav ? 'is-on' : ''}`}
        aria-pressed={fav}
        aria-label={fav ? `Remove ${stay.name} from saved` : `Save ${stay.name}`}
        onClick={() => onFav(stay.slug)}
      >
        <Icon name="heart" size={16} />
      </button>
    </article>
  );
}
