import React, { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'rp_04_05_notes';
const META_KEY = 'rp_04_05_notes_saved_at';

function readStoredValue(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value !== null ? value : fallback;
  } catch {
    return fallback;
  }
}

export default function Solution() {
  // Lazy initializer reads localStorage only once on mount.
  const [note, setNote] = useState(() => readStoredValue(STORAGE_KEY, ''));
  const [savedAt, setSavedAt] = useState(() => readStoredValue(META_KEY, ''));
  const [storageError, setStorageError] = useState('');
  const [saveStatus, setSaveStatus] = useState('Synced');
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    // Skip re-saving on the very first mount since we just loaded from storage.
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return undefined;
    }

    setSaveStatus('Saving...');

    const timeoutId = setTimeout(() => {
      try {
        if (note.length === 0) {
          window.localStorage.removeItem(STORAGE_KEY);
          window.localStorage.removeItem(META_KEY);
          setSavedAt('');
          setSaveStatus('Cleared');
        } else {
          const timestamp = new Date().toLocaleTimeString();
          window.localStorage.setItem(STORAGE_KEY, note);
          window.localStorage.setItem(META_KEY, timestamp);
          setSavedAt(timestamp);
          setSaveStatus('Saved');
        }
        setStorageError('');
      } catch (err) {
        setStorageError(`Could not access localStorage: ${err.message}`);
        setSaveStatus('Error');
      }
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [note]);

  const handleClear = () => {
    setNote('');
    setSavedAt('');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(META_KEY);
      setStorageError('');
      setSaveStatus('Cleared');
    } catch (err) {
      setStorageError(`Could not clear localStorage: ${err.message}`);
      setSaveStatus('Error');
    }
  };

  const wordCount = note.trim() ? note.trim().split(/\s+/).length : 0;
  const charCount = note.length;

  const badgeClass =
    saveStatus === 'Error'
      ? 'demo-badge-red'
      : saveStatus === 'Saving...'
        ? 'demo-badge-amber'
        : 'demo-badge-green';

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">LocalStorage Notes Sync</h3>
            <p className="demo-subtitle">
              Auto-saves your scratchpad to <code>{STORAGE_KEY}</code> with a short debounce.
            </p>
          </div>
          <span className={`demo-badge ${badgeClass}`}>{saveStatus}</span>
        </div>

        {storageError && (
          <div className="demo-alert demo-alert-warning" style={{ marginBottom: 12 }}>
            {storageError}
          </div>
        )}

        <label className="demo-label" htmlFor="scratchpad-notes">
          Scratchpad Note
        </label>
        <textarea
          id="scratchpad-notes"
          className="demo-textarea"
          rows={7}
          style={{ width: '100%', resize: 'vertical' }}
          placeholder="Start typing a note... reload or switch questions and come back to verify persistence."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <div className="demo-between" style={{ marginTop: 12 }}>
          <div className="demo-row">
            <span className="demo-badge demo-badge-slate">{charCount} chars</span>
            <span className="demo-badge demo-badge-slate">{wordCount} words</span>
            {savedAt && <span className="demo-muted">Last saved at {savedAt}</span>}
          </div>
          <button
            type="button"
            className="demo-btn demo-btn-danger demo-btn-sm"
            onClick={handleClear}
            disabled={note.length === 0 && !savedAt}
          >
            Clear Note
          </button>
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        <strong>Try it:</strong> Type a few lines, wait for the green <strong>Saved</strong> badge, then refresh the page. Your note returns via the lazy <code>useState</code> initializer.
      </div>
    </div>
  );
}
