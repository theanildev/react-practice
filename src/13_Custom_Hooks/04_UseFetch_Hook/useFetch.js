import { useState, useEffect, useCallback } from 'react';

const MOCK_DATASETS = {
  users: [
    { id: 1, name: 'Leanne Graham', email: 'leanne@example.com', company: 'Romaguera-Crona' },
    { id: 2, name: 'Ervin Howell', email: 'ervin@example.com', company: 'Deckow-Crist' },
    { id: 3, name: 'Clementine Bauch', email: 'clem@example.com', company: 'Romaguera-Jacobson' },
    { id: 4, name: 'Patricia Lebsack', email: 'patricia@example.com', company: 'Robel-Corkery' },
  ],
  posts: [
    { id: 101, title: 'Understanding AbortController in React', author: 'Leanne' },
    { id: 102, title: 'Why Custom Hooks Beat Copy-Paste Effects', author: 'Ervin' },
    { id: 103, title: 'Handling Loading & Error States Cleanly', author: 'Clementine' },
    { id: 104, title: 'Preventing Race Conditions on Fast Navigation', author: 'Patricia' },
  ],
};

/**
 * Reusable data-fetching hook with AbortController cleanup, mock mode support,
 * and a manual refetch trigger.
 */
export function useFetch(url, { mode = 'mock', resource = 'users', simulateError = false } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  const refetch = useCallback(() => {
    setReloadCount((c) => c + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let timerId = null;

    setLoading(true);
    setError(null);

    const runMockFetch = () =>
      new Promise((resolve, reject) => {
        timerId = setTimeout(() => {
          if (controller.signal.aborted) {
            reject(new DOMException('Aborted', 'AbortError'));
            return;
          }
          if (simulateError) {
            reject(new Error('Simulated 500 server error. Toggle off or click Refetch.'));
            return;
          }
          resolve(MOCK_DATASETS[resource] || []);
        }, 450);

        controller.signal.addEventListener(
          'abort',
          () => {
            clearTimeout(timerId);
            reject(new DOMException('Aborted', 'AbortError'));
          },
          { once: true }
        );
      });

    const load = async () => {
      try {
        let result;
        if (mode === 'mock') {
          result = await runMockFetch();
        } else {
          if (simulateError) {
            throw new Error('Simulated error enabled before calling live endpoint.');
          }
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}: ${res.statusText}`);
          }
          result = await res.json();
        }

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err) {
        // Ignore intentional aborts caused by unmount or switching URLs
        if (err.name === 'AbortError') return;
        setError(err.message || 'Unknown error occurred');
        setData(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      controller.abort();
      if (timerId) clearTimeout(timerId);
    };
  }, [url, mode, resource, simulateError, reloadCount]);

  return { data, loading, error, refetch };
}
