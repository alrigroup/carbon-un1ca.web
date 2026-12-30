import { useState } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import { PRODUCT } from '../data/carbonData.js';
import carbonMarkSf from '../assets/carbon-mark-sf.png';

const NAV_ROUTES = [
  { path: '/', label: 'Home' },
  { path: '/releases', label: 'Releases' },
  { path: '/bugs', label: 'Known Bugs' },
  { path: '/devlog', label: 'Devlog' },
  { path: '/install', label: 'Install' },
  { path: '/credits', label: 'Credits' },
];

export function Navbar({ route, theme, onToggleTheme, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (path) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="carbon-nav">
      <div className="carbon-container carbon-nav-inner">
        <div className="nav-brand-group">
          <button
            type="button"
            className="nav-brand brand-lockup"
            aria-label="UN1CA Carbon Home"
            onClick={() => go('/')}
          >
            <img
              src={carbonMarkSf}
              alt=""
              className="brand-mark"
              aria-hidden="true"
            />
            <span className="brand-wordmark">UN1CA Carbon</span>
          </button>

          <button
            type="button"
            className="nav-version-tag"
            onClick={() => go('/releases')}
            title="View releases and changelogs"
          >
            {PRODUCT.version}
          </button>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ROUTES.map((item) => {
            const isActive = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                className={`nav-link${isActive ? ' active' : ''}`}
                onClick={() => go(item.path)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={PRODUCT.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm nav-desktop-cta"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            className="nav-mobile-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="nav-mobile-drawer" aria-label="Mobile navigation">
          {NAV_ROUTES.map((item) => {
            const isActive = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                className={`nav-link${isActive ? ' active' : ''}`}
                style={{ textAlign: 'left', width: '100%' }}
                onClick={() => go(item.path)}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={PRODUCT.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: '0.5rem' }}
          >
            <Github size={15} aria-hidden="true" />
            <span>View on GitHub</span>
          </a>
        </nav>
      )}
    </header>
  );
}
