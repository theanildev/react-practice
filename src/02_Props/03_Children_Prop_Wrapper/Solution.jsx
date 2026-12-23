import React, { useState } from 'react';
import PanelCard from './PanelCard';

export default function Solution() {
  const [note, setNote] = useState('Composition keeps UI flexible!');
  const [savedMessage, setSavedMessage] = useState('');

  const handleSave = () => {
    setSavedMessage(`Saved: "${note.trim() || 'Empty note'}"`);
  };

  return (
    <div className="demo-stack">
      <div className="demo-grid">
        {/* 1. Children only */}
        <PanelCard muted>
          <h4 className="demo-title">Children Only</h4>
          <p className="demo-muted" style={{ marginBottom: 0 }}>
            Neither <code>header</code> nor <code>footer</code> was passed, so no extra divider
            bars are rendered.
          </p>
        </PanelCard>

        {/* 2. String header + list children + text footer */}
        <PanelCard
          header={<strong>Weekly Checklist</strong>}
          footer={<span className="demo-muted">2 of 3 completed</span>}
        >
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>Review JSX expressions</li>
            <li>Build reusable props cards</li>
            <li>Practice lifting state up</li>
          </ul>
        </PanelCard>
      </div>

      {/* 3. Rich JSX slots for header, children, and footer */}
      <PanelCard
        header={
          <div className="demo-between">
            <strong>Quick Scratchpad</strong>
            <span className="demo-badge demo-badge-green">Rich JSX Slot</span>
          </div>
        }
        footer={
          <div className="demo-between">
            <span className="demo-muted">
              {savedMessage || 'Click Save to trigger footer action.'}
            </span>
            <div className="demo-row">
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => {
                  setNote('');
                  setSavedMessage('');
                }}
              >
                Clear
              </button>
              <button
                type="button"
                className="demo-btn demo-btn-primary demo-btn-sm"
                onClick={handleSave}
              >
                Save Note
              </button>
            </div>
          </div>
        }
      >
        <label className="demo-label" htmlFor="panel-note">
          Your Note
        </label>
        <input
          id="panel-note"
          className="demo-input"
          style={{ width: '100%' }}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </PanelCard>
    </div>
  );
}
