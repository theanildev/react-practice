import { useState, useCallback, useEffect } from 'react';

/**
 * Syncs React state with window.localStorage using JSON serialization and try/catch safety.
 * Returns [value, setValue, resetValue].
 */
export function useLocalStorage(key, initialValue) {
  const readValue = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initialValue;
      return JSON.parse(raw);
    } catch (err) {
      console.warn(`useLocalStorage: failed reading key "${key}"`, err);
      return initialValue;
    }
  }, [key, initialValue]);

  // Lazy initializer ensures JSON.parse runs only on first render
  const [storedValue, setStoredValue] = useState(readValue);

  const setValue = useCallback(
    (valueOrFn) => {
      setStoredValue((prev) => {
        const nextValue = typeof valueOrFn === 'function' ? valueOrFn(prev) : valueOrFn;
        try {
          window.localStorage.setItem(key, JSON.stringify(nextValue));
        } catch (err) {
          console.warn(`useLocalStorage: failed writing key "${key}"`, err);
        }
        return nextValue;
      });
    },
    [key]
  );

  const resetValue = useCallback(() => {
    setStoredValue(initialValue);
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      console.warn(`useLocalStorage: failed removing key "${key}"`, err);
    }
  }, [key, initialValue]);

  // Sync changes made from other browser tabs on the same origin
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== key) return;
      try {
        setStoredValue(event.newValue === null ? initialValue : JSON.parse(event.newValue));
      } catch {
        setStoredValue(initialValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue]);

  return [storedValue, setValue, resetValue];
}
