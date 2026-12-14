import { useCallback, useEffect, useMemo, useState } from 'react';
import Nav from './components/Nav.jsx';
import Home from './components/Home.jsx';
import StayPage from './components/StayPage.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import Preloader from './components/Preloader.jsx';
import useScrollFx from './hooks/useScrollFx.js';
import useStored from './hooks/useStored.js';
import { stays } from './data/site.js';
import { addDays, today } from './lib/util.js';

// Tiny hash router: #/ is the home page, #/stay/<slug> a stay, #/#<id> a home section
const readRoute = () => {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  const [path, anchor] = h.split('#');
  const m = path.match(/^stay\/([\w-]+)/);
  return { page: m ? 'stay' : 'home', slug: m?.[1], anchor: anchor || (!m && path ? path : '') };
};

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [favs, setFavs] = useStored('voyager-favs', []);
  const [search, setSearch] = useState(() => ({
    city: 'All destinations',
    from: addDays(today(), 7),
    to: addDays(today(), 10),
    adults: 2,
    children: 0,
  }));
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);
  const [gone, setGone] = useState(false);
  const onLoaded = useCallback(() => {
    setReady(true);
    setTimeout(() => setGone(true), 1100);
  }, []);
  useScrollFx();

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    // Clicking a link to the section you are already linked to does not fire hashchange: scroll anyway
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#/"]');
      if (a && a.getAttribute('href') === location.hash) {
        const id = readRoute().anchor;
        if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        else scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => {
      removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
    };
  }, []);

  // New page: start at the top, or at the section the link pointed to
  useEffect(() => {
    if (route.anchor) {
      requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      scrollTo({ top: 0 });
    }
  }, [route.page, route.slug, route.anchor]);

  const notify = useCallback((text) => setToast({ text, id: Date.now() }), []);

  const toggleFav = useCallback(
    (slug) => {
      const s = stays.find((x) => x.slug === slug);
      setFavs((f) => {
        const on = !f.includes(slug);
        notify(on ? `${s.name} saved to your favourites` : `${s.name} removed from favourites`);
        return on ? [...f, slug] : f.filter((x) => x !== slug);
      });
    },
    [setFavs, notify],
  );

  const stay = useMemo(() => stays.find((s) => s.slug === route.slug), [route.slug]);
  const shared = { favs, toggleFav, search, setSearch, notify };

  return (
    <>
      {!gone && <Preloader onDone={onLoaded} />}
      <div className="progress" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>
      <Nav page={route.page} favCount={favs.length} />
      <main id="main">
        {route.page === 'stay' && stay ? <StayPage key={stay.slug} stay={stay} {...shared} /> : <Home {...shared} ready={ready} />}
      </main>
      <Footer />
      <Toast toast={toast} onDone={() => setToast(null)} />
    </>
  );
}
