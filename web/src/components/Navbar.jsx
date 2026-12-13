import { useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { PRODUCT } from '../data/carbonData.js';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'releases', label: 'Releases' },
  { id: 'devlog', label: 'Devlog' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'install', label: 'Install' },
];

export function Navbar({ isLegalRoute, onNavigateHome }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (e, id) => {
    setMobileOpen(false);
    if (isLegalRoute) {
      e.preventDefault();
      onNavigateHome(`#${id}`);
    }
  };

  return (
    <header className="carbon-nav">
      <div className="carbon-container carbon-nav-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <button
            type="button"
            className="nav-brand"
            aria-label="UN1CA Carbon Home"
            onClick={() => {
              setMobileOpen(false);
              onNavigateHome();
            }}
          >
            <img
              src="/assets/logo_white.png"
              alt="UN1CA Carbon"
              className="nav-logo"
            />
          </button>

          <a
            href="#releases"
            className="nav-version-badge"
            onClick={(e) => handleSectionClick(e, 'releases')}
            title={`Latest release: ${PRODUCT.version}`}
          >
            <span className="live-dot" aria-hidden="true" />
            <span>{PRODUCT.version}</span>
          </a>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => handleSectionClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={PRODUCT.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm btn-desktop-only"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav
        className={`nav-mobile-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="nav-mobile-link"
            onClick={(e) => handleSectionClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={PRODUCT.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-mobile-link"
          onClick={() => setMobileOpen(false)}
        >
          GitHub Repository →
        </a>
      </nav>
    </header>
  );
}
