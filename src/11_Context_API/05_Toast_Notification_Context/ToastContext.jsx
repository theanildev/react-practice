import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);
const AUTO_DISMISS_MS = 3500;

const ALERT_CLASS_BY_TYPE = {
  info: 'demo-alert-info',
  success: 'demo-alert-success',
  warning: 'demo-alert-warning',
  error: 'demo-alert-error',
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());
  const nextIdRef = useRef(1);

  const dismissToast = useCallback((id) => {
    const timerId = timersRef.current.get(id);
    if (timerId) {
      clearTimeout(timerId);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info') => {
      const id = nextIdRef.current++;
      const newToast = { id, message, type };

      setToasts((prev) => [...prev, newToast]);

      const timerId = setTimeout(() => {
        timersRef.current.delete(id);
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, AUTO_DISMISS_MS);

      timersRef.current.set(id, timerId);
    },
    []
  );

  // Cancel all pending timers if the provider unmounts early
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const value = useMemo(() => ({ showToast, dismissToast, toasts }), [showToast, dismissToast, toasts]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Scoped toast stack inside the demo card */}
      {toasts.length > 0 && (
        <div className="demo-stack" style={{ marginTop: 12 }} aria-live="polite">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`demo-alert demo-between ${ALERT_CLASS_BY_TYPE[toast.type] || 'demo-alert-info'}`}
            >
              <span>
                <strong style={{ textTransform: 'capitalize' }}>{toast.type}:</strong> {toast.message}
              </span>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => dismissToast(toast.id)}
              >
                Dismiss
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used inside a <ToastProvider>.');
  }
  return ctx;
}
