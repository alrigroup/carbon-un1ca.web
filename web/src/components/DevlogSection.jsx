import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CREATOR_POSTS } from '../data/carbonData.js';

export function DevlogSection() {
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    if (!activePost) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePost(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePost]);

  return (
    <section id="devlog" className="carbon-section carbon-section-divider" aria-labelledby="devlog-heading">
      <div className="carbon-container">
        <div className="section-header">
          <span className="section-eyebrow">Engineering Devlog</span>
          <h2 id="devlog-heading" className="section-title">
            Notes from the maintainers.
          </h2>
          <p className="section-desc">
            Deep dives into RSA-4096 signing, GoRhanHee kernel stealth, deterministic offline intelligence, and real-world standby telemetry on Galaxy S23.
          </p>
        </div>

        <div className="devlog-grid">
          {CREATOR_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              className="devlog-card"
              onClick={() => setActivePost(post)}
            >
              <div>
                <div className="devlog-meta">
                  <span className="devlog-tag">{post.tag}</span>
                  <span className="devlog-date">{post.date}</span>
                </div>
                <h3 className="devlog-title">{post.title}</h3>
                <p className="devlog-summary">{post.summary}</p>
              </div>

              <div className="devlog-foot">
                <span className="devlog-author">{post.author}</span>
                <span className="devlog-read-cta">
                  <span>Read Note</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          className="carbon-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActivePost(null);
            }
          }}
        >
          <article
            className="carbon-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="devlog-modal-title"
          >
            <div className="modal-header">
              <div className="devlog-meta">
                <span className="devlog-tag">{activePost.tag}</span>
                <span className="devlog-date">{activePost.date}</span>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close engineering note"
                onClick={() => setActivePost(null)}
              >
                <X size={17} />
              </button>
            </div>

            <h3 id="devlog-modal-title" className="modal-title">
              {activePost.title}
            </h3>

            <div className="modal-author-row">
              <span>{activePost.author}</span>
              <span aria-hidden="true">•</span>
              <span>{activePost.role}</span>
            </div>

            <div className="modal-body">
              {activePost.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
