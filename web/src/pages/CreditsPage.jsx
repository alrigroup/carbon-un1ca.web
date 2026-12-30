import { ArrowUpRight, Heart } from 'lucide-react';
import { CREDITS_GROUPS, PRODUCT } from '../data/carbonData.js';

export function CreditsPage() {
  return (
    <>
      <header className="page-header">
        <div className="carbon-container">
          <span className="eyebrow">Attribution &amp; Thanks</span>
          <h1 className="page-title">Credits &amp; Contributors</h1>
          <p className="page-subtitle">
            UN1CA Carbon is commanded and owned by <strong>@alexsanderalri</strong> and built together with the entire <strong>ALRI Development</strong> team, upstream maintainers, and community contributors.
          </p>
        </div>
      </header>

      {CREDITS_GROUPS.map((group) => (
        <section
          key={group.id}
          className="carbon-container"
          style={{ paddingTop: '2.5rem' }}
          aria-labelledby={`credits-${group.id}`}
        >
          <span className="eyebrow">{group.eyebrow}</span>
          <h2
            id={`credits-${group.id}`}
            className="section-heading"
            style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}
          >
            {group.title}
          </h2>
          <p
            style={{
              margin: '0 0 1.4rem',
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
              maxWidth: '48rem',
            }}
          >
            {group.description}
          </p>

          <div className="devlog-grid" style={{ paddingBottom: '0.5rem' }}>
            {group.members.map((member) => (
              <article key={member.name} className="devlog-card">
                <div>
                  <div className="release-badges">
                    <span className={`badge${member.primary ? ' badge-solid' : ''}`}>
                      {member.tag}
                    </span>
                    <span className="badge">{member.role}</span>
                  </div>
                  <h3 className="release-name" style={{ marginTop: '0.5rem' }}>
                    {member.name}
                  </h3>
                  <p
                    style={{
                      margin: '0.65rem 0 0',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                    }}
                  >
                    {member.contribution}
                  </p>
                </div>

                {member.url && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <a
                      href={member.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>{member.urlLabel || 'View Link'}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="carbon-container" style={{ paddingTop: '2.75rem', paddingBottom: '4rem' }}>
        <div
          className="release-card"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ maxWidth: '42rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}>
              <Heart size={15} aria-hidden="true" />
              <span>Missing a credit or want to update your attribution?</span>
            </div>
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Open an issue on GitHub with your handle, link, and contribution so we can keep this page accurate as UN1CA Carbon grows.
            </p>
          </div>
          <a
            href={PRODUCT.issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <span>Open GitHub Issue</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
