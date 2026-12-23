import React, { useState } from 'react';

export default function Solution() {
  const [text, setText] = useState(
    'Learning React hooks! Building small interactive projects every day makes state click.'
  );
  const [limit, setLimit] = useState(120);
  const [published, setPublished] = useState('');

  // Derived metrics computed directly from text state
  const charCount = text.length;
  const remaining = limit - charCount;
  const usageRatio = limit > 0 ? charCount / limit : 1;
  const progressPercent = Math.min(100, Math.round(usageRatio * 100));

  const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean) : [];
  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter((chunk) => chunk.trim().length > 0)
    : [];

  const isOverLimit = remaining < 0;
  const isWarning = !isOverLimit && usageRatio >= 0.8;

  const barColor = isOverLimit
    ? '#dc2626'
    : isWarning
    ? '#d97706'
    : '#4f46e5';

  const handlePublish = () => {
    setPublished(text.trim());
  };

  return (
    <div className="demo-stack">
      <div className="demo-card demo-stack">
        <div className="demo-between">
          <div>
            <h3 className="demo-title" style={{ marginBottom: 2 }}>
              Live Bio / Post Editor
            </h3>
            <span className="demo-muted">
              Derived character, word, and sentence counts update on every keystroke.
            </span>
          </div>

          <div className="demo-row">
            <label className="demo-muted" htmlFor="char-limit-select">
              Limit:
            </label>
            <select
              id="char-limit-select"
              className="demo-select"
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
            >
              <option value={80}>80 chars</option>
              <option value={120}>120 chars</option>
              <option value={280}>280 chars</option>
            </select>
          </div>
        </div>

        <textarea
          className="demo-textarea"
          rows={4}
          style={{
            width: '100%',
            borderColor: isOverLimit ? '#dc2626' : isWarning ? '#d97706' : undefined,
          }}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (published) setPublished('');
          }}
          placeholder="Write your short bio or post..."
        />

        {/* Progress Track */}
        <div>
          <div
            style={{
              height: 8,
              backgroundColor: '#e2e8f0',
              borderRadius: 999,
              overflow: 'hidden',
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                backgroundColor: barColor,
                transition: 'width 0.15s ease, background-color 0.2s ease',
              }}
            />
          </div>

          <div className="demo-between">
            <div className="demo-row">
              <span
                className={`demo-badge ${
                  isOverLimit
                    ? 'demo-badge-red'
                    : isWarning
                    ? 'demo-badge-amber'
                    : 'demo-badge'
                }`}
              >
                {charCount} / {limit} chars
              </span>
              <span className="demo-badge demo-badge-slate">
                {words.length} {words.length === 1 ? 'word' : 'words'}
              </span>
              <span className="demo-badge demo-badge-slate">
                {sentences.length} {sentences.length === 1 ? 'sentence' : 'sentences'}
              </span>
            </div>

            <span className="demo-muted">
              {isOverLimit
                ? `${Math.abs(remaining)} over limit`
                : `${remaining} remaining`}
            </span>
          </div>
        </div>

        {isOverLimit && (
          <div className="demo-alert demo-alert-error">
            You exceeded the {limit}-character limit by {Math.abs(remaining)} characters.
          </div>
        )}
        {isWarning && (
          <div className="demo-alert demo-alert-warning">
            Almost full — only {remaining} characters left!
          </div>
        )}

        <div className="demo-row">
          <button
            type="button"
            className="demo-btn demo-btn-primary"
            disabled={!text.trim() || isOverLimit}
            onClick={handlePublish}
          >
            Publish Post
          </button>
          <button
            type="button"
            className="demo-btn"
            onClick={() => {
              setText('');
              setPublished('');
            }}
          >
            Clear
          </button>
        </div>

        {published && (
          <div className="demo-alert demo-alert-success">
            <strong>Published:</strong> {published}
          </div>
        )}
      </div>
    </div>
  );
}
