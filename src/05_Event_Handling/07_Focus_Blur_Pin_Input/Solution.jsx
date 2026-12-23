import React, { useRef, useState } from 'react';

const PIN_LENGTH = 4;
const DEMO_CODE = '2468';

export default function Solution() {
  const [digits, setDigits] = useState(Array(PIN_LENGTH).fill(''));
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const inputRefs = useRef([]);

  const focusBox = (index) => {
    const clamped = Math.max(0, Math.min(PIN_LENGTH - 1, index));
    inputRefs.current[clamped]?.focus();
  };

  const handleChange = (index, e) => {
    const onlyDigits = e.target.value.replace(/\D/g, '');
    if (!onlyDigits) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Take the last typed digit in case a user replaces an existing value.
    const nextDigit = onlyDigits.slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = nextDigit;
      return next;
    });
    setStatusMessage('');

    if (index < PIN_LENGTH - 1) {
      focusBox(index + 1);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        // Clear current box first before stepping back.
        setDigits((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        e.preventDefault();
        setDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
        focusBox(index - 1);
      }
      setStatusMessage('');
      return;
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusBox(index - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, PIN_LENGTH);

    if (!pastedDigits) return;

    const next = Array(PIN_LENGTH).fill('');
    pastedDigits.split('').forEach((char, idx) => {
      next[idx] = char;
    });
    setDigits(next);
    setStatusMessage(`Pasted ${pastedDigits.length} digit(s) from clipboard.`);
    focusBox(Math.min(pastedDigits.length, PIN_LENGTH - 1));
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < PIN_LENGTH) {
      setStatusMessage('Please enter all 4 digits first.');
      focusBox(digits.findIndex((d) => !d));
      return;
    }
    if (code === DEMO_CODE) {
      setStatusMessage('verified');
    } else {
      setStatusMessage('mismatch');
    }
  };

  const handleClear = () => {
    setDigits(Array(PIN_LENGTH).fill(''));
    setStatusMessage('');
    focusBox(0);
  };

  const combinedPin = digits.join('');
  const isComplete = combinedPin.length === PIN_LENGTH;

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Focus &amp; Blur 4-Digit PIN Input</h3>
            <p className="demo-subtitle">
              Try typing digits, pressing Backspace, arrow keys, or pasting <code>{DEMO_CODE}</code>.
            </p>
          </div>
          <span className={`demo-badge ${focusedIndex !== null ? 'demo-badge' : 'demo-badge-slate'}`}>
            {focusedIndex !== null ? `Focused: Box #${focusedIndex + 1}` : 'Blurred'}
          </span>
        </div>

        <form onSubmit={handleVerify} className="demo-stack" style={{ alignItems: 'flex-start', marginTop: 14 }}>
          <div className="demo-row" style={{ gap: 12 }}>
            {digits.map((digit, index) => {
              const isFocused = focusedIndex === index;
              return (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  aria-label={`PIN digit ${index + 1}`}
                  value={digit}
                  onFocus={() => setFocusedIndex(index)}
                  onBlur={() => setFocusedIndex(null)}
                  onChange={(e) => handleChange(index, e)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  style={{
                    width: 58,
                    height: 64,
                    textAlign: 'center',
                    fontSize: 26,
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    borderRadius: 10,
                    border: `2px solid ${
                      isFocused ? 'var(--primary)' : digit ? 'var(--success)' : 'var(--border-strong)'
                    }`,
                    background: isFocused ? 'var(--primary-soft)' : '#fff',
                    boxShadow: isFocused ? '0 0 0 3px #c7d2fe' : 'none',
                    outline: 'none',
                    transition: 'all 0.12s ease',
                  }}
                />
              );
            })}
          </div>

          <div className="demo-row">
            <button type="submit" className="demo-btn demo-btn-primary" disabled={!isComplete}>
              Verify PIN
            </button>
            <button type="button" className="demo-btn" onClick={handleClear}>
              Clear
            </button>
            <span className="demo-muted">
              Current value: <code>{combinedPin || '(empty)'}</code> (demo code: <code>{DEMO_CODE}</code>)
            </span>
          </div>
        </form>

        {statusMessage === 'verified' && (
          <div className="demo-alert demo-alert-success" style={{ marginTop: 14 }}>
            PIN verified successfully! All 4 digits matched <code>{DEMO_CODE}</code>.
          </div>
        )}
        {statusMessage === 'mismatch' && (
          <div className="demo-alert demo-alert-error" style={{ marginTop: 14 }}>
            Incorrect PIN (<code>{combinedPin}</code>). Try the demo code <code>{DEMO_CODE}</code>.
          </div>
        )}
        {statusMessage && statusMessage !== 'verified' && statusMessage !== 'mismatch' && (
          <div className="demo-alert demo-alert-info" style={{ marginTop: 14 }}>
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
