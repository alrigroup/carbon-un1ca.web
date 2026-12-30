import { useCallback, useEffect, useState } from 'react';
import { CookiePill } from './legal/CookiePill.jsx';
import { LegalView } from './legal/LegalView.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ReleasesPage } from './pages/ReleasesPage.jsx';
import { BugsPage } from './pages/BugsPage.jsx';
import { DevlogPage } from './pages/DevlogPage.jsx';
import { InstallPage } from './pages/InstallPage.jsx';
import { CreditsPage } from './pages/CreditsPage.jsx';

const KNOWN_ROUTES = new Set([
  '/',
  '/releases',
  '/bugs',
  '/devlog',
  '/install',
  '/credits',
  '/legal/terms',
  '/legal/privacy',
  '/legal/cookies',
]);

function normalizePath(pathname) {
  if (!pathname) return '/';
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return KNOWN_ROUTES.has(cleaned) ? cleaned : '/';
}

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('carbon_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function getLegalTab(route) {
  if (route === '/legal/terms') return 'terms';
  if (route === '/legal/privacy') return 'privacy';
  if (route === '/legal/cookies') return 'cookies';
  return null;
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));
  const [theme, setTheme] = useState(getInitialTheme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cookieOpenSignal, setCookieOpenSignal] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('carbon_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [route]);

  const navigate = useCallback((nextPath) => {
    const target = normalizePath(nextPath);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const legalTab = getLegalTab(route);

  const renderPage = () => {
    if (legalTab) {
      return (
        <LegalView
          activeDoc={legalTab}
          onBack={() => navigate('/')}
          onSwitchDoc={(docKey) => navigate(`/legal/${docKey}`)}
        />
      );
    }

    switch (route) {
      case '/releases':
        return <ReleasesPage />;
      case '/bugs':
        return <BugsPage />;
      case '/devlog':
        return <DevlogPage />;
      case '/install':
        return <InstallPage />;
      case '/credits':
        return <CreditsPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="carbon-shell">
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Navbar
        route={route}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />

      <main key={route} className="carbon-main page-enter">
        {renderPage()}
      </main>

      <Footer
        theme={theme}
        onNavigate={navigate}
        onOpenCookies={() => setCookieOpenSignal((n) => n + 1)}
      />

      <CookiePill
        openSignal={cookieOpenSignal}
        onNavigateLegal={(docKey) => navigate(`/legal/${docKey}`)}
      />
    </div>
  );
}
