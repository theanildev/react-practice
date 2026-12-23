import React, { useState, useRef, useEffect, useCallback } from 'react';

const MAX_BARS = 36;

export default function Solution() {
  const [delay, setDelay] = useState(400);
  const [text, setText] = useState('');
  const [sliderVal, setSliderVal] = useState(50);

  const [counts, setCounts] = useState({ raw: 0, debounced: 0, throttled: 0 });
  const [timeline, setTimeline] = useState([]);

  const debounceTimerRef = useRef(null);
  const throttleTimerRef = useRef(null);
  const lastThrottleRunRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearTimeout(debounceTimerRef.current);
      clearTimeout(throttleTimerRef.current);
    };
  }, []);

  const pushMarker = useCallback((type) => {
    if (!mountedRef.current) return;
    setTimeline((prev) => {
      const next = [...prev, { id: `${Date.now()}-${Math.random()}`, type }];
      return next.length > MAX_BARS ? next.slice(next.length - MAX_BARS) : next;
    });
  }, []);

  const triggerEvent = useCallback(() => {
    // 1. Raw: fires immediately on every single event
    setCounts((prev) => ({ ...prev, raw: prev.raw + 1 }));
    pushMarker('raw');

    // 2. Debounce: reset timer each time; fire once activity pauses
    clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      setCounts((prev) => ({ ...prev, debounced: prev.debounced + 1 }));
      pushMarker('debounced');
    }, delay);

    // 3. Throttle: fire at most once per `delay` ms window
    const now = Date.now();
    const remaining = delay - (now - lastThrottleRunRef.current);
    if (remaining <= 0) {
      lastThrottleRunRef.current = now;
      setCounts((prev) => ({ ...prev, throttled: prev.throttled + 1 }));
      pushMarker('throttled');
    } else if (!throttleTimerRef.current) {
      throttleTimerRef.current = setTimeout(() => {
        throttleTimerRef.current = null;
        lastThrottleRunRef.current = Date.now();
        if (!mountedRef.current) return;
        setCounts((prev) => ({ ...prev, throttled: prev.throttled + 1 }));
        pushMarker('throttled');
      }, remaining);
    }
  }, [delay, pushMarker]);

  const handleReset = () => {
    clearTimeout(debounceTimerRef.current);
    clearTimeout(throttleTimerRef.current);
    throttleTimerRef.current = null;
    lastThrottleRunRef.current = 0;
    setCounts({ raw: 0, debounced: 0, throttled: 0 });
    setTimeline([]);
    setText('');
  };

  const renderLane = (title, type, color, count, desc) => (
    <div className="demo-card-muted">
      <div className="demo-between" style={{ marginBottom: 6 }}>
        <div>
          <strong>{title}</strong>{' '}
          <span className="demo-muted" style={{ fontSize: 12 }}>— {desc}</span>
        </div>
        <span className="demo-badge" style={{ background: color, color: '#fff' }}>
          {count} calls
        </span>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${MAX_BARS}, minmax(0, 1fr))`,
          gap: 3,
          height: 22,
          alignItems: 'center',
        }}
      >
        {Array.from({ length: MAX_BARS }).map((_, idx) => {
          const item = timeline[idx];
          const active = item && item.type === type;
          return (
            <div
              key={idx}
              style={{
                height: active ? 20 : 6,
                borderRadius: 3,
                background: active ? color : '#e2e8f0',
                transition: 'height 0.12s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Debounce vs Throttle Visualizer</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Type, drag the slider, or sweep across the tracking pad to compare firing patterns.
            </p>
          </div>
          <button className="demo-btn demo-btn-sm" onClick={handleReset}>
            Reset Stats
          </button>
        </div>

        <div className="demo-row" style={{ marginTop: 14 }}>
          <label className="demo-label" htmlFor="dt-delay" style={{ marginBottom: 0 }}>
            Interval / Delay: <strong>{delay}ms</strong>
          </label>
          <input
            id="dt-delay"
            type="range"
            min={200}
            max={1000}
            step={50}
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
          />
        </div>

        <div className="demo-grid" style={{ marginTop: 14 }}>
          <div>
            <label className="demo-label" htmlFor="dt-input">Type Rapidly</label>
            <input
              id="dt-input"
              className="demo-input"
              style={{ width: '100%' }}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                triggerEvent();
              }}
              placeholder="Mash keys here..."
            />
          </div>

          <div>
            <label className="demo-label" htmlFor="dt-slider">Drag Slider ({sliderVal})</label>
            <input
              id="dt-slider"
              type="range"
              min={0}
              max={100}
              style={{ width: '100%', marginTop: 8 }}
              value={sliderVal}
              onChange={(e) => {
                setSliderVal(Number(e.target.value));
                triggerEvent();
              }}
            />
          </div>
        </div>

        <div
          onMouseMove={triggerEvent}
          className="demo-card-muted"
          style={{
            marginTop: 14,
            textAlign: 'center',
            padding: '26px 16px',
            borderStyle: 'dashed',
            borderWidth: 2,
            borderColor: '#94a3b8',
            cursor: 'crosshair',
            userSelect: 'none',
          }}
        >
          <strong>Move your mouse rapidly inside this pad</strong>
          <div className="demo-muted">Every pointermove event enters Raw, Debounce, and Throttle pipelines.</div>
        </div>
      </div>

      <div className="demo-card demo-stack">
        {renderLane('Raw', 'raw', '#64748b', counts.raw, 'fires on every event')}
        {renderLane('Debounced', 'debounced', '#4f46e5', counts.debounced, `waits ${delay}ms of silence`)}
        {renderLane('Throttled', 'throttled', '#059669', counts.throttled, `at most once per ${delay}ms`)}
      </div>
    </div>
  );
}
