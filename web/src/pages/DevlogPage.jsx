import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CREATOR_POSTS } from '../data/carbonData.js';

export function DevlogPage() {
  const [activeId, setActiveId] = useState(null);
  const activePost = CREATOR_POSTS.find((p) => p.id === activeId) || null;

  if (activePost) {
    return (
      <>
        <header className="page-header">
          <div className="carbon-container">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginBottom: '1.25rem' }}
              onClick={() => setActiveId(null)}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Devlog Posts</span>
            </button>

            <div className="release-badges">
              <span className="badge">{activePost.tag}</span>
              <span className="badge">{activePost.date}</span>
              <span className="badge">{activePost.author}</span>
            </div>

            <h1 className="page-title" style={{ marginTop: '0.5rem' }}>
              {activePost.title}
            </h1>
            <p className="page-subtitle">{activePost.summary}</p>
          </div>
        </header>

        <article className="carbon-container">
          <div className="devlog-article">
            {activePost.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      <header className="page-header">
        <div className="carbon-container">
          <span className="eyebrow">Creators&apos; Notes</span>
          <h1 className="page-title">Engineering Devlog</h1>
          <p className="page-subtitle">
            Technical notes from the maintainers on signing keys, kernel modules, offline Now Nudge, and standby power debugging.
          </p>
        </div>
      </header>

      <section className="carbon-container">
        <div className="devlog-grid">
          {CREATOR_POSTS.map((post) => (
            <article key={post.id} className="devlog-card">
              <div>
                <div className="release-badges">
                  <span className="badge">{post.tag}</span>
                  <span className="badge">{post.date}</span>
                </div>
                <h2 className="release-name" style={{ marginTop: '0.5rem' }}>
                  {post.title}
                </h2>
                <p
                  style={{
                    margin: '0.65rem 0 0',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {post.summary}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {post.author}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveId(post.id)}
                >
                  <span>Read Post</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
