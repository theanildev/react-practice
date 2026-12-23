import React, { useRef } from 'react';
import { CounterProvider, useCounterDispatch, useCounterState } from './CounterContext';

// Subscribes ONLY to state -> re-renders whenever count changes
function CounterDisplay() {
  const { count } = useCounterState();
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <strong>State Reader Component</strong>
        <span className="demo-badge demo-badge-amber">Renders: {renderCount.current}</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, textAlign: 'center', padding: '8px 0' }}>
        {count}
      </div>
      <p className="demo-muted" style={{ margin: 0, fontSize: 12 }}>
        Reads <code>useCounterState()</code>, so it updates on every state change.
      </p>
    </div>
  );
}

// Subscribes ONLY to dispatch -> React guarantees dispatch identity never changes
const CounterControls = React.memo(function CounterControls() {
  const dispatch = useCounterDispatch();
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <strong>Dispatch-Only Controls</strong>
        <span className="demo-badge demo-badge-green">Renders: {renderCount.current}</span>
      </div>
      <div className="demo-row">
        <button type="button" className="demo-btn demo-btn-primary demo-btn-sm" onClick={() => dispatch({ type: 'increment' })}>
          +1
        </button>
        <button type="button" className="demo-btn demo-btn-sm" onClick={() => dispatch({ type: 'decrement' })}>
          −1
        </button>
        <button type="button" className="demo-btn demo-btn-success demo-btn-sm" onClick={() => dispatch({ type: 'add5' })}>
          +5
        </button>
        <button type="button" className="demo-btn demo-btn-danger demo-btn-sm" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </div>
      <p className="demo-muted" style={{ margin: 0, fontSize: 12 }}>
        Reads only <code>useCounterDispatch()</code> — notice its render badge stays frozen!
      </p>
    </div>
  );
});

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Split Context Performance</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Click the buttons below and compare render counts between the state reader and dispatch-only controls.
        </p>
      </div>

      <CounterProvider>
        <div className="demo-grid">
          <CounterDisplay />
          <CounterControls />
        </div>
      </CounterProvider>

      <div className="demo-alert demo-alert-info">
        Tip: In React 18 StrictMode (dev), initial mount counts may start at 2 — what matters is that{' '}
        <strong>Dispatch-Only Controls</strong> never increments after clicking buttons.
      </div>
    </div>
  );
}
