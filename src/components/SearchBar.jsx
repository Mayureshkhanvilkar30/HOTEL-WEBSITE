import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { destinations } from '../data/site.js';
import { addDays, plural, prettyDate, today } from '../lib/util.js';

function DateField({ label, value, min, onChange, id }) {
  const ref = useRef(null);
  const open = () => {
    try {
      ref.current.showPicker();
    } catch {
      ref.current.focus();
    }
  };
  return (
    <div className="sf sf-date" onClick={open}>
      <Icon name="calendar" size={18} className="sf-icon" />
      <label htmlFor={id}>
        <strong>{label}</strong>
        <span>{value ? prettyDate(value) : 'Add date'}</span>
      </label>
      <input ref={ref} id={id} type="date" value={value} min={min} onChange={(e) => e.target.value && onChange(e.target.value)} />
    </div>
  );
}

function Stepper({ label, hint, value, min, max, onChange }) {
  return (
    <div className="stepper">
      <div>
        <strong>{label}</strong>
        <span>{hint}</span>
      </div>
      <div className="stepper-ctl">
        <button type="button" className="round-btn" disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`Fewer ${label.toLowerCase()}`}>
          <Icon name="minus" size={16} />
        </button>
        <output aria-live="polite">{value}</output>
        <button type="button" className="round-btn" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`More ${label.toLowerCase()}`}>
          <Icon name="plus" size={16} />
        </button>
      </div>
    </div>
  );
}

export default function SearchBar({ search, setSearch, onSubmit }) {
  const [guestsOpen, setGuestsOpen] = useState(false);
  const guestRef = useRef(null);
  const set = (patch) => setSearch((s) => ({ ...s, ...patch }));

  useEffect(() => {
    if (!guestsOpen) return;
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !guestRef.current?.contains(e.target))) setGuestsOpen(false);
    };
    addEventListener('pointerdown', close);
    addEventListener('keydown', close);
    return () => {
      removeEventListener('pointerdown', close);
      removeEventListener('keydown', close);
    };
  }, [guestsOpen]);

  const guests = search.adults + search.children;
  const city = search.city === 'All destinations' ? 'Anywhere' : search.city;

  return (
    <form
      className="searchbar"
      id="search"
      onSubmit={(e) => {
        e.preventDefault();
        setGuestsOpen(false);
        onSubmit();
      }}
    >
      <div className="sf sf-where">
        <Icon name="pin" size={18} className="sf-icon" />
        <label htmlFor="sf-city">
          <strong>{city}</strong>
          <span>Choose the destination</span>
        </label>
        <select id="sf-city" value={search.city} onChange={(e) => set({ city: e.target.value })}>
          {destinations.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>
      <DateField
        id="sf-from"
        label="Check in"
        value={search.from}
        min={today()}
        onChange={(from) => set({ from, to: search.to > from ? search.to : addDays(from, 1) })}
      />
      <DateField id="sf-to" label="Check out" value={search.to} min={addDays(search.from, 1)} onChange={(to) => set({ to })} />
      <div className="sf sf-guests" ref={guestRef}>
        <Icon name="users" size={18} className="sf-icon" />
        <button type="button" className="sf-btn" aria-expanded={guestsOpen} onClick={() => setGuestsOpen((o) => !o)}>
          <strong>Guests</strong>
          <span>{guests ? plural(guests, 'guest') : 'Add guests'}</span>
        </button>
        {guestsOpen && (
          <div className="pop">
            <Stepper label="Adults" hint="Age 13 or above" value={search.adults} min={1} max={12} onChange={(adults) => set({ adults })} />
            <Stepper label="Children" hint="Age 2 to 12" value={search.children} min={0} max={8} onChange={(children) => set({ children })} />
            <button type="button" className="btn btn-dark btn-sm" onClick={() => setGuestsOpen(false)}>
              Done
            </button>
          </div>
        )}
      </div>
      <button className="go-btn" type="submit" aria-label="Search stays">
        <Icon name="play" size={22} />
        <span>Search</span>
      </button>
    </form>
  );
}
