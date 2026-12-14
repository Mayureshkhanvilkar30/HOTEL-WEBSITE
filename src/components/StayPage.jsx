import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import Dialog from './Dialog.jsx';
import StayCard, { Stars } from './StayCard.jsx';
import { amenityInfo, brand, stays } from '../data/site.js';
import { addDays, nightsBetween, plural, prettyDate, rupees, today } from '../lib/util.js';

const TAX = 0.12;
const FACES = ['A', 'M', 'S'];

function Gallery({ stay, open, start, onClose }) {
  const [i, setI] = useState(start);
  useEffect(() => setI(start), [start, open]);
  const n = stay.gallery.length;
  const step = (d) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });

  return (
    <Dialog open={open} onClose={onClose} title={`${stay.name}: photo ${i + 1} of ${n}`} className="dialog-gallery">
      <div className="lightbox">
        <img src={stay.gallery[i]} alt={`${stay.name}, photo ${i + 1}`} />
        <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><Icon name="back" /></button>
        <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next photo"><Icon name="arrow" /></button>
      </div>
      <div className="lb-strip">
        {stay.gallery.map((g, k) => (
          <button key={g} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Photo ${k + 1}`}>
            <img src={g} alt="" />
          </button>
        ))}
      </div>
    </Dialog>
  );
}

function RateDialog({ stay, open, onClose, onSent }) {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState('');
  useEffect(() => {
    if (open) { setStars(0); setText(''); }
  }, [open]);
  const words = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

  return (
    <Dialog open={open} onClose={onClose} title={`Rate ${stay.name}`}>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          onSent(stars);
        }}
      >
        <fieldset className="rate-pick" onMouseLeave={() => setHover(0)}>
          <legend>Your rating</legend>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= (hover || stars) ? 'on' : ''} onMouseEnter={() => setHover(n)}>
              <input type="radio" name="stars" value={n} checked={stars === n} onChange={() => setStars(n)} required />
              <Icon name="star" size={34} label={`${n} star${n > 1 ? 's' : ''}`} />
            </label>
          ))}
          <span className="rate-word">{words[hover || stars] || 'Tap a star'}</span>
        </fieldset>
        <label className="field">
          <span>Tell other guests about your stay (optional)</span>
          <textarea rows="4" value={text} onChange={(e) => setText(e.target.value)} placeholder="What did you love? What could be better?" />
        </label>
        <button className="btn btn-orange" type="submit" disabled={!stars}>Send rating</button>
      </form>
    </Dialog>
  );
}

function BookDialog({ stay, open, onClose, booking, onBooked }) {
  const [done, setDone] = useState(null);
  useEffect(() => {
    if (open) setDone(null);
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} title={done ? 'Booking request sent' : 'Confirm your stay'}>
      {done ? (
        <div className="booked">
          <span className="booked-icon"><Icon name="check" size={30} /></span>
          <p>
            Thank you, {done.name.split(' ')[0]}. We have your request for <strong>{stay.name}</strong>, {prettyDate(booking.from)} to {prettyDate(booking.to)}.
          </p>
          <p className="ref">Reference <strong>{done.ref}</strong></p>
          <p className="muted">Our team will call you on {done.phone} within the hour to confirm and take payment.</p>
          <button className="btn btn-dark" onClick={onClose}>Done</button>
        </div>
      ) : (
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const d = { name: f.get('name').trim(), phone: f.get('phone').trim(), ref: 'VH-' + Math.random().toString(36).slice(2, 8).toUpperCase() };
            setDone(d);
            onBooked(d);
          }}
        >
          <div className="summary">
            <img src={stay.image} alt="" />
            <div>
              <strong>{stay.name}</strong>
              <span>{prettyDate(booking.from)} to {prettyDate(booking.to)}</span>
              <span>{plural(booking.nights, 'night')} · {plural(booking.guests, 'guest')}</span>
              <span className="summary-total">{rupees(booking.total)} total</span>
            </div>
          </div>
          <label className="field">
            <span>Full name</span>
            <input name="name" required autoComplete="name" placeholder="Your name" />
          </label>
          <label className="field">
            <span>Mobile number</span>
            <input name="phone" required type="tel" autoComplete="tel" pattern="[0-9+\s-]{10,15}" placeholder="+91 98xxx xxxxx" />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" required type="email" autoComplete="email" placeholder="you@example.com" />
          </label>
          <button className="btn btn-orange" type="submit">Request booking</button>
          <p className="muted small">No payment now. You can cancel for free up to 7 days before check-in.</p>
        </form>
      )}
    </Dialog>
  );
}

export default function StayPage({ stay, favs, toggleFav, search, setSearch, notify }) {
  const [gallery, setGallery] = useState(null);
  const [rating, setRating] = useState(false);
  const [booking, setBooking] = useState(false);
  const [rated, setRated] = useState(null);

  const guests = Math.min(search.adults + search.children, stay.guests);
  const nights = nightsBetween(search.from, search.to);
  const subtotal = nights * stay.price;
  const total = subtotal * (1 + TAX);
  const fav = favs.includes(stay.slug);
  const similar = stays.filter((s) => s.slug !== stay.slug && s.type === stay.type).concat(stays.filter((s) => s.slug !== stay.slug && s.type !== stay.type)).slice(0, 4);
  const extra = stay.gallery.length - 4;

  useEffect(() => {
    document.title = `${stay.name}, ${stay.city} | ${brand.name}`;
    return () => { document.title = 'Voyager Hotels: villas, suites and rooms by the sea, the hills and the lake'; };
  }, [stay]);

  const setGuests = (n) => setSearch((s) => ({ ...s, adults: n, children: 0 }));

  return (
    <div className="stay-page">
      <div className="stay-band" aria-hidden="true" />
      <div className="stay-wrap">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal="fade">
          <a href="#/">Home</a>
          <Icon name="right" size={14} />
          <a href="#/#stays">Places to stay</a>
          <Icon name="right" size={14} />
          <span>{stay.type}</span>
          <Icon name="right" size={14} />
          <span aria-current="page">{stay.name}</span>
        </nav>

        <div className="stay-grid">
          <div className="stay-media" data-reveal="left">
            <button className="stay-main" onClick={() => setGallery(0)} aria-label="Open photo gallery">
              <img src={stay.image} alt={`${stay.name} in ${stay.city}`} data-zoom="0.12" />
            </button>
            <button className={`heart heart-lg ${fav ? 'is-on' : ''}`} aria-pressed={fav} aria-label={fav ? 'Remove from saved' : 'Save this stay'} onClick={() => toggleFav(stay.slug)}>
              <Icon name="heart" size={18} />
            </button>
            <div className="stay-thumbs">
              {stay.gallery.slice(1, 4).map((g, k) => (
                <button key={g} onClick={() => setGallery(k + 1)} aria-label={k === 2 && extra > 0 ? `See all ${stay.gallery.length} photos` : `Photo ${k + 2}`}>
                  <img src={g} alt="" loading="lazy" />
                  {k === 2 && extra > 0 && <span className="more">+{extra}</span>}
                </button>
              ))}
            </div>
            <ul className="stay-facts">
              <li><Icon name="users" size={18} />{plural(stay.guests, 'guest')}</li>
              <li><Icon name="bed" size={18} />{plural(stay.beds, 'bedroom')}</li>
              <li><Icon name="bath" size={18} />{plural(stay.baths, 'bath')}</li>
              <li><Icon name="area" size={18} />{stay.size.toLocaleString('en-IN')} sq ft</li>
            </ul>
          </div>

          <div className="stay-side" data-reveal="right">
            <h1>{stay.name}</h1>
            <p className="hosted">
              <span className="host-dot">V</span> Hosted by <strong>{brand.name}</strong> · <Icon name="pin" size={14} /> {stay.place}, {stay.city}
            </p>

            <h2 className="serif about-title">About {stay.name}</h2>
            <p className="about">{stay.about}</p>

            <div className="book-card" data-reveal="up">
              <p className="book-price">
                {rupees(stay.price)}
                <small>/night</small>
              </p>
              <div className="book-box">
                <label className="bk">
                  <Icon name="calendar" size={18} />
                  <span>
                    <small>Check In</small>
                    <input type="date" value={search.from} min={today()} onChange={(e) => e.target.value && setSearch((s) => ({ ...s, from: e.target.value, to: s.to > e.target.value ? s.to : addDays(e.target.value, 1) }))} />
                  </span>
                </label>
                <label className="bk">
                  <Icon name="calendar" size={18} />
                  <span>
                    <small>Check Out</small>
                    <input type="date" value={search.to} min={addDays(search.from, 1)} onChange={(e) => e.target.value && setSearch((s) => ({ ...s, to: e.target.value }))} />
                  </span>
                </label>
                <label className="bk bk-wide">
                  <Icon name="user" size={18} />
                  <span>
                    <small>Guests</small>
                    <select value={guests} onChange={(e) => setGuests(+e.target.value)}>
                      {Array.from({ length: stay.guests }, (_, k) => k + 1).map((n) => (
                        <option key={n} value={n}>{plural(n, 'guest')}</option>
                      ))}
                    </select>
                  </span>
                  <Icon name="chevron" size={18} className="bk-chev" />
                </label>
              </div>
              {nights > 0 && (
                <dl className="book-sum">
                  <div><dt>{rupees(stay.price)} × {plural(nights, 'night')}</dt><dd>{rupees(subtotal)}</dd></div>
                  <div><dt>Taxes &amp; fees (12%)</dt><dd>{rupees(subtotal * TAX)}</dd></div>
                  <div className="total"><dt>Total</dt><dd>{rupees(total)}</dd></div>
                </dl>
              )}
              <button className="btn btn-orange" disabled={!nights} onClick={() => setBooking(true)}>
                Book Now
              </button>
            </div>

            <div className="rating-row">
              <div className="rating-num">
                <strong>{stay.rating.toFixed(1)}</strong>
                <span>
                  <small>({stay.reviews + (rated ? 1 : 0)} reviews)</small>
                  <Stars value={stay.rating} size={12} />
                </span>
              </div>
              <div className="faces" aria-hidden="true">
                {FACES.map((f, k) => (
                  <span key={f} style={{ '--h': k * 40 + 10 }}>{f}</span>
                ))}
              </div>
              <button className="pill-btn" onClick={() => setRating(true)}>
                {rated ? `You rated ${rated}★` : 'Rate Now'}
              </button>
            </div>

            <h2 className="serif amen-title">Amenities</h2>
            <ul className="amenities" data-reveal="up">
              {stay.amenities.map((a) => (
                <li key={a}>
                  <Icon name={amenityInfo[a].icon} size={22} />
                  {amenityInfo[a].label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="similar" aria-labelledby="sim-title">
          <h2 id="sim-title" className="serif" data-reveal="up">Similar Places to Stay</h2>
          <div className="grid">
            {similar.map((s, i) => (
              <StayCard key={s.slug} stay={s} index={i} fav={favs.includes(s.slug)} onFav={toggleFav} />
            ))}
          </div>
        </section>
      </div>

      <Gallery stay={stay} open={gallery !== null} start={gallery ?? 0} onClose={() => setGallery(null)} />
      <RateDialog
        stay={stay}
        open={rating}
        onClose={() => setRating(false)}
        onSent={(n) => {
          setRated(n);
          setRating(false);
          notify('Thank you for rating your stay');
        }}
      />
      <BookDialog
        stay={stay}
        open={booking}
        onClose={() => setBooking(false)}
        booking={{ from: search.from, to: search.to, nights, guests, total }}
        onBooked={(d) => notify(`Booking request ${d.ref} sent`)}
      />
    </div>
  );
}
