import { useState, useCallback } from 'react';

/**
 * Manages a boolean state with convenient toggle, setTrue, and setFalse helpers.
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(Boolean(initialValue));

  // Memoize callbacks so child components receive stable function references
  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);

  return [value, toggle, setTrue, setFalse];
}
