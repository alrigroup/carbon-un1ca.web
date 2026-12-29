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
const OTA_MANIFEST_URL = '/ota/dm1q.json';
const CACHE_KEY_RELEASES = 'carbon_gh_releases_v2';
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

function isPlaceholderValue(val) {
  if (!val) return true;
  const s = String(val).trim();
  return s.length === 0 || s.includes('PREENCHER_') || s.startsWith('#PREENCHER');
}

function formatBytesGiB(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) return '';
  return `${(bytes / 1024 ** 3).toFixed(2)} GiB`;
}

function inferMirrorMeta(url, idx) {
  const lower = String(url || '').toLowerCase();
  let id = `mirror-${idx + 1}`;
  let baseLabel = `Mirror ${idx + 1}`;
  if (lower.includes('drive.google.com')) {
    id = 'gdrive';
    baseLabel = 'Google Drive';
  } else if (lower.includes('sourceforge.net')) {
    id = 'sourceforge';
    baseLabel = 'SourceForge';
  } else if (lower.includes('r2.dev') || lower.includes('cloudflare')) {
    id = 'r2';
    baseLabel = 'Cloudflare R2';
  }
  return {
    id,
    label: idx === 0 ? `${baseLabel} (Primary)` : baseLabel,
  };
}

function findMatchingOtaEntry(rel, otaEntries) {
  if (!Array.isArray(otaEntries) || otaEntries.length === 0) return null;
  const fullEntries = otaEntries.filter((e) => e && !e.incremental);
  if (fullEntries.length === 0) return null;

  const relFile = String(rel.filename || '').trim().toLowerCase();
  if (relFile) {
    const byFile = fullEntries.find(
      (e) => String(e.filename || '').trim().toLowerCase() === relFile
    );
    if (byFile) return byFile;
  }

  const relChannel = String(rel.channel || '').trim().toLowerCase();
  const relTag = String(rel.tag || '').trim();
  if (relChannel === 'prerelease' || relChannel === 'beta' || /beta|bit\d+/i.test(relTag)) {
    return null;
  }

  const verMatch = relTag.match(/(\d+\.\d+(?:\.\d+)?)/);
  if (verMatch) {
    const token = verMatch[1];
    const tokenRe = new RegExp(`(^|[^0-9])${token.replace(/\./g, '\\.')}([^0-9]|$)`);
    const byVer = fullEntries.find((e) => {
      const hay = `${e.version || ''} ${e.id || ''} ${e.filename || ''}`;
      return tokenRe.test(hay);
    });
    if (byVer) return byVer;
  }

  return null;
}

function applyOtaManifest(releaseList, otaEntries) {
  if (!Array.isArray(otaEntries) || otaEntries.length === 0) return releaseList;
  return releaseList.map((rel) => {
    const entry = findMatchingOtaEntry(rel, otaEntries);
    if (!entry) return rel;

    const next = { ...rel };
    const sha = String(entry.sha256 || '').trim().toLowerCase();
    if (/^[a-f0-9]{64}$/.test(sha)) {
      next.sha256 = sha;
    }
    const formattedSize = formatBytesGiB(entry.size);
    if (formattedSize) {
      next.size = formattedSize;
    }
    if (typeof entry.filename === 'string' && entry.filename.trim()) {
      next.filename = entry.filename.trim();
    }
    if (typeof entry.patch === 'string' && entry.patch.trim()) {
      next.securityPatch = entry.patch.trim();
    }

    const rawUrls = [];
    if (Array.isArray(entry.urls)) {
      entry.urls.forEach((u) => {
        if (typeof u === 'string' && u.trim()) rawUrls.push(u.trim());
      });
    }
    if (typeof entry.url === 'string' && entry.url.trim() && !rawUrls.includes(entry.url.trim())) {
      rawUrls.push(entry.url.trim());
    }

    const validUrls = rawUrls.filter(
      (u) => !isPlaceholderValue(u) && (u.toLowerCase().startsWith('https://') || u.toLowerCase().startsWith('http://'))
    );
    if (validUrls.length > 0) {
      next.downloadUrl = validUrls[0];
      const activeMirrors = validUrls.map((url, idx) => {
        const meta = inferMirrorMeta(url, idx);
        return {
          id: meta.id,
          label: meta.label,
          url,
          status: 'ready',
          primary: idx === 0,
        };
      });
      const activeIds = new Set(activeMirrors.map((m) => m.id));
      const plannedRest = (rel.mirrors || []).filter(
        (m) => m.status === 'planned' && !activeIds.has(m.id)
      );
      next.mirrors = [...activeMirrors, ...plannedRest];
    }

    return next;
  });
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
    const useCachedGithub =
      !force && cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.data.length > 0;

    if (useCachedGithub) {
      setReleases(cached.data);
      setSyncState('cached');
      setLastSync(new Date(cached.ts).toLocaleTimeString());
    } else {
      setSyncState('syncing');
    }

    const otaPromise = fetch(OTA_MANIFEST_URL, {
      cache: 'no-cache',
      headers: { Accept: 'application/json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => (json && Array.isArray(json.response) ? json.response : []))
      .catch(() => []);

    const ghPromise = useCachedGithub
      ? Promise.resolve(null)
      : fetch(RELEASES_API, {
          headers: { Accept: 'application/vnd.github+json' },
        }).then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          if (!Array.isArray(data) || data.length === 0) throw new Error('Empty releases');
          return data;
        });

    const [ghResult, otaResult] = await Promise.allSettled([ghPromise, otaPromise]);
    const otaEntries = otaResult.status === 'fulfilled' ? otaResult.value : [];

    if (!useCachedGithub && ghResult.status === 'fulfilled' && Array.isArray(ghResult.value)) {
      const data = ghResult.value;
      const fallbackMap = new Map(FALLBACK_RELEASES.map((r) => [r.tag, r]));
      const remoteTags = new Set(data.map((gh) => gh.tag_name));
      const localOnly = FALLBACK_RELEASES.filter((r) => !remoteTags.has(r.tag));
      const merged = [
        ...localOnly,
        ...data.map((gh) => {
          const fb = fallbackMap.get(gh.tag_name);
          const bodyClean = stripHtmlTags(gh.body || '');
          const shaFromBody = extractSha256(gh.body);
          const zipAsset = (gh.assets || []).find((a) => a.name.endsWith('.zip'));
          const shaAsset = (gh.assets || []).find((a) => a.name.endsWith('.sha256'));

          return {
            tag: gh.tag_name,
            name: gh.name || fb?.name || gh.tag_name,
            channel: gh.prerelease ? 'prerelease' : fb?.channel || 'stable',
            isDraft: Boolean(fb?.isDraft && gh.draft),
            baseFirmware: fb?.baseFirmware || '',
            securityPatch: fb?.securityPatch || '',
            publishedAt: gh.published_at || fb?.publishedAt,
            filename: zipAsset?.name || fb?.filename || `${gh.tag_name}.zip`,
            size: zipAsset
              ? `${(zipAsset.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
              : fb?.size || 'See release notes',
            sha256: fb?.sha256 || shaFromBody || '',
            shaAssetUrl: shaAsset?.browser_download_url || null,
            downloadUrl: zipAsset?.browser_download_url || fb?.downloadUrl || gh.html_url,
            mirrors: fb?.mirrors || [],
            releaseUrl: gh.html_url || PRODUCT.repoUrl,
            assets: gh.assets || [],
            highlights: fb?.highlights || [],
            changelogSections: fb?.changelogSections || [],
            liveBody: bodyClean,
            isLiveSynced: true,
          };
        }),
      ];

      const enriched = applyOtaManifest(merged, otaEntries);
      writeReleasesCache(enriched);
      setReleases(enriched);
      setExpandedTag((prev) => prev || enriched[0]?.tag || '');
      setSyncState('live');
      setLastSync(new Date().toLocaleTimeString());
      return;
    }

    if (useCachedGithub) {
      if (otaEntries.length > 0) {
        setReleases((prev) => applyOtaManifest(prev, otaEntries));
      }
      return;
    }

    setReleases(applyOtaManifest(FALLBACK_RELEASES, otaEntries));
    setSyncState('fallback');
  }, []);

  useEffect(() => {
    syncReleases(false);
  }, [syncReleases]);

  const latestStableTag = useMemo(() => {
    const stable = releases.find(
      (r) => r.channel !== 'prerelease' && r.channel !== 'beta' && !r.isDraft
    );
    return stable ? stable.tag : '';
  }, [releases]);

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
          {filtered.map((rel) => {
            const isExpanded = expandedTag === rel.tag;
            const isLatest =
              channel === 'all' && Boolean(latestStableTag) && rel.tag === latestStableTag;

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
                        {rel.isDraft && <span className="badge badge-draft">Draft</span>}
                        {isLatest && !rel.isDraft && <span className="badge badge-solid">Latest</span>}
                        <span className="badge">{rel.tag}</span>
                        <span className="badge">{rel.channel}</span>
                        {rel.baseFirmware && (
                          <span className="badge">{rel.baseFirmware}</span>
                        )}
                        {rel.securityPatch && (
                          <span className="badge">Patch {rel.securityPatch}</span>
                        )}
                        <span className="badge">{formatDate(rel.publishedAt)}</span>
                        {rel.size && <span className="badge">{rel.size}</span>}
                      </div>
                      <h2 className="release-name">{rel.name}</h2>
                    </div>
                  </div>

                  <div className="release-actions">
                    {isPlaceholderValue(rel.downloadUrl) ? (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled
                        aria-disabled="true"
                        title="Final download link will be added at launch"
                      >
                        <ArrowDownToLine size={14} aria-hidden="true" />
                        <span>Download Pending</span>
                      </button>
                    ) : (
                      <a
                        href={rel.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <ArrowDownToLine size={14} aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    )}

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

                {rel.mirrors && rel.mirrors.length > 0 && (
                  <div className="release-mirrors-row" aria-label="Download mirrors">
                    <span className="mirror-row-label">Mirrors:</span>
                    {rel.mirrors.map((mirror) => {
                      const isReady =
                        mirror.status === 'ready' && !isPlaceholderValue(mirror.url);
                      if (isReady) {
                        return (
                          <a
                            key={mirror.id}
                            href={mirror.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mirror-pill mirror-pill-ready"
                          >
                            <ArrowDownToLine size={12} aria-hidden="true" />
                            <span>{mirror.label}</span>
                          </a>
                        );
                      }
                      const suffix =
                        mirror.status === 'pending' ? 'Pending URL' : 'Coming Soon';
                      return (
                        <span
                          key={mirror.id}
                          className={`mirror-pill${mirror.status === 'planned' ? ' mirror-pill-planned' : ''}`}
                        >
                          <span>
                            {mirror.label} · {suffix}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                )}

                {rel.sha256 && (
                  <div className="sha-bar">
                    <span className="sha-value">
                      SHA-256 ({rel.filename}): {rel.sha256}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={isPlaceholderValue(rel.sha256)}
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
