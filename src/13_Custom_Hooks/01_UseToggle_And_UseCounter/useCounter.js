import { useState, useCallback } from 'react';

/**
 * Manages a bounded numeric counter with configurable initial value, min, max, and step.
 */
export function useCounter({ initial = 0, min = -Infinity, max = Infinity, step = 1 } = {}) {
  const clamp = useCallback(
    (num) => Math.min(max, Math.max(min, num)),
    [min, max]
  );

  const [count, setRawCount] = useState(() => clamp(initial));

  const increment = useCallback(() => {
    setRawCount((prev) => clamp(prev + step));
  }, [clamp, step]);

  const decrement = useCallback(() => {
    setRawCount((prev) => clamp(prev - step));
  }, [clamp, step]);

  const reset = useCallback(() => {
    setRawCount(clamp(initial));
  }, [clamp, initial]);

  const setCount = useCallback(
    (valueOrFn) => {
      setRawCount((prev) => {
        const next = typeof valueOrFn === 'function' ? valueOrFn(prev) : valueOrFn;
        return clamp(next);
      });
    },
    [clamp]
  );

  return {
    count,
    increment,
    decrement,
    reset,
    setCount,
    isAtMin: count <= min,
    isAtMax: count >= max,
  };
}
