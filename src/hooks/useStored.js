import { useEffect, useState } from 'react';

// useState that survives a page reload (saved in this browser only)
export default function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: keep it in memory only */
    }
  }, [key, value]);
  return [value, setValue];
}
