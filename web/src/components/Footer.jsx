import { ArrowDownToLine, ArrowUp, ArrowUpRight, Github, ShieldCheck } from 'lucide-react';
import { PRODUCT } from '../data/carbonData.js';

export function Footer({ theme, onNavigate, onOpenCookies }) {
  const alriDevLogo =
    theme === 'light'
      ? 'https://cdn.alrigroup.com/alridev_full-h-black.png'
      : 'https://cdn.alrigroup.com/alridev_full-h-white.png';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="carbon-footer">
      <div className="carbon-container">
        <div className="footer-cta-block">
          <div>
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              Open-Source One UI Mod • {PRODUCT.series}
            </span>
            <h2 className="footer-cta-title">Ready to try the Carbon?</h2>
            <div className="footer-cta-actions" style={{ marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-lg hero-btn-primary"
                onClick={() => onNavigate('/releases')}
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                <span>Browse Releases</span>
              </button>

              <a
                href={PRODUCT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg hero-btn-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>Source on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <button
            type="button"
            className="footer-top-circle"
            aria-label="Back to top"
            title="Back to top"
            onClick={scrollToTop}
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="footer-columns">
          <div>
            <div className="footer-alri-brand">
              <div className="footer-alri-logo-crop">
                <img
                  src={alriDevLogo}
                  alt="ALRI Development"
                  className="footer-alri-logo"
                />
              </div>
              <span className="footer-alri-sub">
                SOFTWARE &amp; ADVANCED SYSTEMS DIVISION
              </span>
            </div>

            <p className="footer-brand-desc">
              UN1CA Carbon is an open-source project developed and maintained by{' '}
              <strong>ALRI Development</strong> together with{' '}
              <strong>ALRI Group</strong> ({PRODUCT.maintainer}). Licensed under{' '}
              {PRODUCT.license}.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.15rem' }}>
              <a
                href="https://alri.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>ALRI Development</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href="https://alrigroup.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>ALRI Group</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-col-list">
              <li>
                <button type="button" className="footer-col-link" onClick={() => onNavigate('/')}>
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-col-link"
                  onClick={() => onNavigate('/releases')}
                >
                  Releases &amp; Changelogs
                </button>
              </li>
              <li>
                <button type="button" className="footer-col-link" onClick={() => onNavigate('/bugs')}>
                  Known Bugs &amp; Feedback
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-col-link"
                  onClick={() => onNavigate('/devlog')}
                >
                  Creators&apos; Devlog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-col-link"
                  onClick={() => onNavigate('/install')}
                >
                  Install &amp; FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-col-link"
                  onClick={() => onNavigate('/credits')}
                >
                  Credits &amp; Contributors
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Repository &amp; Community</h3>
            <ul className="footer-col-list">
              <li>
                <a
                  href={PRODUCT.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  alrigroup/un1ca-carbon
                </a>
              </li>
              <li>
                <a
                  href={PRODUCT.carbonTwrpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  alrigroup/carbon-twrp
                </a>
              </li>
              <li>
                <a
                  href={PRODUCT.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  GitHub Issues
                </a>
              </li>
              <li>
                <a
                  href={PRODUCT.driveFolderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  Google Drive Mirrors
                </a>
              </li>
              <li>
                <a
                  href={PRODUCT.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  Discord Server
                </a>
              </li>
              <li>
                <a
                  href={PRODUCT.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  Telegram ({PRODUCT.maintainer})
                </a>
              </li>
              <li>
                <a
                  href={PRODUCT.xdaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-col-link"
                >
                  XDA Developers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Governance &amp; Legal</h3>
            <div className="footer-gov-card">
              <div className="footer-gov-head">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Open-Source Notice</span>
              </div>
              <p className="footer-gov-body">
                Independent open-source project maintained by ALRI Development &amp; ALRI Group. Not affiliated with, endorsed by, or connected to Samsung Electronics Co., Ltd.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} ALRI Development · ALRI Group. All rights reserved.
          </span>

          <div className="footer-bottom-right">
            <div className="alri-footer-legal">
              <button
                type="button"
                className="alri-footer-legal-btn"
                onClick={() => onNavigate('/legal/terms')}
              >
                Terms
              </button>
              <button
                type="button"
                className="alri-footer-legal-btn"
                onClick={() => onNavigate('/legal/privacy')}
              >
                Privacy
              </button>
              <button
                type="button"
                className="alri-footer-legal-btn"
                onClick={() => onNavigate('/legal/cookies')}
              >
                Cookies
              </button>
              <button
                type="button"
                className="alri-footer-legal-btn"
                onClick={onOpenCookies}
              >
                Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
