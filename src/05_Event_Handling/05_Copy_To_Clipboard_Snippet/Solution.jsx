import React, { useEffect, useRef, useState } from 'react';
import { CODE_SNIPPETS } from './snippets';

/**
 * Uses the async Clipboard API when available, falling back to a temporary
 * off-screen textarea and execCommand('copy') for restricted environments.
 */
async function copyTextSafely(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea method.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function Solution() {
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  const showToast = (message, tone = 'success', activeId = null) => {
    clearTimeout(timerRef.current);
    setCopiedId(activeId);
    setToast({ message, tone });
    timerRef.current = setTimeout(() => {
      setCopiedId(null);
      setToast(null);
    }, 2200);
  };

  const handleCopyClick = async (snippet) => {
    const success = await copyTextSafely(snippet.code);
    if (success) {
      showToast(`Copied "${snippet.title}" to clipboard.`, 'success', snippet.id);
    } else {
      showToast('Clipboard access failed — select text and press Ctrl+C.', 'warning', null);
    }
  };

  const handleManualCopy = (snippet) => {
    showToast(`Manual copy detected inside "${snippet.title}" (onCopy event).`, 'info', snippet.id);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">Copy To Clipboard Snippets</h3>
        <p className="demo-subtitle">
          Click <strong>Copy</strong> on any card, or highlight code and press <code>Ctrl+C</code> to trigger the <code>onCopy</code> listener.
        </p>

        {toast && (
          <div className={`demo-alert demo-alert-${toast.tone}`} style={{ marginBottom: 14 }}>
            {toast.message}
          </div>
        )}

        <div className="demo-stack">
          {CODE_SNIPPETS.map((snippet) => {
            const isCopied = copiedId === snippet.id;
            return (
              <div key={snippet.id} className="demo-card-muted">
                <div className="demo-between" style={{ marginBottom: 8 }}>
                  <div className="demo-row">
                    <strong>{snippet.title}</strong>
                    <span className="demo-badge demo-badge-slate">{snippet.language}</span>
                  </div>
                  <button
                    type="button"
                    className={`demo-btn demo-btn-sm ${isCopied ? 'demo-btn-success' : 'demo-btn-primary'}`}
                    onClick={() => handleCopyClick(snippet)}
                  >
                    {isCopied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <pre className="demo-pre" onCopy={() => handleManualCopy(snippet)}>
                  <code>{snippet.code}</code>
                </pre>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
