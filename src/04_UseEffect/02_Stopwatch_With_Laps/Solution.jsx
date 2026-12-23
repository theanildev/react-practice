import React, { useEffect, useRef, useState } from 'react';
import { formatStopwatch } from './formatTime';

export default function Solution() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  // Stores the virtual timestamp representing when elapsedMs would have been 0.
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    // Re-anchor against Date.now() so resuming continues seamlessly without drift.
    startTimeRef.current = Date.now() - elapsedMs;

    const timerId = setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 30);

    return () => {
      clearInterval(timerId);
    };
    // We intentionally only restart the interval when isRunning toggles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const handleToggle = () => {
    if (isRunning) {
      // Lock in the exact final reading at the moment of pause.
      setElapsedMs(Date.now() - startTimeRef.current);
      setIsRunning(false);
    } else {
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedMs(0);
    setLaps([]);
  };

  const handleLap = () => {
    const currentTotal = isRunning ? Date.now() - startTimeRef.current : elapsedMs;
    const previousTotal = laps.length > 0 ? laps[0].totalMs : 0;
    const deltaMs = currentTotal - previousTotal;

    const newLap = {
      id: laps.length + 1,
      totalMs: currentTotal,
      deltaMs,
    };

    // Prepend newest lap so the latest entry appears at the top.
    setLaps((prev) => [newLap, ...prev]);
  };

  const deltas = laps.map((lap) => lap.deltaMs);
  const fastestDelta = laps.length >= 2 ? Math.min(...deltas) : null;
  const slowestDelta = laps.length >= 2 ? Math.max(...deltas) : null;

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Stopwatch With Laps</h3>
            <p className="demo-subtitle">
              Drift-free timing anchored to <code>Date.now()</code> with automatic interval cleanup.
            </p>
          </div>
          <span className={`demo-badge ${isRunning ? 'demo-badge-green' : 'demo-badge-slate'}`}>
            {isRunning ? 'Timing' : elapsedMs > 0 ? 'Paused' : 'Ready'}
          </span>
        </div>

        <div className="demo-card-muted" style={{ textAlign: 'center', padding: '28px 16px', marginBottom: 14 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 44, fontWeight: 700 }}>
            {formatStopwatch(elapsedMs)}
          </div>
        </div>

        <div className="demo-row">
          <button
            type="button"
            className={`demo-btn ${isRunning ? 'demo-btn-warning' : 'demo-btn-primary'}`}
            onClick={handleToggle}
          >
            {isRunning ? 'Pause' : elapsedMs > 0 ? 'Resume' : 'Start'}
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-success"
            onClick={handleLap}
            disabled={!isRunning}
          >
            Lap
          </button>
          <button
            type="button"
            className="demo-btn"
            onClick={handleReset}
            disabled={isRunning || (elapsedMs === 0 && laps.length === 0)}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 10 }}>
          <h4 className="demo-title" style={{ fontSize: 15, margin: 0 }}>
            Recorded Laps ({laps.length})
          </h4>
          {laps.length < 2 && (
            <span className="demo-muted">Record at least 2 laps to highlight fastest &amp; slowest.</span>
          )}
        </div>

        {laps.length === 0 ? (
          <p className="demo-muted" style={{ margin: 0 }}>
            Start the stopwatch and click <strong>Lap</strong> to capture split times.
          </p>
        ) : (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Lap</th>
                  <th>Split (Delta)</th>
                  <th>Total Time</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {laps.map((lap) => {
                  const isFastest = fastestDelta !== null && lap.deltaMs === fastestDelta;
                  const isSlowest = slowestDelta !== null && lap.deltaMs === slowestDelta;

                  return (
                    <tr key={lap.id}>
                      <td>#{lap.id}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>+{formatStopwatch(lap.deltaMs)}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{formatStopwatch(lap.totalMs)}</td>
                      <td>
                        {isFastest && <span className="demo-badge demo-badge-green">Fastest</span>}
                        {!isFastest && isSlowest && <span className="demo-badge demo-badge-red">Slowest</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
