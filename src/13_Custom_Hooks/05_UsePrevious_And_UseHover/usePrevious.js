import { useRef, useEffect } from 'react';

/**
 * Returns the value from the previous render.
 * Because useEffect runs after render, ref.current still holds the old value during render.
 */
export function usePrevious(value) {
  const ref = useRef(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
