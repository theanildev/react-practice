import React, { useState } from 'react';

const INTEREST_OPTIONS = ['React Hooks', 'TypeScript', 'CSS Grid', 'Testing', 'Performance', 'Accessibility'];
const CADENCE_OPTIONS = [
  { value: 'daily', label: 'Daily Summary', desc: 'Short tips every weekday morning' },
  { value: 'weekly', label: 'Weekly Digest', desc: 'Curated articles every Sunday' },
  { value: 'monthly', label: 'Monthly Roundup', desc: 'Highlights once per month' },
];

export default function Solution() {
  const [interests, setInterests] = useState(['React Hooks', 'Testing']);
  const [cadence, setCadence] = useState('weekly');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [savedAt, setSavedAt] = useState(null);

  const toggleInterest = (interest) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  const handleSave = () => {
    setSavedAt(new Date().toLocaleTimeString());
  };

  const summaryData = {
    interests,
    cadence,
    notificationsEnabled,
  };

  return (
    <div className="demo-grid">
      {/* Controls */}
      <div className="demo-card demo-stack">
        <div>
          <h3 className="demo-title">User Preferences</h3>
          <p className="demo-subtitle">
            Practice array checkboxes, radio groups, and boolean toggles.
          </p>
        </div>

        {/* Multi-select Checkboxes */}
        <div>
          <div className="demo-between" style={{ marginBottom: 6 }}>
            <span className="demo-label" style={{ margin: 0 }}>
              Topics of Interest ({interests.length} selected)
            </span>
            <div className="demo-row">
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setInterests(INTEREST_OPTIONS)}
              >
                Select All
              </button>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setInterests([])}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="demo-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 8 }}>
            {INTEREST_OPTIONS.map((topic) => (
              <label
                key={topic}
                className="demo-card-muted demo-row"
                style={{ padding: '8px 10px', cursor: 'pointer', fontSize: 13 }}
              >
                <input
                  type="checkbox"
                  checked={interests.includes(topic)}
                  onChange={() => toggleInterest(topic)}
                />
                <span>{topic}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Radio Group */}
        <div>
          <span className="demo-label">Email Cadence</span>
          <div className="demo-stack" style={{ gap: 8 }}>
            {CADENCE_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className="demo-card-muted demo-row"
                style={{
                  padding: '10px 12px',
                  cursor: 'pointer',
                  borderColor: cadence === opt.value ? 'var(--primary)' : undefined,
                }}
              >
                <input
                  type="radio"
                  name="cadence"
                  value={opt.value}
                  checked={cadence === opt.value}
                  onChange={(e) => setCadence(e.target.value)}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{opt.label}</div>
                  <div className="demo-muted" style={{ fontSize: 12 }}>{opt.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Boolean Notification Toggle */}
        <label className="demo-card-muted demo-between" style={{ padding: '12px 14px', cursor: 'pointer' }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Push Notifications</div>
            <div className="demo-muted" style={{ fontSize: 12 }}>
              Receive instant alerts for replies and releases.
            </div>
          </div>
          <input
            type="checkbox"
            checked={notificationsEnabled}
            onChange={(e) => setNotificationsEnabled(e.target.checked)}
            style={{ width: 18, height: 18 }}
          />
        </label>

        <button type="button" className="demo-btn demo-btn-primary" onClick={handleSave}>
          Save Preferences
        </button>
      </div>

      {/* Summary Readout */}
      <div className="demo-stack">
        <div className="demo-card-muted demo-stack">
          <h4 className="demo-title" style={{ margin: 0 }}>Live Summary</h4>

          <div>
            <span className="demo-muted">Selected Interests:</span>
            <div className="demo-row" style={{ marginTop: 6 }}>
              {interests.length === 0 ? (
                <span className="demo-badge demo-badge-amber">None selected</span>
              ) : (
                interests.map((item) => (
                  <span key={item} className="demo-badge">{item}</span>
                ))
              )}
            </div>
          </div>

          <div className="demo-between">
            <span className="demo-muted">Email Cadence:</span>
            <span className="demo-badge demo-badge-slate" style={{ textTransform: 'capitalize' }}>
              {cadence}
            </span>
          </div>

          <div className="demo-between">
            <span className="demo-muted">Notifications:</span>
            <span className={`demo-badge ${notificationsEnabled ? 'demo-badge-green' : 'demo-badge-red'}`}>
              {notificationsEnabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>

          <pre className="demo-pre">{JSON.stringify(summaryData, null, 2)}</pre>
        </div>

        {savedAt && (
          <div className="demo-alert demo-alert-success">
            Preferences saved at <strong>{savedAt}</strong>!
          </div>
        )}
      </div>
    </div>
  );
}
