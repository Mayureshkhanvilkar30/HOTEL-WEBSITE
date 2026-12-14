export const rupees = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

const pad = (n) => String(n).padStart(2, '0');

// yyyy-mm-dd in local time, for <input type="date">
export const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const addDays = (iso, days) => {
  const d = iso ? new Date(iso + 'T00:00') : new Date();
  d.setDate(d.getDate() + days);
  return isoDate(d);
};

export const today = () => isoDate(new Date());

export const nightsBetween = (from, to) => {
  if (!from || !to) return 0;
  const ms = new Date(to + 'T00:00') - new Date(from + 'T00:00');
  return Math.max(0, Math.round(ms / 86400000));
};

export const prettyDate = (iso) =>
  iso ? new Date(iso + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
