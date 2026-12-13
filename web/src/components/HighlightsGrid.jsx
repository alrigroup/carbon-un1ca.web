import {
  BatteryCharging,
  Cpu,
  Gauge,
  KeyRound,
  Lock,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { HIGHLIGHTS } from '../data/carbonData.js';

const ICON_MAP = {
  'play-integrity-strong': ShieldCheck,
  'rsa-4096-signing': KeyRound,
  'gorhanhee-kernel-stack': Cpu,
  'display-calibration-120hz': MonitorSmartphone,
  'authentic-fbe-v2': Lock,
  'multilingual-now-nudge': Sparkles,
  'pro-video-4k120': Video,
  'carbon-performance-selector': Gauge,
  'standby-deep-sleep': BatteryCharging,
};

export function HighlightsGrid() {
  return (
    <section className="carbon-section carbon-section-divider" aria-labelledby="highlights-heading">
      <div className="carbon-container">
        <div className="section-header">
          <span className="section-eyebrow">What Actually Changes</span>
          <h2 id="highlights-heading" className="section-title">
            Stock One UI, minus the artificial limits.
          </h2>
          <p className="section-desc">
            UN1CA Carbon doesn&apos;t try to reinvent Android. It starts from standard Samsung firmware, unlocks software-gated features kept for newer models, fixes standby drain bugs, and stays 100% open-source.
          </p>
        </div>

        <div className="bento-grid">
          {HIGHLIGHTS.map((item) => {
            const Icon = ICON_MAP[item.id] || ShieldCheck;
            return (
              <article key={item.id} className="bento-card">
                <div className="bento-card-top">
                  <span className="bento-icon-wrap" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="bento-category">{item.category}</span>
                </div>

                <h3 className="bento-title">{item.title}</h3>
                <span className="bento-metric">{item.metric}</span>
                <p className="bento-summary">{item.summary}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
