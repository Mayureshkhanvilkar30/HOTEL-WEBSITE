const paths = {
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2.5" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5" /><path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.8c1.8.6 3 2.2 3.4 4.7" /></>,
  play: <path d="M9 7.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L9.9 6.7a.6.6 0 0 0-.9.5Z" fill="currentColor" stroke="none" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  star: <path d="m12 3.6 2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7Z" fill="currentColor" stroke="none" />,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5Z" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
  wifi: <><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.4a9.5 9.5 0 0 1 13 0M8.6 15.7a5 5 0 0 1 6.8 0" /><circle cx="12" cy="19" r="1" fill="currentColor" /></>,
  cup: <><path d="M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z" /><path d="M16 9.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1 1 1 1 2M11.5 3.5c0 1 1 1 1 2M4 21h14" /></>,
  pool: <><path d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" /><path d="M8 14V5.5a2 2 0 0 1 4 0M16 14V5.5a2 2 0 0 0-4 0M8 8h8M8 11.5h8" /></>,
  chef: <><path d="M7 14.5a4 4 0 0 1-.8-7.8 5 5 0 0 1 9.6-1 4 4 0 0 1 1.2 7.8V19H7Z" /><path d="M7 16h10" /></>,
  car: <><path d="M4 16.5V12l2-5h12l2 5v4.5" /><path d="M3 16.5h18v2.5h-3v-2.5M6 19H3M4 12h16" /><circle cx="7.5" cy="14" r=".6" fill="currentColor" /><circle cx="16.5" cy="14" r=".6" fill="currentColor" /></>,
  bell: <><path d="M4 18h16M5.5 18a6.5 6.5 0 0 1 13 0M12 9.5V8M10 6h4" /><path d="M3 21h18" /></>,
  film: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 4v16M16 4v16M4 8h4M4 12h4M4 16h4M16 8h4M16 12h4M16 16h4" /></>,
  award: <><circle cx="12" cy="9" r="5" /><path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7" /></>,
  spa: <><path d="M12 20c-4.5 0-8-3-8-7 2.5 0 5.5 1.5 8 4.5 2.5-3 5.5-4.5 8-4.5 0 4-3.5 7-8 7Z" /><path d="M12 17.5C9.5 15 9.5 9 12 5c2.5 4 2.5 10 0 12.5Z" /></>,
  mountain: <><path d="m3 19 6.5-11 4 6.5 2.5-3.5L21 19Z" /><circle cx="17" cy="6" r="1.8" /></>,
  fire: <path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.8 3.2-5.6 3.9-9.8 2.6 1.6 3.9 4 3.9 6.3 1-.7 1.7-1.8 1.9-3 1.9 1.6 3.3 4 3.3 6.5 0 3.6-2.6 6.2-6.5 6.2Z" />,
  gym: <path d="M3 12h18M6 8v8M3.5 10v4M18 8v8M20.5 10v4" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  right: <path d="m10 7 5 5-5 5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  bed: <><path d="M3 18V7M3 14h18v4M21 14v-2.5a3 3 0 0 0-3-3h-7v5.5" /><circle cx="7" cy="11" r="1.8" /></>,
  bath: <><path d="M4 12h16v2.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM6 12V6a2 2 0 0 1 3.8-.9M7 19.5 6 21M17 19.5l1 1.5" /></>,
  area: <><rect x="4" y="4" width="16" height="16" rx="1.5" /><path d="M4 9h5V4M20 15h-5v5" /></>,
  phone: <path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></>,
  facebook: <path d="M14 8.5V7c0-.8.5-1.3 1.3-1.3H17V3h-2.5A3.8 3.8 0 0 0 10.7 6.8v1.7H8.5v2.9h2.2V21H14v-9.6h2.6l.5-2.9Z" />,
  x: <path d="M5 4h4l10 16h-4ZM19 4l-6 7M5 20l6-7" />,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
};

export default function Icon({ name, size = 20, className = '', label }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {paths[name]}
    </svg>
  );
}
