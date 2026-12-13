import {
  ArrowDownToLine,
  Cpu,
  FileText,
  KeyRound,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { PRODUCT } from '../data/carbonData.js';

const TELEMETRY_PILLS = [
  {
    label: 'Platform',
    value: 'One UI 9.0 • Android 17',
    Icon: Layers,
  },
  {
    label: 'Hardware',
    value: 'Galaxy S23 dm1q',
    Icon: Smartphone,
  },
  {
    label: 'Attestation',
    value: 'Play Integrity STRONG',
    Icon: ShieldCheck,
  },
  {
    label: 'Cryptography',
    value: 'RSA-4096 Signed',
    Icon: KeyRound,
  },
  {
    label: 'Kernel Stack',
    value: 'KernelSU-Next + SuSFS',
    Icon: Cpu,
  },
];

export function Hero() {
  return (
    <section id="overview" className="hero-section">
      <div className="hero-ambient-sweep" aria-hidden="true" />

      <div className="carbon-container">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="live-dot" aria-hidden="true" />
              <span>Open-Source Custom ROM • {PRODUCT.version} (IX = One UI 9)</span>
            </div>

            <h1 className="hero-title">
              UN1CA Carbon
              <span className="hero-title-accent">Your build of Samsung One UI, but better.</span>
            </h1>

            <p className="hero-tagline">{PRODUCT.tagline}</p>

            <div className="hero-cta-row">
              <a
                href={PRODUCT.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                <span>Download {PRODUCT.version}</span>
              </a>

              <a href="#releases" className="btn btn-secondary">
                <FileText size={16} aria-hidden="true" />
                <span>Releases &amp; Changelogs</span>
              </a>
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">Current Build: {PRODUCT.version} (IX · One UI 9)</span>
              <span aria-hidden="true">•</span>
              <span className="hero-meta-item">Base {PRODUCT.baseFirmware}</span>
              <span aria-hidden="true">•</span>
              <span className="hero-meta-item">SW REV: A Required</span>
            </div>

            <p className="hero-disclaimer">
              Independent open-source community project. Not affiliated with, endorsed by, or connected to Samsung Electronics in any way.
            </p>
          </div>

          <div className="hero-visual">
            <div className="hero-render-frame">
              <img
                src="/assets/carbon-hero.jpg"
                alt="UN1CA Carbon open-source custom ROM render"
                className="hero-render-img"
              />
              <div className="hero-render-vignette" aria-hidden="true" />
              <div className="hero-render-caption">
                <span>SM-S911B / SM-S9110 (dm1q)</span>
                <span className="hero-render-caption-accent">
                  {PRODUCT.kernel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="telemetry-strip" aria-label="Hardware and security telemetry">
          {TELEMETRY_PILLS.map(({ label, value, Icon }) => (
            <div key={label} className="telemetry-pill">
              <Icon size={17} className="telemetry-icon" aria-hidden="true" />
              <div className="telemetry-text">
                <span className="telemetry-label">{label}</span>
                <span className="telemetry-value">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
