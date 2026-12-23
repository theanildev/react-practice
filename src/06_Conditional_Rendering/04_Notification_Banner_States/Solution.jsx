import React, { useState } from 'react';

const BANNERS = [
  {
    id: 'info',
    type: 'info',
    label: 'Info',
    title: 'Scheduled maintenance',
    message: 'Read-only mode will run Sunday from 02:00 to 02:15 UTC.',
  },
  {
    id: 'success',
    type: 'success',
    label: 'Success',
    title: 'Deployment complete',
    message: 'Build v2.14.0 is now live with zero downtime.',
  },
  {
    id: 'warning',
    type: 'warning',
    label: 'Warning',
    title: 'API quota at 85%',
    message: 'You are nearing your monthly request limit. Consider caching hot endpoints.',
  },
  {
    id: 'error',
    type: 'error',
    label: 'Error',
    title: 'Webhook delivery failed',
    message: 'Endpoint returned HTTP 503 three times. Automatic retry paused.',
  },
];

const BADGE_MAP = {
  info: 'demo-badge',
  success: 'demo-badge-green',
  warning: 'demo-badge-amber',
  error: 'demo-badge-red',
};

export default function Solution() {
  const [filter, setFilter] = useState('all');
  const [dismissedIds, setDismissedIds] = useState([]);

  const activeBanners = BANNERS.filter((b) => !dismissedIds.includes(b.id));
  const visibleBanners = filter === 'all'
    ? activeBanners
    : activeBanners.filter((b) => b.type === filter);

  const handleDismiss = (id) => {
    setDismissedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleRestoreAll = () => {
    setDismissedIds([]);
    setFilter('all');
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 14 }}>
          <div>
            <h3 className="demo-title">Notification Banner States</h3>
            <p className="demo-subtitle">
              Switch severity filters, dismiss individual alerts, or restore everything at once.
            </p>
          </div>
          <div className="demo-row">
            <span className="demo-badge demo-badge-slate">
              Active: {activeBanners.length} / {BANNERS.length}
            </span>
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={handleRestoreAll}
              disabled={dismissedIds.length === 0}
            >
              Restore All
            </button>
          </div>
        </div>

        <div className="demo-row" style={{ marginBottom: 14 }}>
          {['all', 'info', 'success', 'warning', 'error'].map((key) => (
            <button
              key={key}
              type="button"
              className={`demo-pill-btn ${filter === key ? 'active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>

        {activeBanners.length === 0 ? (
          <div className="demo-card-muted" style={{ textAlign: 'center', padding: 28 }}>
            <h4 style={{ margin: '0 0 6px' }}>All caught up!</h4>
            <p className="demo-muted" style={{ margin: '0 0 14px' }}>
              Every notification banner has been dismissed.
            </p>
            <button type="button" className="demo-btn demo-btn-primary" onClick={handleRestoreAll}>
              Restore All Banners
            </button>
          </div>
        ) : visibleBanners.length === 0 ? (
          <div className="demo-alert demo-alert-info">
            The <strong>{filter}</strong> banner is currently dismissed. Switch to <strong>All</strong> or click <strong>Restore All</strong>.
          </div>
        ) : (
          <div className="demo-stack">
            {visibleBanners.map((banner) => (
              <div
                key={banner.id}
                className={`demo-alert demo-alert-${banner.type} demo-between`}
                role="status"
              >
                <div>
                  <div className="demo-row" style={{ marginBottom: 4 }}>
                    <span className={`demo-badge ${BADGE_MAP[banner.type]}`}>{banner.label}</span>
                    <strong>{banner.title}</strong>
                  </div>
                  <div>{banner.message}</div>
                </div>
                <button
                  type="button"
                  className="demo-btn demo-btn-sm"
                  onClick={() => handleDismiss(banner.id)}
                  aria-label={`Dismiss ${banner.label} banner`}
                >
                  × Dismiss
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
