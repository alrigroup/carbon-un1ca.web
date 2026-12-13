import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  CircleDot,
  ExternalLink,
  MessageSquare,
  RefreshCw,
  Send,
} from 'lucide-react';
import { FEEDBACK_TOPICS, PRODUCT } from '../data/carbonData.js';
import { FALLBACK_COMMENTS_BY_NUMBER, FALLBACK_ISSUES } from '../data/issuesSnapshot.js';

const ISSUES_API = 'https://api.github.com/repos/alrigroup/un1ca-carbon/issues?state=all&per_page=25';
const CACHE_KEY_ISSUES = 'carbon_gh_issues_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function readCache(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== 'number' || !('data' in parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    window.localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // ignore storage quota errors
  }
}

function formatShortDate(iso) {
  if (!iso) return '';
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

export function BugsPage() {
  const initialCached = useMemo(() => readCache(CACHE_KEY_ISSUES), []);
  const initialIssues =
    Array.isArray(initialCached?.data) && initialCached.data.length > 0
      ? initialCached.data
      : FALLBACK_ISSUES;

  const [issues, setIssues] = useState(initialIssues);
  const [filter, setFilter] = useState('all');
  const [syncStatus, setSyncStatus] = useState(
    initialCached ? 'cached' : 'snapshot'
  );
  const [selectedIssue, setSelectedIssue] = useState(() => initialIssues[0] || null);
  const [comments, setComments] = useState(
    () =>
      (initialIssues[0] && FALLBACK_COMMENTS_BY_NUMBER[String(initialIssues[0].number)]) || []
  );
  const [loadingComments, setLoadingComments] = useState(false);

  // Feedback / bug report composer state
  const [topicId, setTopicId] = useState('bug-report');
  const [variant, setVariant] = useState('SM-S911B (Global / EU)');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const loadIssues = useCallback(async (force = false) => {
    const cached = readCache(CACHE_KEY_ISSUES);
    if (!force && cached && Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.data)) {
      setIssues(cached.data);
      setSyncStatus('live-cached');
      return;
    }

    setSyncStatus('syncing');
    try {
      const res = await fetch(ISSUES_API, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.json();
      const pureIssues = Array.isArray(raw) ? raw.filter((item) => !item.pull_request) : [];
      if (pureIssues.length === 0) throw new Error('Empty response');

      writeCache(CACHE_KEY_ISSUES, pureIssues);
      setIssues(pureIssues);
      setSyncStatus('live');
      setSelectedIssue((prev) => {
        if (prev) {
          const updated = pureIssues.find((i) => i.number === prev.number);
          if (updated) return updated;
        }
        return pureIssues[0];
      });
    } catch {
      setSyncStatus('snapshot');
    }
  }, []);

  useEffect(() => {
    loadIssues(false);
  }, [loadIssues]);

  useEffect(() => {
    if (!selectedIssue) {
      setComments([]);
      return;
    }

    const numKey = String(selectedIssue.number);
    const fallbackList = FALLBACK_COMMENTS_BY_NUMBER[numKey] || [];
    const cacheKey = `carbon_gh_comments_${numKey}_v1`;
    const cached = readCache(cacheKey);

    if (cached && Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.data)) {
      setComments(cached.data);
      return;
    }

    setComments(fallbackList);

    if ((selectedIssue.comments ?? 0) === 0 && fallbackList.length === 0) {
      return;
    }

    let cancelled = false;
    setLoadingComments(true);
    fetch(
      `https://api.github.com/repos/alrigroup/un1ca-carbon/issues/${selectedIssue.number}/comments`,
      { headers: { Accept: 'application/vnd.github+json' } }
    )
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          writeCache(cacheKey, data);
          setComments(data);
        }
      })
      .catch(() => {
        if (!cancelled) setComments(fallbackList);
      })
      .finally(() => {
        if (!cancelled) setLoadingComments(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedIssue]);

  const filteredIssues = useMemo(() => {
    if (filter === 'all') return issues;
    return issues.filter((i) => i.state === filter);
  }, [issues, filter]);

  const openComposedIssue = (e) => {
    e.preventDefault();
    const topic = FEEDBACK_TOPICS.find((t) => t.id === topicId) || FEEDBACK_TOPICS[0];
    const url = new URL(PRODUCT.newIssueUrl);
    url.searchParams.set('labels', topic.label);
    const prefix = topicId === 'bug-report' ? '[Bug]' : '[Feature]';
    url.searchParams.set('title', `${prefix} ${title.trim() || 'Report from web portal'}`);
    url.searchParams.set(
      'body',
      [
        `**Device Variant:** ${variant}`,
        `**UN1CA Carbon Version:** ${PRODUCT.version} (${PRODUCT.series})`,
        '',
        '### Description',
        details.trim() || '_Describe your issue or request here..._',
      ].join('\n')
    );
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header className="page-header">
        <div className="carbon-container">
          <span className="eyebrow">GitHub Issues Tracker</span>
          <h1 className="page-title">Known Bugs, Notes &amp; Feedback</h1>
          <p className="page-subtitle">
            Synced with <strong>alrigroup/un1ca-carbon</strong> issues. Click any bug or request to read developer notes, workarounds, and community comments.
          </p>
        </div>
      </header>

      <section className="carbon-container">
        <div className="toolbar-row">
          <div className="tab-group" role="tablist" aria-label="Filter issues by state">
            {[
              { id: 'all', label: `All (${issues.length})` },
              {
                id: 'open',
                label: `Open (${issues.filter((i) => i.state === 'open').length})`,
              },
              {
                id: 'closed',
                label: `Resolved (${issues.filter((i) => i.state === 'closed').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`tab-btn${filter === tab.id ? ' active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="sync-meta">
            <span>
              {syncStatus === 'live' && 'Live GitHub API'}
              {syncStatus === 'live-cached' && 'Cached (10m TTL)'}
              {syncStatus === 'syncing' && 'Syncing...'}
              {(syncStatus === 'snapshot' || syncStatus === 'cached') &&
                'Snapshot (GitHub API rate-limited)'}
            </span>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => loadIssues(true)}
              disabled={syncStatus === 'syncing'}
            >
              <RefreshCw size={13} aria-hidden="true" />
              <span>Refresh Issues</span>
            </button>

            <a
              href={PRODUCT.issuesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>GitHub Tracker</span>
            </a>
          </div>
        </div>

        <div className="bugs-grid">
          {/* Left: Issues list */}
          <div className="issues-list">
            {filteredIssues.length === 0 && (
              <div className="issue-row">
                No issues in this filter right now. Use the composer below to report a bug or request a feature.
              </div>
            )}

            {filteredIssues.map((issue) => {
              const isSelected = selectedIssue?.number === issue.number;
              return (
                <button
                  key={issue.id}
                  type="button"
                  className={`issue-row${isSelected ? ' selected' : ''}`}
                  onClick={() => setSelectedIssue(issue)}
                >
                  <div className="release-badges" style={{ marginBottom: 0 }}>
                    <span
                      className={`badge ${issue.state === 'open' ? 'badge-open' : 'badge-closed'}`}
                    >
                      {issue.state === 'open' ? (
                        <CircleDot size={11} aria-hidden="true" />
                      ) : (
                        <CheckCircle2 size={11} aria-hidden="true" />
                      )}
                      <span>{issue.state}</span>
                    </span>
                    <span className="badge">#{issue.number}</span>
                    {(issue.labels || []).slice(0, 3).map((lbl) => (
                      <span key={lbl.id || lbl.name} className="badge">
                        {lbl.name}
                      </span>
                    ))}
                  </div>

                  <h3 className="issue-row-title">{issue.title}</h3>

                  <div className="issue-row-meta">
                    <span>@{issue.user?.login || 'community'}</span>
                    <span>{formatShortDate(issue.created_at)}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MessageSquare size={12} aria-hidden="true" />
                      {issue.comments ?? 0} comments
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Selected issue detail + comments thread */}
          <aside className="issue-detail-panel" aria-label="Selected issue details and comments">
            {selectedIssue ? (
              <>
                <div className="release-badges">
                  <span
                    className={`badge ${
                      selectedIssue.state === 'open' ? 'badge-open' : 'badge-closed'
                    }`}
                  >
                    {selectedIssue.state}
                  </span>
                  <span className="badge">#{selectedIssue.number}</span>
                  <span className="badge">@{selectedIssue.user?.login || 'user'}</span>
                  <span className="badge">{formatShortDate(selectedIssue.created_at)}</span>
                </div>

                <h2 className="issue-detail-title">{selectedIssue.title}</h2>

                <div className="issue-body-text">
                  {selectedIssue.body?.trim() || 'No description provided.'}
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <a
                    href={selectedIssue.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={13} aria-hidden="true" />
                    <span>Open &amp; Reply on GitHub</span>
                  </a>
                </div>

                <div className="comments-section">
                  <h3 className="footer-col-title" style={{ marginBottom: '0.4rem' }}>
                    Developer Notes &amp; Comments ({comments.length})
                  </h3>

                  {loadingComments && comments.length === 0 && (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Loading comments...
                    </p>
                  )}

                  {!loadingComments && comments.length === 0 && (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      No comments on this issue yet.
                    </p>
                  )}

                  {comments.map((c) => (
                    <div key={c.id} className="comment-card">
                      <div className="comment-head">
                        <span className="comment-author">
                          {c.user?.avatar_url && (
                            <img
                              src={c.user.avatar_url}
                              alt=""
                              className="comment-avatar"
                            />
                          )}
                          <span>@{c.user?.login || 'contributor'}</span>
                        </span>
                        <span>{formatShortDate(c.created_at)}</span>
                      </div>
                      <p className="comment-body">{c.body}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Select an issue on the left to inspect developer notes and comments.
              </p>
            )}
          </aside>
        </div>

        {/* Interactive Bug Report / Feature Request Composer */}
        <div className="composer-card">
          <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>
            Submit Feedback
          </span>
          <h2 className="section-heading" style={{ fontSize: '1.5rem' }}>
            Report a bug or request a feature for the ROM
          </h2>
          <p className="section-lead" style={{ marginTop: '0.4rem' }}>
            Opens a pre-filled issue directly in <strong>alrigroup/un1ca-carbon</strong>.
          </p>

          <form onSubmit={openComposedIssue}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="fb-topic" className="form-label">
                  Category
                </label>
                <select
                  id="fb-topic"
                  className="form-control"
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                >
                  {FEEDBACK_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="fb-variant" className="form-label">
                  Device Variant
                </label>
                <select
                  id="fb-variant"
                  className="form-control"
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                >
                  <option value="SM-S911B (Global / EU)">SM-S911B (Global / EU)</option>
                  <option value="SM-S9110 (HK / TW / CN)">SM-S9110 (HK / TW / CN)</option>
                  <option value="Other Galaxy Device (Port Inquiry)">
                    Other Galaxy Device (Port Inquiry)
                  </option>
                </select>
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="fb-title" className="form-label">
                  Summary Title
                </label>
                <input
                  id="fb-title"
                  type="text"
                  className="form-control"
                  placeholder="e.g., Camera freezes when switching to 4K120 in Pro Video"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="fb-details" className="form-label">
                  Details / Steps / Feature Idea
                </label>
                <textarea
                  id="fb-details"
                  rows={4}
                  className="form-control"
                  placeholder="Share clean vs. dirty flash context, reproduction steps, or what One UI feature you want unlocked..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.15rem' }}>
              <button type="submit" className="btn btn-primary">
                <Send size={15} aria-hidden="true" />
                <span>Continue on GitHub Issues</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
