import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Check,
  Cpu,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { FALLBACK_RELEASES, PRODUCT } from '../data/carbonData.js';
import carbonMarkSf from '../assets/carbon-mark-sf.png';
import carbonMarkCf from '../assets/carbon-mark-cf.jpg';
import screenLock from '../assets/screen-lock.jpg';
import screenHome from '../assets/screen-home.jpg';

const PERF_PROFILES = {
  light: {
    label: 'Light',
    cpu: 'Cortex-X3 capped @ 2.84 GHz · Efficiency bias',
    gpu: 'Adreno 740 @ 448 MHz (undervolted)',
    target: 'Max battery life · 0.5%/hr deep sleep',
  },
  normal: {
    label: 'Normal',
    cpu: 'Cortex-X3 @ 3.36 GHz · Balanced WALT pacing',
    gpu: 'Adreno 740 @ 680 MHz · 120Hz adaptive',
    target: 'Daily driver · 5ms Skia Vulkan UI latency',
  },
  performance: {
    label: 'Performance',
    cpu: 'Cortex-X3 floor boosted · Zero throttle bias',
    gpu: 'Adreno 740 @ 719 MHz · 8 GB ZSTD ZRAM active',
    target: 'Sustained gaming & 4K 120fps Pro Video',
  },
};

const NUDGE_SAMPLES = {
  EN: {
    msg: 'Hey, did you flash the v1.3 build yet?',
    replies: ['Already running it 🔥', 'Verifying SHA-256 now', 'Zero drain overnight'],
  },
  PT: {
    msg: 'E aí, já testou a bateria na v1.3?',
    replies: ['Já tô usando 🔥', 'Bateria absurda em standby', 'Vou baixar agora'],
  },
  ES: {
    msg: '¿Cómo va la cámara 4K 120fps en la ROM?',
    replies: ['Súper fluida 🔥', 'Probando el modo LOG', 'Sin cierres forzados'],
  },
  JA: {
    msg: 'v1.3のビルドは入れましたか？',
    replies: ['もう入れたよ 🔥', '待機電力が最高', '今確認してる'],
  },
  DE: {
    msg: 'Läuft Play Integrity Strong noch sauber?',
    replies: ['Alles grün ✅', 'Banking-Apps laufen', 'Kein Root erkannt'],
  },
};

const INTEGRITY_CHECKS = [
  { key: 'MEETS_BASIC_INTEGRITY', status: 'PASS' },
  { key: 'MEETS_DEVICE_INTEGRITY', status: 'PASS' },
  { key: 'MEETS_STRONG_INTEGRITY', status: 'PASS' },
  { key: 'Partition Signing', status: 'RSA-4096 Private Keys' },
  { key: 'Storage Encryption', status: 'Authentic FBE v2 (UFS 4.0)' },
  { key: 'Native & Duck Detector', status: '0 Detections (SuSFS v2.3.0)' },
];

const COMPARISON_ROWS = [
  {
    feature: 'Software-Gated Features',
    stock: 'Locked to newer Galaxy releases via CSC/model checks',
    carbon: 'Unlocked natively (Now Nudge 10-lang, 4K120 Pro Video, LOG Video, Performance Selector)',
  },
  {
    feature: 'Signing & Integrity',
    stock: 'Locked bootloader only; breaks once rooted/modified',
    carbon: 'Private RSA-4096 signing + KernelSU-Next/SuSFS passing Play Integrity STRONG',
  },
  {
    feature: 'Standby Drain',
    stock: 'Carrier IMS alarms & background telemetry polling',
    carbon: '0.5%–0.8%/hr deep sleep with IMS retry throttle & telemetry bloat removed',
  },
  {
    feature: 'Storage Encryption',
    stock: 'FBE v2 (stock)',
    carbon: 'Authentic FBE v2 preserved + Carbon TWRP on-demand non-destructive decrypt (zero DFE hacks)',
  },
  {
    feature: 'Source & Transparency',
    stock: 'Closed binary blobs & opaque updates',
    carbon: '100% open-source build tree, public GitHub issues, and verifiable SHA-256 checksums',
  },
];

export function HomePage({ onNavigate }) {
  const [heroOffset, setHeroOffset] = useState(0);
  const [kineticDeg, setKineticDeg] = useState(0);
  const [kineticY, setKineticY] = useState(0);
  const [perfMode, setPerfMode] = useState('normal');
  const [nudgeLang, setNudgeLang] = useState('EN');
  const kineticSectionRef = useRef(null);

  const latestRelease = FALLBACK_RELEASES[0];
  const activeProfile = PERF_PROFILES[perfMode];
  const activeNudge = NUDGE_SAMPLES[nudgeLang];

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(300, Math.max(0, window.scrollY));
      setHeroOffset(y * 0.08);

      const el = kineticSectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.min(1, Math.max(-1, (vh * 0.5 - rect.top) / vh));
        setKineticDeg(progress * 4.5);
        setKineticY(progress * -14);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* 1. Dual-Phone Carbon Hero Showcase */}
      <section className="hero-showcase">
        {/* Full-Hero Seamless Carbon Honeycomb Mesh + Diagonal Light Reflection */}
        <svg
          className="hero-hex-full"
          viewBox="0 0 1200 640"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="carbon-hex-base"
              width="60"
              height="103.923"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 30 0 L 60 17.3205 L 60 51.9615 L 30 69.282 L 0 51.9615 L 0 17.3205 Z M 30 69.282 L 30 103.923"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>

            <pattern
              id="carbon-hex-glow"
              width="60"
              height="103.923"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 30 0 L 60 17.3205 L 60 51.9615 L 30 69.282 L 0 51.9615 L 0 17.3205 Z M 30 69.282 L 30 103.923"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </pattern>

            <linearGradient id="hex-sweep-grad" x1="0%" y1="0%" x2="100%" y2="25%">
              <stop offset="0%" stopColor="black" />
              <stop offset="35%" stopColor="black" />
              <stop offset="50%" stopColor="white" />
              <stop offset="65%" stopColor="black" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>

            <mask id="hex-sweep-mask">
              <rect width="1200" height="640" fill="black" />
              <g className="hex-sheen-beam">
                <rect
                  x="-300"
                  y="-100"
                  width="900"
                  height="840"
                  fill="url(#hex-sweep-grad)"
                />
              </g>
            </mask>
          </defs>

          <rect
            className="hex-fabric-base"
            width="1200"
            height="640"
            fill="url(#carbon-hex-base)"
          />
          <rect
            className="hex-fabric-sheen"
            width="1200"
            height="640"
            fill="url(#carbon-hex-glow)"
            mask="url(#hex-sweep-mask)"
          />
        </svg>

        <div className="carbon-container">
          <div className="hero-showcase-grid">
            {/* Left: Official Lockup + Honest Open-Source Copy + Polished CTAs */}
            <div className="hero-showcase-left">
              <div className="hero-brand-lockup">
                <img
                  src={carbonMarkSf}
                  alt="UN1CA Carbon emblem"
                  className="brand-mark hero-brand-mark"
                />
                <h1 className="hero-wordmark-stack">
                  <span className="hero-wordmark-top">UN1CA</span>
                  <span className="hero-wordmark-bottom">CARBON</span>
                </h1>
              </div>

              <p className="hero-copy" style={{ marginTop: '1.65rem' }}>
                An open-source alternative enhancing Samsung One UI—bringing software optimizations and unlocking exclusive features from newer Galaxy models for older devices.
              </p>

              <div className="hero-actions">
                {PRODUCT.driveUrl.startsWith('#PREENCHER') ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-lg hero-btn-primary"
                    onClick={() => onNavigate('/releases')}
                  >
                    <span>Download {PRODUCT.version} (Draft)</span>
                    <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href={PRODUCT.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg hero-btn-primary"
                  >
                    <span>Download ROM</span>
                    <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  className="btn btn-secondary btn-lg hero-btn-secondary"
                  onClick={() => onNavigate('/releases')}
                >
                  <span>View Releases</span>
                </button>
              </div>

              <p className="hero-disclaimer">
                Independent open-source project. Not affiliated with Samsung Electronics Co., Ltd.
              </p>
            </div>

            {/* Right: Dual Galaxy S23 Frames + Orbital Ring + 4 Floating Callouts */}
            <div className="hero-phones-stage">
              <div className="hero-phones-canvas">
                <svg
                  className="hero-orbit-svg"
                  viewBox="0 0 600 520"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="310"
                    cy="280"
                    rx="240"
                    ry="88"
                    transform="rotate(-18 310 280)"
                    stroke="currentColor"
                    strokeOpacity="0.24"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="310"
                    cy="280"
                    rx="242"
                    ry="90"
                    transform="rotate(-18 310 280)"
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeWidth="6"
                  />
                  {/* Minimal 4-point geometric stars */}
                  <path
                    className="hero-orbit-sparkle"
                    d="M275 88 L280 100 L292 105 L280 110 L275 122 L270 110 L258 105 L270 100 Z"
                    fill="currentColor"
                    style={{ animationDelay: '0s' }}
                  />
                  <path
                    className="hero-orbit-sparkle"
                    d="M118 310 L121 317 L128 320 L121 323 L118 330 L115 323 L108 320 L115 317 Z"
                    fill="currentColor"
                    style={{ animationDelay: '1.5s' }}
                  />
                  <path
                    className="hero-orbit-sparkle"
                    d="M525 295 L528 302 L535 305 L528 308 L525 315 L522 308 L515 305 L522 302 Z"
                    fill="currentColor"
                    style={{ animationDelay: '3s' }}
                  />
                  <circle cx="536" cy="212" r="2.5" fill="currentColor" fillOpacity="0.45" />
                  <circle cx="104" cy="368" r="2" fill="currentColor" fillOpacity="0.45" />
                </svg>

                {/* Back Phone: Lock Screen */}
                <div
                  className="phone-parallax-wrap phone-back"
                  style={{ transform: `translateY(${heroOffset * 0.45}px)` }}
                >
                  <div className="phone-anim-back">
                    <div className="phone-frame">
                      <span className="phone-hw-vol" aria-hidden="true" />
                      <span className="phone-hw-power" aria-hidden="true" />
                      <div className="phone-bezel">
                        <span className="phone-earpiece" aria-hidden="true" />
                        <div className="phone-screen">
                          <span className="phone-punchhole" aria-hidden="true" />
                          <span className="phone-glass-glare" aria-hidden="true" />
                          <img
                            src={screenLock}
                            alt="UN1CA Carbon lock screen running on Galaxy S23"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Front Phone: Home Screen */}
                <div
                  className="phone-parallax-wrap phone-front"
                  style={{ transform: `translateY(${heroOffset * -0.35}px)` }}
                >
                  <div className="phone-anim-front">
                    <div className="phone-frame">
                      <span className="phone-hw-vol" aria-hidden="true" />
                      <span className="phone-hw-power" aria-hidden="true" />
                      <div className="phone-bezel">
                        <span className="phone-earpiece" aria-hidden="true" />
                        <div className="phone-screen">
                          <span className="phone-punchhole" aria-hidden="true" />
                          <span className="phone-glass-glare" aria-hidden="true" />
                          <img
                            src={screenHome}
                            alt="UN1CA Carbon home screen running on Galaxy S23"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Floating Callout Badges */}
              <div className="hero-badges-layer">
                <div
                  className="badge-parallax-wrap badge-pos-tl"
                  style={{
                    transform: `rotate(-6deg) translateY(${heroOffset * -0.25}px)`,
                  }}
                >
                  <div className="hero-float-badge" style={{ animationDelay: '0.15s, 0.9s' }}>
                    <span className="hero-float-icon" aria-hidden="true">
                      <Lock size={14} />
                    </span>
                    <span className="hero-float-text">
                      <span>Clean Root</span>
                      <span className="hero-float-sub">Detection</span>
                    </span>
                  </div>
                </div>

                <div
                  className="badge-parallax-wrap badge-pos-bl"
                  style={{
                    transform: `rotate(-5deg) translateY(${heroOffset * 0.25}px)`,
                  }}
                >
                  <div className="hero-float-badge" style={{ animationDelay: '0.25s, 2.1s' }}>
                    <span className="hero-float-icon" aria-hidden="true">
                      <ShieldCheck size={14} />
                    </span>
                    <span className="hero-float-text">
                      <span>Play Integrity</span>
                      <span className="hero-float-sub">Working (Strong)</span>
                    </span>
                  </div>
                </div>

                <div
                  className="badge-parallax-wrap badge-pos-tr"
                  style={{
                    transform: `rotate(5deg) translateY(${heroOffset * -0.2}px)`,
                  }}
                >
                  <div className="hero-float-badge" style={{ animationDelay: '0.2s, 1.4s' }}>
                    <span className="hero-float-icon" aria-hidden="true">
                      <Cpu size={14} />
                    </span>
                    <span className="hero-float-text">
                      <span>GoRhanHee</span>
                      <span className="hero-float-sub">Kernel 5.15.220</span>
                    </span>
                  </div>
                </div>

                <div
                  className="badge-parallax-wrap badge-pos-br"
                  style={{
                    transform: `rotate(6deg) translateY(${heroOffset * 0.3}px)`,
                  }}
                >
                  <div className="hero-float-badge" style={{ animationDelay: '0.32s, 2.8s' }}>
                    <span className="hero-float-icon" aria-hidden="true">
                      <BatteryCharging size={14} />
                    </span>
                    <span className="hero-float-text">
                      <span>Battery</span>
                      <span className="hero-float-sub">Optimized</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Immediate Latest Release & Changelog Band (LineageOS flow) */}
      <section className="changelog-band" aria-labelledby="latest-changelog-heading">
        <div className="carbon-container">
          <div className="changelog-band-grid">
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>
                Latest Release • {latestRelease.tag}
              </span>
              <h2 id="latest-changelog-heading" className="changelog-band-title">
                {latestRelease.name}
              </h2>
              <ul className="changelog-band-bullets">
                {latestRelease.highlights.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="changelog-band-side">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
                <img
                  src={carbonMarkCf}
                  alt="UN1CA Carbon ROM icon"
                  className="rom-app-icon"
                />
                <div className="release-badges" style={{ marginBottom: 0 }}>
                  <span className="badge badge-solid">{PRODUCT.version}</span>
                  <span className="badge">{latestRelease.size}</span>
                  <span className="badge">SW REV: A</span>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Synced directly from GitHub Releases with SHA-256 verification and live Known Bugs tracking.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onNavigate('/releases')}
                >
                  <span>Full Changelog</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate('/bugs')}
                >
                  <span>Known Bugs</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive ROM Features ("Unlocked One UI") */}
      <section className="feature-band" aria-labelledby="tweaks-heading">
        <div className="carbon-container">
          <div className="feature-split">
            <div>
              <span className="eyebrow">Unlocked Features</span>
              <h2 id="tweaks-heading" className="section-heading">
                Individuality &amp; features Samsung kept locked.
              </h2>
              <p className="section-lead">
                UN1CA Carbon does not reinvent One UI—it unlocks the software-gated features reserved for newer models and lets you tune how your phone behaves right from Settings.
              </p>
              <ul className="story-stage-list" style={{ marginTop: '1.25rem' }}>
                <li>Native Light, Normal &amp; Performance selector in Samsung Settings.</li>
                <li>Offline multilingual Now Nudge across 10 languages with zero LLM crashes.</li>
                <li>Pro Video 4K 120 FPS, LOG Video toggle, and continuous background music.</li>
              </ul>
            </div>

            <div className="interactive-phone-card" aria-label="Interactive Carbon Settings preview">
              <div className="phone-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <img
                    src={carbonMarkCf}
                    alt=""
                    className="rom-app-icon"
                    aria-hidden="true"
                  />
                  <h3 className="phone-card-title">Carbon Performance Selector</h3>
                </div>
                <span className="badge">Interactive Demo</span>
              </div>

              <div className="phone-mode-pills" role="group" aria-label="Select performance mode">
                {Object.entries(PERF_PROFILES).map(([key, prof]) => (
                  <button
                    key={key}
                    type="button"
                    className={`mode-pill-btn${perfMode === key ? ' active' : ''}`}
                    onClick={() => setPerfMode(key)}
                  >
                    {prof.label}
                  </button>
                ))}
              </div>

              <div className="mode-readout">
                <div>CPU: {activeProfile.cpu}</div>
                <div style={{ marginTop: '0.25rem' }}>GPU: {activeProfile.gpu}</div>
                <div style={{ marginTop: '0.25rem', color: 'var(--text-main)' }}>
                  Target: {activeProfile.target}
                </div>
              </div>

              <div className="nudge-preview-box">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <strong style={{ fontSize: '0.9rem' }}>Offline Now Nudge (10 Languages)</strong>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    0 KB LLM overhead
                  </span>
                </div>

                <div className="nudge-lang-row" role="group" aria-label="Select Now Nudge language">
                  {Object.keys(NUDGE_SAMPLES).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      className={`nudge-lang-btn${nudgeLang === lang ? ' active' : ''}`}
                      onClick={() => setNudgeLang(lang)}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <p style={{ margin: '0.75rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  “{activeNudge.msg}”
                </p>

                <div className="nudge-chips-row">
                  {activeNudge.replies.map((reply) => (
                    <span key={reply} className="nudge-chip">
                      {reply}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Security & Integrity (Alternating Band) */}
      <section className="feature-band-alt" aria-labelledby="security-heading">
        <div className="carbon-container">
          <div className="feature-split">
            <div className="integrity-card">
              <div className="phone-card-header" style={{ paddingBottom: '0.85rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={17} aria-hidden="true" />
                  <h3 className="phone-card-title">Attestation &amp; Signing Status</h3>
                </div>
                <span className="badge badge-open">Verified</span>
              </div>

              {INTEGRITY_CHECKS.map((item) => (
                <div key={item.key} className="integrity-row">
                  <span className="integrity-key">{item.key}</span>
                  <span className="badge badge-open">
                    <Check size={11} aria-hidden="true" />
                    <span>{item.status}</span>
                  </span>
                </div>
              ))}
            </div>

            <div>
              <span className="eyebrow">Security &amp; Privacy</span>
              <h2 id="security-heading" className="section-heading">
                Private keys, real encryption, zero test-keys.
              </h2>
              <p className="section-lead">
                Public AOSP test-keys trip banking apps immediately. UN1CA Carbon is signed with private RSA-4096 keys, preserves genuine Samsung FBE v2 hardware encryption, and pairs KernelSU-Next with SuSFS v2.3.0 so daily apps actually work.
              </p>
              <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onNavigate('/devlog')}
                >
                  <span>Read Signing Architecture Devlog</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <a
                  href={PRODUCT.carbonTwrpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Carbon TWRP on GitHub</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Longevity & Honest Comparison (Scroll-Driven Kinetic Card + Table) */}
      <section
        ref={kineticSectionRef}
        className="feature-band"
        aria-labelledby="compare-heading"
      >
        <div className="carbon-container">
          <div className="feature-split" style={{ marginBottom: '3.5rem' }}>
            <div>
              <span className="eyebrow">Longevity &amp; Standby</span>
              <h2 id="compare-heading" className="section-heading">
                Built to outlast artificial software cutoffs.
              </h2>
              <p className="section-lead">
                By silencing 200+ hourly European carrier IMS wake loops and removing background SDHMS sensor polling, overnight idle drain drops to 0.5%–0.8%/hr while keeping your S23 on modern One UI 9.
              </p>
            </div>

            <div
              className="scroll-kinetic-stage"
              style={{
                transform: `translateY(${kineticY}px) rotate(${kineticDeg}deg)`,
              }}
            >
              <div className="phone-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <img
                    src={carbonMarkSf}
                    alt=""
                    className="kinetic-emblem"
                    aria-hidden="true"
                  />
                  <h3 className="phone-card-title">Overnight Standby Telemetry</h3>
                </div>
                <span className="badge">dm1q · GZL3</span>
              </div>
              <div className="integrity-row">
                <span className="integrity-key">Idle Screen-Off Drain</span>
                <span className="badge badge-solid">0.5% – 0.8% / hr</span>
              </div>
              <div className="integrity-row">
                <span className="integrity-key">Carrier IMS Wake Alarms</span>
                <span className="badge">Throttled (was 200+/hr)</span>
              </div>
              <div className="integrity-row">
                <span className="integrity-key">Kernel &amp; Scheduler</span>
                <span className="badge">GoRhanHee 5.15.220 · WALT</span>
              </div>
            </div>
          </div>

          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Stock Samsung One UI</th>
                  <th>UN1CA Carbon ({PRODUCT.version})</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="compare-feature-col">{row.feature}</td>
                    <td className="compare-stock-col">{row.stock}</td>
                    <td className="compare-carbon-col">{row.carbon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Explore All Pages */}
      <section className="feature-band-alt" aria-labelledby="explore-heading">
        <div className="carbon-container">
          <span className="eyebrow">Open-Source Ecosystem</span>
          <h2 id="explore-heading" className="section-heading">
            Everything in its own page.
          </h2>

          <div className="explore-grid">
            <button type="button" className="explore-card" onClick={() => onNavigate('/releases')}>
              <div>
                <h3 className="explore-card-title">Live Releases</h3>
                <p className="explore-card-desc">
                  GitHub Releases sync, downloadable artifacts, SHA-256 checksums, and full changelogs.
                </p>
              </div>
              <div className="explore-card-foot">
                <span>/releases</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </button>

            <button type="button" className="explore-card" onClick={() => onNavigate('/bugs')}>
              <div>
                <h3 className="explore-card-title">Known Bugs &amp; Issues</h3>
                <p className="explore-card-desc">
                  Live GitHub Issues with developer notes, comment threads, and bug/feature submission.
                </p>
              </div>
              <div className="explore-card-foot">
                <span>/bugs</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </button>

            <button type="button" className="explore-card" onClick={() => onNavigate('/devlog')}>
              <div>
                <h3 className="explore-card-title">Creators&apos; Devlog</h3>
                <p className="explore-card-desc">
                  Deep dives on RSA-4096 keys, GoRhanHee kernel modules, Now Nudge, and wakelocks.
                </p>
              </div>
              <div className="explore-card-foot">
                <span>/devlog</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </button>

            <button type="button" className="explore-card" onClick={() => onNavigate('/install')}>
              <div>
                <h3 className="explore-card-title">Install &amp; FAQ</h3>
                <p className="explore-card-desc">
                  Firmware Bit A warning, TWRP flashing guide, SHA-256 verification, and common questions.
                </p>
              </div>
              <div className="explore-card-foot">
                <span>/install</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </button>

            <button type="button" className="explore-card" onClick={() => onNavigate('/credits')}>
              <div>
                <h3 className="explore-card-title">Credits &amp; Team</h3>
                <p className="explore-card-desc">
                  Project leadership, ALRI Development team, HDR/audio/recovery contributors, and upstream bases.
                </p>
              </div>
              <div className="explore-card-foot">
                <span>/credits</span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
