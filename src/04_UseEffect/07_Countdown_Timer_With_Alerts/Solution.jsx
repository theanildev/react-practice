import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  { label: '10s Demo', seconds: 10 },
  { label: '1m', seconds: 60 },
  { label: '5m', seconds: 300 },
  { label: '25m Focus', seconds: 1500 },
];

function formatTimer(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function Solution() {
  const [durationSeconds, setDurationSeconds] = useState(60);
  const [remainingSeconds, setRemainingSeconds] = useState(60);
  const [customInput, setCustomInput] = useState('45');
  const [customError, setCustomError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const originalTitleRef = useRef(document.title);

  // Countdown tick effect with automatic stop and interval cleanup.
  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timerId = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [isRunning]);

  // Sync browser tab title during running and completed states.
  useEffect(() => {
    if (isCompleted) {
      document.title = "Time's up! - Countdown";
    } else if (isRunning) {
      document.title = `${formatTimer(remainingSeconds)} - Countdown`;
    } else {
      document.title = originalTitleRef.current;
    }
  }, [isRunning, isCompleted, remainingSeconds]);

  // Always restore original document.title when leaving this demo.
  useEffect(() => {
    const saved = originalTitleRef.current;
    return () => {
      document.title = saved;
    };
  }, []);

  const applyDuration = (seconds) => {
    setIsRunning(false);
    setIsCompleted(false);
    setDurationSeconds(seconds);
    setRemainingSeconds(seconds);
    setCustomError('');
  };

  const handleApplyCustom = (e) => {
    e.preventDefault();
    const parsed = Number(customInput);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 3600) {
      setCustomError('Enter a whole number between 1 and 3600 seconds.');
      return;
    }
    applyDuration(parsed);
  };

  const handleStartPause = () => {
    if (isCompleted || remainingSeconds === 0) {
      setRemainingSeconds(durationSeconds);
      setIsCompleted(false);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsCompleted(false);
    setRemainingSeconds(durationSeconds);
  };

  const elapsed = durationSeconds - remainingSeconds;
  const progressPercent = durationSeconds > 0
    ? Math.min(100, Math.max(0, (elapsed / durationSeconds) * 100))
    : 0;

  const statusBadge = isCompleted
    ? { label: 'Completed', cls: 'demo-badge-green' }
    : isRunning
      ? { label: 'Counting Down', cls: 'demo-badge-amber' }
      : remainingSeconds < durationSeconds
        ? { label: 'Paused', cls: 'demo-badge-slate' }
        : { label: 'Ready', cls: 'demo-badge' };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Countdown Timer With Alerts</h3>
            <p className="demo-subtitle">
              Choose a preset or enter custom seconds, then track progress with tab-title alerts.
            </p>
          </div>
          <span className={`demo-badge ${statusBadge.cls}`}>{statusBadge.label}</span>
        </div>

        {isCompleted && (
          <div className="demo-alert demo-alert-success" style={{ marginBottom: 14 }}>
            <strong>Time&apos;s up!</strong> Your {formatTimer(durationSeconds)} countdown has finished. Click{' '}
            <strong>Restart</strong> or pick a new preset to go again.
          </div>
        )}

        <div className="demo-row" style={{ marginBottom: 14 }}>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={`demo-pill-btn ${durationSeconds === preset.seconds ? 'active' : ''}`}
              onClick={() => applyDuration(preset.seconds)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="demo-card-muted" style={{ textAlign: 'center', padding: '24px 16px', marginBottom: 14 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 48, fontWeight: 700 }}>
            {formatTimer(remainingSeconds)}
          </div>
          <div
            style={{
              height: 10,
              background: 'var(--border)',
              borderRadius: 999,
              overflow: 'hidden',
              marginTop: 14,
            }}
            role="progressbar"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              style={{
                height: '100%',
                width: `${progressPercent}%`,
                background: isCompleted ? 'var(--success)' : 'linear-gradient(90deg, var(--primary), #06b6d4)',
                transition: 'width 0.35s ease',
              }}
            />
          </div>
          <div className="demo-muted" style={{ marginTop: 6 }}>
            {Math.round(progressPercent)}% complete ({formatTimer(elapsed)} elapsed)
          </div>
        </div>

        <div className="demo-between">
          <div className="demo-row">
            <button
              type="button"
              className={`demo-btn ${isRunning ? 'demo-btn-warning' : 'demo-btn-primary'}`}
              onClick={handleStartPause}
            >
              {isRunning ? 'Pause' : isCompleted ? 'Restart' : remainingSeconds < durationSeconds ? 'Resume' : 'Start'}
            </button>
            <button
              type="button"
              className="demo-btn"
              onClick={handleReset}
              disabled={!isRunning && remainingSeconds === durationSeconds && !isCompleted}
            >
              Reset
            </button>
          </div>

          <form className="demo-row" onSubmit={handleApplyCustom}>
            <label htmlFor="custom-seconds" className="demo-muted" style={{ fontWeight: 600 }}>
              Custom (sec):
            </label>
            <input
              id="custom-seconds"
              type="number"
              className="demo-input"
              style={{ width: 90 }}
              min={1}
              max={3600}
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
            />
            <button type="submit" className="demo-btn demo-btn-sm">
              Apply
            </button>
          </form>
        </div>
        {customError && <div className="demo-error">{customError}</div>}
      </div>
    </div>
  );
}
