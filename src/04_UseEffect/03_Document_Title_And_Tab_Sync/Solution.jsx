import React, { useEffect, useRef, useState } from 'react';

const SAMPLE_MESSAGES = [
  'PR #142 approved by Maya',
  'Deployment to staging succeeded',
  'New comment on issue #89',
  'Weekly analytics report is ready',
  'API key expires in 7 days',
];

export default function Solution() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Welcome to your inbox!', read: false },
    { id: 2, text: 'PR #142 approved by Maya', read: false },
  ]);
  const [appLabel, setAppLabel] = useState('React Practice Inbox');
  const [syncEnabled, setSyncEnabled] = useState(true);

  // Remember the original title from before this component mounted.
  const originalTitleRef = useRef(document.title);
  const nextIdRef = useRef(3);

  const unreadCount = messages.filter((msg) => !msg.read).length;
  const computedTitle = unreadCount > 0 ? `(${unreadCount}) ${appLabel}` : appLabel;

  // Effect 1: Synchronize document.title whenever count, label, or toggle changes.
  useEffect(() => {
    if (!syncEnabled) {
      document.title = originalTitleRef.current;
      return;
    }

    document.title = computedTitle;
  }, [computedTitle, syncEnabled]);

  // Effect 2: Restore the original dashboard title strictly on unmount.
  useEffect(() => {
    const savedTitle = originalTitleRef.current;
    return () => {
      document.title = savedTitle;
    };
  }, []);

  const handleAddNotification = () => {
    const id = nextIdRef.current++;
    const text = SAMPLE_MESSAGES[(id - 1) % SAMPLE_MESSAGES.length];
    setMessages((prev) => [{ id, text, read: false }, ...prev]);
  };

  const handleToggleRead = (id) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, read: !msg.read } : msg))
    );
  };

  const handleMarkAllRead = () => {
    setMessages((prev) => prev.map((msg) => ({ ...msg, read: true })));
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Document Title &amp; Tab Sync</h3>
            <p className="demo-subtitle">
              Updates the browser tab title based on unread messages and restores it on unmount.
            </p>
          </div>
          <span className={`demo-badge ${unreadCount > 0 ? 'demo-badge-red' : 'demo-badge-green'}`}>
            {unreadCount} unread
          </span>
        </div>

        <div className="demo-card-muted" style={{ marginBottom: 14 }}>
          <div className="demo-muted" style={{ fontSize: 12, marginBottom: 4 }}>
            Current browser tab title preview:
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15 }}>
            {syncEnabled ? computedTitle : originalTitleRef.current}
          </div>
          <div className="demo-muted" style={{ fontSize: 12, marginTop: 4 }}>
            Original saved title: <code>{originalTitleRef.current}</code>
          </div>
        </div>

        <div className="demo-grid" style={{ marginBottom: 14 }}>
          <div>
            <label className="demo-label" htmlFor="tab-app-label">
              Base tab title
            </label>
            <input
              id="tab-app-label"
              className="demo-input"
              style={{ width: '100%' }}
              value={appLabel}
              onChange={(e) => setAppLabel(e.target.value || 'Inbox')}
              placeholder="Enter tab label..."
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <label className="demo-row" style={{ cursor: 'pointer', fontSize: 14 }}>
              <input
                type="checkbox"
                checked={syncEnabled}
                onChange={(e) => setSyncEnabled(e.target.checked)}
              />
              Sync with <code>document.title</code>
            </label>
          </div>
        </div>

        <div className="demo-row">
          <button type="button" className="demo-btn demo-btn-primary" onClick={handleAddNotification}>
            +1 Notification
          </button>
          <button
            type="button"
            className="demo-btn"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </button>
        </div>
      </div>

      <div className="demo-card">
        <h4 className="demo-title" style={{ fontSize: 15, marginBottom: 10 }}>
          Notifications ({messages.length})
        </h4>
        <div className="demo-stack">
          {messages.map((msg) => (
            <div key={msg.id} className="demo-card-muted demo-between" style={{ padding: '10px 14px' }}>
              <div className="demo-row">
                <span className={`demo-badge ${msg.read ? 'demo-badge-slate' : 'demo-badge-amber'}`}>
                  {msg.read ? 'Read' : 'Unread'}
                </span>
                <span style={{ fontWeight: msg.read ? 400 : 600 }}>{msg.text}</span>
              </div>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => handleToggleRead(msg.id)}
              >
                {msg.read ? 'Mark Unread' : 'Mark Read'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
