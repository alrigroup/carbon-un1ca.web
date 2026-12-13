import { useState } from 'react';
import { AlertTriangle, Check, ChevronDown, Copy, Terminal } from 'lucide-react';
import { FAQ, INSTALL_STEPS, PRODUCT } from '../data/carbonData.js';

export function InstallGuide() {
  const [openFaqId, setOpenFaqId] = useState(FAQ[0]?.id || null);
  const [copiedStep, setCopiedStep] = useState(null);

  const handleCopyCommand = async (stepNum, cmd) => {
    if (!cmd) return;
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedStep(stepNum);
      window.setTimeout(() => {
        setCopiedStep((curr) => (curr === stepNum ? null : curr));
      }, 2200);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  return (
    <section id="install" className="carbon-section carbon-section-divider" aria-labelledby="install-heading">
      <div className="carbon-container">
        <div className="section-header">
          <span className="section-eyebrow">Installation &amp; FAQ</span>
          <h2 id="install-heading" className="section-title">
            Clean flashing protocol for Galaxy S23.
          </h2>
          <p className="section-desc">
            Follow the verified installation sequence for {PRODUCT.targetDevice}. Dirty flashing is supported from UN1CA Carbon IX v1.0, v1.1, and v1.2.
          </p>
        </div>

        {/* Prominent Firmware Bit A Callout */}
        <div className="bit-a-callout" role="note" aria-label="Firmware Bit A requirement">
          <AlertTriangle size={20} className="bit-a-icon" aria-hidden="true" />
          <div>
            <h3 className="bit-a-title">
              Mandatory Requirement: {PRODUCT.firmwareBit}
            </h3>
            <p className="bit-a-desc">
              UN1CA Carbon {PRODUCT.version} is built on official Samsung production firmware{' '}
              <strong>{PRODUCT.baseFirmware}</strong> (SW REV: A). Flashing on an older bootloader bit will fail TrustZone verification and refuse to boot. Upgrade to official Bit A stock firmware via Odin before flashing TWRP and UN1CA Carbon.
            </p>
          </div>
        </div>

        <div className="install-grid">
          {/* 5-Step Installation Guide */}
          <div className="steps-list">
            {INSTALL_STEPS.map((item) => {
              const isCopied = copiedStep === item.step;
              return (
                <article key={item.step} className="step-card">
                  <div className="step-num" aria-hidden="true">
                    0{item.step}
                  </div>
                  <div>
                    <h3 className="step-title">{item.title}</h3>
                    <p className="step-details">{item.details}</p>

                    {item.warning && (
                      <div className="step-warning">{item.warning}</div>
                    )}

                    {item.command && (
                      <div className="code-snippet">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0, flex: 1 }}>
                          <Terminal size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden="true" />
                          <code>{item.command}</code>
                        </div>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '0.28rem 0.6rem', fontSize: '0.72rem' }}
                          onClick={() => handleCopyCommand(item.step, item.command)}
                        >
                          {isCopied ? (
                            <>
                              <Check size={12} style={{ color: 'var(--success)' }} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Collapsible FAQ Accordion */}
          <aside className="faq-card" aria-labelledby="faq-heading">
            <h3 id="faq-heading" className="faq-heading">
              Frequently Asked Questions
            </h3>
            <div className="faq-list">
              {FAQ.map((entry) => {
                const isOpen = openFaqId === entry.id;
                return (
                  <div key={entry.id} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : entry.id)}
                    >
                      <span>{entry.question}</span>
                      <ChevronDown
                        size={16}
                        className={`faq-chevron ${isOpen ? 'open' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && <p className="faq-answer">{entry.answer}</p>}
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
