import { useState } from 'react';
import { AlertTriangle, Check, ChevronDown, Copy } from 'lucide-react';
import { FAQ, INSTALL_STEPS, PRODUCT } from '../data/carbonData.js';

export function InstallPage() {
  const [copiedCmd, setCopiedCmd] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const copyCommand = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCmd(id);
      setTimeout(() => setCopiedCmd((c) => (c === id ? '' : c)), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <header className="page-header">
        <div className="carbon-container">
          <span className="eyebrow">Flashing &amp; Verification</span>
          <h1 className="page-title">Installation Guide &amp; FAQ</h1>
          <p className="page-subtitle">
            Step-by-step instructions for {PRODUCT.targetDevice}. Dirty flashing is supported from UN1CA Carbon IX v1.0, v1.1, v1.2, and v1.2.1.
          </p>
        </div>
      </header>

      <section className="carbon-container">
        <div className="warning-banner" role="alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
            <AlertTriangle size={17} aria-hidden="true" />
            <span>Mandatory Requirement: {PRODUCT.firmwareBit}</span>
          </div>
          <p style={{ margin: '0.45rem 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            UN1CA Carbon {PRODUCT.version} ({PRODUCT.series}) is built on Samsung firmware{' '}
            <strong>{PRODUCT.baseFirmware}</strong> (SW REV: A). Flashing on an older bootloader bit fails TrustZone checks. Update to official Bit A firmware via Odin first.
          </p>
        </div>

        <div className="install-steps">
          {INSTALL_STEPS.map((item) => (
            <article key={item.step} className="install-step-card">
              <div className="release-badges" style={{ marginBottom: '0.35rem' }}>
                <span className="badge badge-solid">Step 0{item.step}</span>
              </div>
              <h2 className="release-name" style={{ fontSize: '1.08rem' }}>
                {item.title}
              </h2>
              <p
                style={{
                  margin: '0.45rem 0 0',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {item.details || item.description}
              </p>

              {item.command && (
                <div className="code-block">
                  <code>{item.command}</code>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => copyCommand(item.step, item.command)}
                  >
                    {copiedCmd === item.step ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        <h2 className="section-heading" style={{ fontSize: '1.6rem', marginBottom: '1.25rem' }}>
          Frequently Asked Questions
        </h2>

        <div className="faq-list">
          {FAQ.map((entry, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={entry.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{entry.question}</span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.18s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {isOpen && <div className="faq-answer">{entry.answer}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
