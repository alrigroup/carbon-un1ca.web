import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownToLine,
  Check,
  Copy,
  ExternalLink,
  FolderOpen,
  RefreshCw,
} from 'lucide-react';
import { FALLBACK_RELEASES, PRODUCT } from '../data/carbonData.js';
import carbonMarkCf from '../assets/carbon-mark-cf.jpg';

const RELEASES_API = 'https://api.github.com/repos/alrigroup/un1ca-carbon/releases?per_page=10';
const CACHE_KEY_RELEASES = 'carbon_gh_releases_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function readReleasesCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY_RELEASES);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== 'number' || !Array.isArray(parsed.data)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeReleasesCache(data) {
  try {
    window.localStorage.setItem(CACHE_KEY_RELEASES, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // ignore storage errors
  }
}

function formatDate(iso) {
  if (!iso) return 'Unknown date';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function extractSha256(body) {
  if (!body) return null;
  const match = body.match(/\b[a-f0-9]{64}\b/i);
  return match ? match[0].toLowerCase() : null;
}

function stripHtmlTags(text) {
  if (!text) return '';
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function ReleasesPage() {
  const initialCached = useMemo(() => readReleasesCache(), []);
  const initialList =
    initialCached && initialCached.data.length > 0 ? initialCached.data : FALLBACK_RELEASES;

  const [releases, setReleases] = useState(initialList);
  const [channel, setChannel] = useState('all');
  const [syncState, setSyncState] = useState(initialCached ? 'cached' : 'fallback');
  const [lastSync, setLastSync] = useState(
    initialCached ? new Date(initialCached.ts).toLocaleTimeString() : null
  );
  const [expandedTag, setExpandedTag] = useState(initialList[0]?.tag || '');
  const [copiedTag, setCopiedTag] = useState('');

  const syncReleases = useCallback(async (force = false) => {
    const cached = readReleasesCache();
    if (!force && cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.data.length > 0) {
      setReleases(cached.data);
      setSyncState('cached');
      setLastSync(new Date(cached.ts).toLocaleTimeString());
      return;
    }

    setSyncState('syncing');
    try {
      const res = await fetch(RELEASES_API, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error('Empty releases');

      const fallbackMap = new Map(FALLBACK_RELEASES.map((r) => [r.tag, r]));
      const merged = data.map((gh) => {
        const fb = fallbackMap.get(gh.tag_name);
        const bodyClean = stripHtmlTags(gh.body || '');
        const shaFromBody = extractSha256(gh.body);
        const zipAsset = (gh.assets || []).find((a) => a.name.endsWith('.zip'));
        const shaAsset = (gh.assets || []).find((a) => a.name.endsWith('.sha256'));

        return {
          tag: gh.tag_name,
          name: gh.name || fb?.name || gh.tag_name,
          channel: gh.prerelease ? 'prerelease' : fb?.channel || 'stable',
          publishedAt: gh.published_at || fb?.publishedAt,
          filename: zipAsset?.name || fb?.filename || `${gh.tag_name}.zip`,
          size: zipAsset
            ? `${(zipAsset.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
            : fb?.size || 'See release notes',
          sha256: fb?.sha256 || shaFromBody || '',
          shaAssetUrl: shaAsset?.browser_download_url || null,
          downloadUrl: zipAsset?.browser_download_url || fb?.downloadUrl || gh.html_url,
          releaseUrl: gh.html_url || PRODUCT.repoUrl,
          assets: gh.assets || [],
          highlights: fb?.highlights || [],
          changelogSections: fb?.changelogSections || [],
          liveBody: bodyClean,
          isLiveSynced: true,
        };
      });

      writeReleasesCache(merged);
      setReleases(merged);
      setExpandedTag((prev) => prev || merged[0]?.tag || '');
      setSyncState('live');
      setLastSync(new Date().toLocaleTimeString());
    } catch {
      setSyncState('fallback');
    }
  }, []);

  useEffect(() => {
    syncReleases(false);
  }, [syncReleases]);

  const filtered = useMemo(() => {
    if (channel === 'all') return releases;
    if (channel === 'hotfix') {
      return releases.filter((r) => r.channel === 'hotfix' || r.channel === 'prerelease');
    }
    return releases.filter((r) => r.channel === 'stable');
  }, [releases, channel]);

  const copySha = async (tag, sha) => {
    if (!sha) return;
    try {
      await navigator.clipboard.writeText(sha);
      setCopiedTag(tag);
      setTimeout(() => setCopiedTag((curr) => (curr === tag ? '' : curr)), 2000);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <>
      <header className="page-header">
        <div className="carbon-container">
          <span className="eyebrow">GitHub Releases Sync</span>
          <h1 className="page-title">Releases &amp; Changelogs</h1>
          <p className="page-subtitle">
            Every build is fetched from <strong>alrigroup/un1ca-carbon</strong> on GitHub—complete with release notes, downloadable artifacts, and verifiable SHA-256 checksums.
          </p>
        </div>
      </header>

      <section className="carbon-container">
        <div className="toolbar-row">
          <div className="tab-group" role="tablist" aria-label="Filter release channel">
            {[
              { id: 'all', label: 'All Releases' },
              { id: 'stable', label: 'Stable' },
              { id: 'hotfix', label: 'Hotfix / Pre-release' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={channel === tab.id}
                className={`tab-btn${channel === tab.id ? ' active' : ''}`}
                onClick={() => setChannel(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="sync-meta">
            <span>
              {syncState === 'live' && `Live GitHub API (${lastSync})`}
              {syncState === 'cached' && `Cached (10m TTL · ${lastSync})`}
              {syncState === 'syncing' && 'Syncing with GitHub...'}
              {syncState === 'fallback' && 'Verified snapshot (GitHub API rate-limited)'}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => syncReleases(true)}
              disabled={syncState === 'syncing'}
            >
              <RefreshCw size={13} aria-hidden="true" />
              <span>Sync GitHub</span>
            </button>
            <a
              href={PRODUCT.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <FolderOpen size={13} aria-hidden="true" />
              <span>Drive Mirrors</span>
            </a>
          </div>
        </div>

        <div className="release-list">
          {filtered.map((rel, index) => {
            const isExpanded = expandedTag === rel.tag;
            const isLatest = index === 0 && channel === 'all';

            return (
              <article key={rel.tag} className="release-card">
                <div className="release-card-top">
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                    {isLatest && (
                      <img
                        src={carbonMarkCf}
                        alt="UN1CA Carbon ROM icon"
                        className="rom-app-icon"
                        style={{ marginTop: '0.2rem' }}
                      />
                    )}
                    <div>
                      <div className="release-badges">
                        {isLatest && <span className="badge badge-solid">Latest</span>}
                        <span className="badge">{rel.tag}</span>
                        <span className="badge">{rel.channel}</span>
                        <span className="badge">{formatDate(rel.publishedAt)}</span>
                        {rel.size && <span className="badge">{rel.size}</span>}
                      </div>
                      <h2 className="release-name">{rel.name}</h2>
                    </div>
                  </div>

                  <div className="release-actions">
                    <a
                      href={rel.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ArrowDownToLine size={14} aria-hidden="true" />
                      <span>Download</span>
                    </a>

                    <a
                      href={rel.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setExpandedTag(isExpanded ? '' : rel.tag)}
                    >
                      {isExpanded ? 'Hide Notes' : 'Read Changelog'}
                    </button>
                  </div>
                </div>

                {rel.sha256 && (
                  <div className="sha-bar">
                    <span className="sha-value">
                      SHA-256 ({rel.filename}): {rel.sha256}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => copySha(rel.tag, rel.sha256)}
                    >
                      {copiedTag === rel.tag ? (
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

                {isExpanded && (
                  <div className="release-notes-box">
                    {rel.changelogSections && rel.changelogSections.length > 0 ? (
                      rel.changelogSections.map((sec) => (
                        <div key={sec.title} style={{ marginTop: '0.85rem' }}>
                          <strong style={{ fontSize: '0.9rem' }}>{sec.title}</strong>
                          <ul className="story-stage-list" style={{ marginTop: '0.35rem' }}>
                            {sec.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <pre className="release-notes-pre">
                        {rel.liveBody || 'No release notes provided on GitHub.'}
                      </pre>
                    )}

                    {rel.assets && rel.assets.length > 0 && (
                      <div className="release-assets-row">
                        {rel.assets.slice(0, 6).map((asset) => (
                          <a
                            key={asset.name}
                            href={asset.browser_download_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="badge"
                          >
                            {asset.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
