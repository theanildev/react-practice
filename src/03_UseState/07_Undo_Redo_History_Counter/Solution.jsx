import React, { useState } from 'react';

const INITIAL_HISTORY = {
  past: [],
  present: 0,
  future: [],
};

export default function Solution() {
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [customInput, setCustomInput] = useState('10');

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  // Commit a new value immutably and clear the redo branch (future)
  const applyValue = (nextValue) => {
    setHistory((prev) => {
      if (nextValue === prev.present) return prev;
      return {
        past: [...prev.past, prev.present],
        present: nextValue,
        future: [],
      };
    });
  };

  const handleDelta = (delta) => {
    setHistory((prev) => ({
      past: [...prev.past, prev.present],
      present: prev.present + delta,
      future: [],
    }));
  };

  const handleUndo = () => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      const newPast = prev.past.slice(0, -1);
      return {
        past: newPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  };

  const handleRedo = () => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      const newFuture = prev.future.slice(1);
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: newFuture,
      };
    });
  };

  const handleApplyCustom = (e) => {
    e.preventDefault();
    const parsed = Number(customInput);
    if (Number.isNaN(parsed)) return;
    applyValue(parsed);
  };

  const handleReset = () => {
    setHistory(INITIAL_HISTORY);
  };

  return (
    <div className="demo-stack">
      {/* Main Value + Controls */}
      <div className="demo-card demo-stack" style={{ textAlign: 'center' }}>
        <span className="demo-muted">Present Value</span>
        <div style={{ fontSize: 52, fontWeight: 800, color: '#0f172a' }}>
          {history.present}
        </div>

        <div className="demo-row" style={{ justifyContent: 'center' }}>
          <button type="button" className="demo-btn" onClick={() => handleDelta(-1)}>
            -1
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-primary"
            onClick={() => handleDelta(1)}
          >
            +1
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-success"
            onClick={() => handleDelta(5)}
          >
            +5
          </button>
        </div>

        <div className="demo-row" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="demo-btn"
            disabled={!canUndo}
            onClick={handleUndo}
          >
            Undo ({history.past.length})
          </button>
          <button
            type="button"
            className="demo-btn"
            disabled={!canRedo}
            onClick={handleRedo}
          >
            Redo ({history.future.length})
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-danger demo-btn-sm"
            disabled={history.past.length === 0 && history.future.length === 0 && history.present === 0}
            onClick={handleReset}
          >
            Reset Stack
          </button>
        </div>
      </div>

      {/* Custom Value Setter */}
      <form className="demo-card-muted demo-row" onSubmit={handleApplyCustom}>
        <label className="demo-label" htmlFor="custom-history-val" style={{ marginBottom: 0 }}>
          Set Custom Value:
        </label>
        <input
          id="custom-history-val"
          type="number"
          className="demo-input"
          style={{ width: 120 }}
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
        />
        <button type="submit" className="demo-btn demo-btn-primary demo-btn-sm">
          Apply
        </button>
      </form>

      {/* Visual History Timeline */}
      <div className="demo-card demo-stack">
        <div className="demo-between">
          <h4 className="demo-title" style={{ marginBottom: 0 }}>
            History Timeline
          </h4>
          <span className="demo-muted">
            Past (slate) → Present (indigo) → Future (amber)
          </span>
        </div>

        <div className="demo-row">
          {history.past.map((val, idx) => (
            <span key={`past-${idx}`} className="demo-badge demo-badge-slate">
              {val}
            </span>
          ))}

          <span className="demo-badge" style={{ fontSize: 14, padding: '4px 12px' }}>
            {history.present} (now)
          </span>

          {history.future.map((val, idx) => (
            <span key={`future-${idx}`} className="demo-badge demo-badge-amber">
              {val}
            </span>
          ))}
        </div>

        <pre className="demo-pre">{JSON.stringify(history, null, 2)}</pre>
      </div>
    </div>
  );
}
