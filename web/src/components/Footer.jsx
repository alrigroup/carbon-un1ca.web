import { PRODUCT } from '../data/carbonData.js';

export function Footer({ onNavigateLegal, onOpenCookies }) {
  return (
    <footer className="carbon-footer">
      <div className="carbon-container">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="/assets/logo_white.png"
              alt="UN1CA Carbon"
              className="footer-logo"
            />
            <p className="footer-tagline">
              {PRODUCT.name} {PRODUCT.version} ({PRODUCT.series}) — Independent open-source community ROM maintained by {PRODUCT.maintainer} ({PRODUCT.organization}). Licensed under {PRODUCT.license}.
            </p>
          </div>

          <div className="footer-links-row">
            <a href={PRODUCT.repoUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PRODUCT.issuesUrl} target="_blank" rel="noopener noreferrer">
              Issues
            </a>
            <a href={PRODUCT.driveFolderUrl} target="_blank" rel="noopener noreferrer">
              Drive Mirrors
            </a>
            <a href={PRODUCT.discordUrl} target="_blank" rel="noopener noreferrer">
              Discord
            </a>
            <a href={PRODUCT.telegramUrl} target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
            <a href={PRODUCT.xdaUrl} target="_blank" rel="noopener noreferrer">
              XDA
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            Independent open-source project ({new Date().getFullYear()} ALRI Development). Not affiliated with, endorsed by, or connected to Samsung Electronics Co., Ltd. Samsung, Galaxy, and One UI are trademarks of their respective owners.
          </span>

          <div className="alri-footer-legal">
            <button
              type="button"
              className="alri-footer-legal-btn"
              onClick={() => onNavigateLegal('terms')}
            >
              Terms
            </button>
            <button
              type="button"
              className="alri-footer-legal-btn"
              onClick={() => onNavigateLegal('privacy')}
            >
              Privacy
            </button>
            <button
              type="button"
              className="alri-footer-legal-btn"
              onClick={() => onNavigateLegal('cookies')}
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
    </footer>
  );
}
