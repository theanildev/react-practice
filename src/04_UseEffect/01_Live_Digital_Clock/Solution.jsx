import React, { useEffect, useState } from 'react';

/**
 * Formats a Date object into a zero-padded HH:MM:SS string
 * for either 12-hour or 24-hour display mode.
 */
function formatClockTime(date, is24Hour) {
  const rawHours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  if (is24Hour) {
    return `${String(rawHours).padStart(2, '0')}:${minutes}:${seconds}`;
  }

  const period = rawHours >= 12 ? 'PM' : 'AM';
  const hours12 = rawHours % 12 || 12;
  return `${String(hours12).padStart(2, '0')}:${minutes}:${seconds} ${period}`;
}

export default function Solution() {
  const [now, setNow] = useState(() => new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [isRunning, setIsRunning] = useState(true);
  const [tickCount, setTickCount] = useState(0);

  // Start a 1-second interval only while the clock is running.
  // Cleaning up prevents duplicate intervals in React StrictMode and on unmount.
  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timerId = setInterval(() => {
      setNow(new Date());
      setTickCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [isRunning]);

  const handleToggleRunning = () => {
    if (!isRunning) {
      // Immediately snap back to the current time when resuming.
      setNow(new Date());
    }
    setIsRunning((prev) => !prev);
  };

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Live Digital Clock</h3>
            <p className="demo-subtitle">
              Synced with <code>setInterval</code> and cleaned up automatically via <code>useEffect</code>.
            </p>
          </div>
          <span className={`demo-badge ${isRunning ? 'demo-badge-green' : 'demo-badge-amber'}`}>
            {isRunning ? 'Running' : 'Paused'}
          </span>
        </div>

        <div className="demo-card-muted" style={{ textAlign: 'center', padding: '28px 16px', marginBottom: 14 }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: 'var(--text)',
            }}
          >
            {formatClockTime(now, is24Hour)}
          </div>
          <div className="demo-muted" style={{ marginTop: 6 }}>
            {formattedDate}
          </div>
        </div>

        <div className="demo-between">
          <div className="demo-row">
            <button
              type="button"
              className={`demo-btn ${isRunning ? 'demo-btn-warning' : 'demo-btn-success'}`}
              onClick={handleToggleRunning}
            >
              {isRunning ? 'Pause' : 'Resume'}
            </button>
            <button
              type="button"
              className="demo-btn"
              onClick={() => setIs24Hour((prev) => !prev)}
            >
              Switch to {is24Hour ? '12-Hour' : '24-Hour'}
            </button>
          </div>
          <span className="demo-badge demo-badge-slate">Ticks: {tickCount}</span>
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        <strong>Tip:</strong> Switching between 12-hour and 24-hour formats does not restart the interval because{' '}
        <code>is24Hour</code> is not in the <code>useEffect</code> dependency array.
      </div>
    </div>
  );
}
