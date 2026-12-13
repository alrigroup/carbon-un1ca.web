import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  GitPullRequest,
  Github,
  MessageSquare,
  Send,
} from 'lucide-react';
import { FEEDBACK_TOPICS, PRODUCT } from '../data/carbonData.js';

const ISSUES_API = 'https://api.github.com/repos/alrigroup/un1ca-carbon/issues?state=open&per_page=6';

const COMPOSER_TOPICS = [
  { id: 'bug', label: 'Bug Report', ghLabel: 'bug', prefix: '[Bug]' },
  { id: 'feature', label: 'Feature Request', ghLabel: 'enhancement', prefix: '[Feature]' },
  { id: 'port', label: 'Device Port', ghLabel: 'enhancement', prefix: '[Device Port]' },
  { id: 'kernel', label: 'Kernel Tuning', ghLabel: 'enhancement', prefix: '[Kernel/Performance]' },
];

function formatIssueDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function FeedbackHub() {
  const [issues, setIssues] = useState([]);
  const [issuesStatus, setIssuesStatus] = useState('loading');

  const [selectedTopicId, setSelectedTopicId] = useState('bug');
  const [deviceVariant, setDeviceVariant] = useState('SM-S911B (Global / EU)');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadIssues() {
      try {
        const res = await fetch(ISSUES_API, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) {
          setIssuesStatus('fallback');
          return;
        }
        const data = await res.json();
        if (!Array.isArray(data)) {
          setIssuesStatus('fallback');
          return;
        }
        const filtered = data.filter((item) => item && !item.pull_request);
        setIssues(filtered);
        setIssuesStatus('ready');
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        setIssuesStatus('fallback');
      }
    }

    loadIssues();
    return () => controller.abort();
  }, []);

  const activeTopic = useMemo(
    () => COMPOSER_TOPICS.find((t) => t.id === selectedTopicId) || COMPOSER_TOPICS[0],
    [selectedTopicId]
  );

  const composedIssueUrl = useMemo(() => {
    const url = new URL(PRODUCT.newIssueUrl);
    url.searchParams.set('labels', activeTopic.ghLabel);

    const trimmedTitle = title.trim();
    const fullTitle = trimmedTitle
      ? `${activeTopic.prefix} ${trimmedTitle}`
      : `${activeTopic.prefix} `;
    url.searchParams.set('title', fullTitle);

    const trimmedDesc = description.trim();
    const bodyLines = [
      `**Topic:** ${activeTopic.label}`,
      `**UN1CA Carbon Version:** ${PRODUCT.version}`,
      `**Device Variant:** ${deviceVariant}`,
      '',
      '**Details:**',
      trimmedDesc || '_Describe your observation, steps to reproduce, or feature proposal here._',
    ];
    url.searchParams.set('body', bodyLines.join('\n'));
    return url.toString();
  }, [activeTopic, deviceVariant, title, description]);

  return (
    <section id="feedback" className="carbon-section carbon-section-divider" aria-labelledby="feedback-heading">
      <div className="carbon-container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-eyebrow">Community &amp; Issue Tracker</span>
            <h2 id="feedback-heading" className="section-title">
              Direct engineering feedback on GitHub.
            </h2>
            <p className="section-desc">
              Track live open issues, submit structured bug reports or feature proposals, and connect directly with the ALRI Development team.
            </p>
          </div>

          <a
            href={PRODUCT.issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <Github size={15} aria-hidden="true" />
            <span>Open Full Issue Tracker</span>
          </a>
        </div>

        <div className="feedback-layout">
          {/* Interactive Feedback & Feature Request Composer */}
          <div className="panel-card">
            <div className="panel-title-row">
              <h3 className="panel-title">
                <Send size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>Feedback &amp; Feature Request Composer</span>
              </h3>
            </div>

            <div className="composer-form">
              <div className="form-field">
                <span className="form-label">Topic</span>
                <div className="topic-pills" role="radiogroup" aria-label="Issue topic">
                  {COMPOSER_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      role="radio"
                      aria-checked={selectedTopicId === topic.id}
                      className={`topic-pill ${selectedTopicId === topic.id ? 'active' : ''}`}
                      onClick={() => setSelectedTopicId(topic.id)}
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="carbon-device-variant" className="form-label">
                  Device Variant
                </label>
                <select
                  id="carbon-device-variant"
                  className="form-select"
                  value={deviceVariant}
                  onChange={(e) => setDeviceVariant(e.target.value)}
                >
                  <option value="SM-S911B (Global / EU)">SM-S911B (Global / EU)</option>
                  <option value="SM-S9110 (HK / TW / CN)">SM-S9110 (HK / TW / CN)</option>
                  <option value="Other Galaxy Device (Port Inquiry)">
                    Other Galaxy Device (Port Inquiry)
                  </option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="carbon-issue-title" className="form-label">
                  Summary Title
                </label>
                <input
                  id="carbon-issue-title"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Add per-app refresh rate override in Carbon Settings"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="carbon-issue-desc" className="form-label">
                  Description / Steps / Telemetry
                </label>
                <textarea
                  id="carbon-issue-desc"
                  className="form-textarea"
                  placeholder="Share reproduction steps, clean vs. dirty flash context, expected behavior, or benchmark observations..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="composer-actions">
                <span className="composer-hint">
                  Opens pre-filled GitHub Issues form in a new tab.
                </span>
                <a
                  href={composedIssueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>Submit on GitHub Issues</span>
                </a>
              </div>
            </div>
          </div>

          {/* Live GitHub Issues Feed */}
          <div className="panel-card">
            <div className="panel-title-row">
              <h3 className="panel-title">
                <GitPullRequest size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>Live Open Issues</span>
              </h3>
              <a
                href={PRODUCT.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <span>View All</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>

            {issuesStatus === 'loading' && (
              <div className="issues-empty">Fetching open issues from GitHub…</div>
            )}

            {issuesStatus === 'fallback' && (
              <div className="issues-empty">
                Live GitHub API preview is temporarily rate-limited in this browser session. You can browse or open issues directly on{' '}
                <a
                  href={PRODUCT.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  github.com/alrigroup/un1ca-carbon/issues
                </a>
                .
              </div>
            )}

            {issuesStatus === 'ready' && issues.length === 0 && (
              <div className="issues-empty">
                Zero open issues right now — all reported items on {PRODUCT.version} are resolved. Use the composer to open a new report or feature request.
              </div>
            )}

            {issuesStatus === 'ready' && issues.length > 0 && (
              <div className="issues-list">
                {issues.map((issue) => (
                  <a
                    key={issue.id}
                    href={issue.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="issue-row"
                  >
                    <div className="issue-row-top">
                      <span className="issue-title">{issue.title}</span>
                      <span className="issue-num">#{issue.number}</span>
                    </div>

                    <div className="issue-meta">
                      <span>by {issue.user?.login || 'community'}</span>
                      <span>Updated {formatIssueDate(issue.updated_at)}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <MessageSquare size={11} aria-hidden="true" />
                        {issue.comments ?? 0}
                      </span>
                      {Array.isArray(issue.labels) &&
                        issue.labels.slice(0, 2).map((lbl) => (
                          <span key={lbl.id || lbl.name} className="issue-label">
                            {lbl.name}
                          </span>
                        ))}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick-Action Topic Cards */}
        <div className="topics-grid">
          {FEEDBACK_TOPICS.map((topic) => (
            <article key={topic.id} className="topic-card">
              <div>
                <h4>{topic.title}</h4>
                <p>{topic.description}</p>
              </div>
              <a
                href={topic.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start' }}
              >
                <span>{topic.cta}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* Community Channels Bar */}
        <div className="community-bar">
          <span className="community-bar-label">
            Official UN1CA Carbon &amp; ALRI Development Channels
          </span>
          <div className="community-links">
            <a
              href={PRODUCT.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <span>Discord Server</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a
              href={PRODUCT.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <span>Telegram ({PRODUCT.maintainer})</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a
              href={PRODUCT.xdaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <span>XDA Thread</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a
              href={PRODUCT.ksuManagerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <span>KernelSU-Next CI</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
