import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { HighlightsGrid } from './components/HighlightsGrid.jsx';
import { ReleasesHub } from './components/ReleasesHub.jsx';
import { DevlogSection } from './components/DevlogSection.jsx';
import { FeedbackHub } from './components/FeedbackHub.jsx';
import { InstallGuide } from './components/InstallGuide.jsx';
import { Footer } from './components/Footer.jsx';
import { LegalView } from './legal/LegalView.jsx';
import { CookiePill } from './legal/CookiePill.jsx';

function parseLegalRoute(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '');
  if (clean === '/legal/terms') return 'terms';
  if (clean === '/legal/privacy') return 'privacy';
  if (clean === '/legal/cookies') return 'cookies';
  return null;
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [cookieSignal, setCookieSignal] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextPath) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback(
    (hash = '') => {
      if (typeof window === 'undefined') return;
      const targetUrl = hash ? `/${hash}` : '/';
      window.history.pushState({}, '', targetUrl);
      setPathname('/');

      if (hash) {
        const id = hash.replace(/^#/, '');
        window.requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const handleNavigateLegal = useCallback(
    (docKey) => {
      navigate(`/legal/${docKey}`);
    },
    [navigate]
  );

  const legalDocKey = parseLegalRoute(pathname);

  return (
    <div className="carbon-app">
      <Navbar
        isLegalRoute={Boolean(legalDocKey)}
        onNavigateHome={handleNavigateHome}
      />

      {legalDocKey ? (
        <LegalView docKey={legalDocKey} lang="en" onNavigate={navigate} />
      ) : (
        <main>
          <Hero />
          <HighlightsGrid />
          <ReleasesHub />
          <DevlogSection />
          <FeedbackHub />
          <InstallGuide />
        </main>
      )}

      <Footer
        onNavigateLegal={handleNavigateLegal}
        onOpenCookies={() => setCookieSignal((n) => n + 1)}
      />

      <CookiePill lang="en" forceOpenSignal={cookieSignal} />
    </div>
  );
}
