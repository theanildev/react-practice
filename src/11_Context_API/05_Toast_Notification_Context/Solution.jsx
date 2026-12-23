import React, { useState } from 'react';
import { ToastProvider, useToast } from './ToastContext';

function ToastTriggers() {
  const { showToast, toasts } = useToast();
  const [customMessage, setCustomMessage] = useState('Profile changes saved!');

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <span className="demo-label" style={{ margin: 0 }}>
          Trigger Notifications (auto-dismiss in 3.5s)
        </span>
        <span className="demo-badge demo-badge-slate">Active: {toasts.length}</span>
      </div>

      <input
        className="demo-input"
        style={{ width: '100%' }}
        value={customMessage}
        onChange={(e) => setCustomMessage(e.target.value)}
        placeholder="Enter custom toast message..."
      />

      <div className="demo-row">
        <button
          type="button"
          className="demo-btn demo-btn-primary demo-btn-sm"
          onClick={() => showToast(customMessage || 'Heads up! Here is an info alert.', 'info')}
        >
          Info Toast
        </button>
        <button
          type="button"
          className="demo-btn demo-btn-success demo-btn-sm"
          onClick={() => showToast(customMessage || 'Operation completed successfully.', 'success')}
        >
          Success Toast
        </button>
        <button
          type="button"
          className="demo-btn demo-btn-warning demo-btn-sm"
          onClick={() => showToast(customMessage || 'Storage space is almost full.', 'warning')}
        >
          Warning Toast
        </button>
        <button
          type="button"
          className="demo-btn demo-btn-danger demo-btn-sm"
          onClick={() => showToast(customMessage || 'Unable to sync right now.', 'error')}
        >
          Error Toast
        </button>
      </div>
    </div>
  );
}

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Toast Notification Context</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Fire stacked notifications with automatic timeout cleanup on manual dismiss or unmount.
        </p>
      </div>
      <ToastProvider>
        <ToastTriggers />
      </ToastProvider>
    </div>
  );
}
