import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  ShieldCheck,
} from 'lucide-react';
import { FALLBACK_RELEASES, PRODUCT } from '../data/carbonData.js';

const RELEASES_API = 'https://api.github.com/repos/alrigroup/un1ca-carbon/releases?per_page=6';

function formatReleaseDate(iso) {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function mergeReleases(remoteList, fallbackList) {
  const byTag = new Map();
  fallbackList.forEach((rel) => {
    byTag.set(rel.tag.toLowerCase(), rel);
  });

  const merged = [];
  const seen = new Set();

  if (Array.isArray(remoteList)) {
    remoteList.forEach((gh) => {
      if (!gh || gh.draft) return;
      const tag = String(gh.tag_name || '').trim();
      if (!tag) return;
      const key = tag.toLowerCase();
      seen.add(key);

      const local = byTag.get(key);
      if (local) {
        merged.push({
          ...local,
          publishedAt: gh.published_at || local.publishedAt,
          releaseUrl: gh.html_url || local.releaseUrl,
          syncedFromGitHub: true,
        });
      } else {
        const lines = String(gh.body || '')
          .split('\n')
          .map((l) => l.replace(/^[-*•#\s]+/, '').trim())
          .filter((l) => l.length > 10)
          .slice(0, 4);

        const isHotfix = /hotfix|\.\d+\.\d+/i.test(tag) || /hotfix/i.test(gh.name || '');

        merged.push({
          tag,
          name: gh.name || `UN1CA Carbon ${tag}`,
          channel: gh.prerelease ? 'prerelease' : isHotfix ? 'hotfix' : 'stable',
          publishedAt: gh.published_at || '',
          filename: `UN1CA_Carbon_${tag}_dm1q.zip`,
          size: 'See GitHub Release',
          sha256: null,
          downloadUrl: gh.html_url || PRODUCT.driveFolderUrl,
          releaseUrl: gh.html_url || PRODUCT.repoUrl,
          highlights: lines.length > 0 ? lines : ['Published on GitHub Releases. View full release notes on GitHub.'],
          changelogSections: [],
          syncedFromGitHub: true,
        });
      }
    });
  }

  fallbackList.forEach((local) => {
    const key = local.tag.toLowerCase();
    if (!seen.has(key)) {
      merged.push(local);
    }
  });

  return merged;
}

export function ReleasesHub() {
  const [releases, setReleases] = useState(FALLBACK_RELEASES);
  const [syncState, setSyncState] = useState('verified');
  const [channelFilter, setChannelFilter] = useState('all');
  const [expandedTags, setExpandedTags] = useState(() => ({
    [FALLBACK_RELEASES[0]?.tag]: true,
  }));
  const [copiedTag, setCopiedTag] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchReleases() {
      try {
        const res = await fetch(RELEASES_API, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setReleases(mergeReleases(data, FALLBACK_RELEASES));
          setSyncState('live');
        }
      } catch {
        // Fallback data is already displayed immediately
      }
    }

    fetchReleases();
    return () => controller.abort();
  }, []);

  const latestStableTag =
    releases.find(
      (r) => r.channel !== 'prerelease' && r.channel !== 'beta' && !r.isDraft
    )?.tag || '';

  const filteredReleases = releases.filter((rel) => {
    if (channelFilter === 'all') return true;
    return rel.channel === channelFilter;
  });

  const toggleExpanded = (tag) => {
    setExpandedTags((prev) => ({ ...prev, [tag]: !prev[tag] }));
  };

  const handleCopySha = async (tag, sha256) => {
    if (!sha256) return;
    try {
      await navigator.clipboard.writeText(sha256);
      setCopiedTag(tag);
      window.setTimeout(() => {
        setCopiedTag((current) => (current === tag ? null : current));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section id="releases" className="carbon-section carbon-section-divider" aria-labelledby="releases-heading">
      <div className="carbon-container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-eyebrow">Releases &amp; Changelogs</span>
            <h2 id="releases-heading" className="section-title">
              Signed builds with cryptographic verification.
            </h2>
            <p className="section-desc">
              Every official build is signed with ALRI GROUP’s private RSA-4096 keys and paired with verifiable SHA-256 checksums and structured changelogs.
            </p>
          </div>

          <div className="releases-controls">
            <div className="filter-tabs" role="tablist" aria-label="Filter releases by channel">
              {[
                { key: 'all', label: 'All' },
                { key: 'stable', label: 'Stable' },
                { key: 'hotfix', label: 'Hotfix' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={channelFilter === tab.key}
                  className={`filter-tab ${channelFilter === tab.key ? 'active' : ''}`}
                  onClick={() => setChannelFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="sync-badge">
              <span className="live-dot" aria-hidden="true" />
              <span>{syncState === 'live' ? 'Synced with GitHub' : 'Verified Release Manifest'}</span>
            </span>

            <a
              href={PRODUCT.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <FolderOpen size={14} aria-hidden="true" />
              <span>Official Drive Folder</span>
            </a>
          </div>
        </div>

        <div className="releases-list">
          {filteredReleases.map((rel) => {
            const isLatest =
              channelFilter === 'all' && Boolean(latestStableTag) && rel.tag === latestStableTag;
            const isExpanded = Boolean(expandedTags[rel.tag]);
            const isCopied = copiedTag === rel.tag;

            return (
              <article
                key={rel.tag}
                className={`release-card ${isLatest ? 'is-latest' : ''}`}
              >
                <div className="release-head">
                  <div className="release-title-group">
                    <div className="release-badges">
                      <span className="tag-pill">{rel.tag}</span>
                      <span
                        className={`tag-pill ${
                          rel.channel === 'hotfix' || rel.channel === 'prerelease'
                            ? 'hotfix'
                            : 'stable'
                        }`}
                      >
                        {rel.channel === 'prerelease'
                          ? 'Pre-release'
                          : rel.channel === 'hotfix'
                            ? 'Hotfix'
                            : 'Stable'}
                      </span>
                      {isLatest && <span className="tag-pill latest">Latest</span>}
                      <span className="release-date">
                        Published {formatReleaseDate(rel.publishedAt)}
                      </span>
                    </div>
                    <h3 className="release-name">{rel.name}</h3>
                  </div>

                  <div className="release-actions">
                    <a
                      href={rel.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={isLatest ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>Download Mirror</span>
                    </a>

                    <a
                      href={rel.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>GitHub Release</span>
                    </a>
                  </div>
                </div>

                {rel.highlights?.length > 0 && (
                  <ul className="release-highlights">
                    {rel.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}

                <div className="checksum-bar">
                  <div className="checksum-info">
                    <div className="checksum-file">
                      <ShieldCheck size={14} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      <span>{rel.filename}</span>
                      <span className="checksum-size">{rel.size}</span>
                    </div>
                    {rel.sha256 ? (
                      <span className="checksum-hash">SHA-256: {rel.sha256}</span>
                    ) : (
                      <span className="checksum-hash">
                        Verify SHA-256 checksum in the attached GitHub release assets.
                      </span>
                    )}
                  </div>

                  {rel.sha256 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleCopySha(rel.tag, rel.sha256)}
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} style={{ color: 'var(--success)' }} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy SHA-256</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {rel.changelogSections?.length > 0 && (
                  <>
                    <div className="changelog-toggle-row">
                      <button
                        type="button"
                        className="changelog-toggle-btn"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpanded(rel.tag)}
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp size={16} aria-hidden="true" />
                            <span>Hide Full Technical Changelog</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown size={16} aria-hidden="true" />
                            <span>
                              Expand Full Technical Changelog ({rel.changelogSections.length} sections)
                            </span>
                          </>
                        )}
                      </button>

                      <span className="release-date">RSA-4096 • OFFICIAL_CARBON_KEYS</span>
                    </div>

                    {isExpanded && (
                      <div className="changelog-drawer">
                        {rel.changelogSections.map((section) => (
                          <div key={section.title} className="changelog-group">
                            <h4 className="changelog-group-title">{section.title}</h4>
                            <ul>
                              {section.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
