/**
 * Creates a custom Redux middleware + lightweight subscription registry.
 * Using a listener callback keeps the middleware side-effect free from
 * recursive store.dispatch() calls.
 */
export function createActionLogger() {
  let entries = [];
  let nextId = 1;
  const listeners = new Set();

  const notify = () => {
    listeners.forEach((fn) => fn(entries));
  };

  const middleware = (storeAPI) => (next) => (action) => {
    const start = performance.now();
    const result = next(action);
    const durationMs = Number((performance.now() - start).toFixed(2));

    const entry = {
      id: nextId++,
      type: action.type,
      payload: action.payload,
      timestamp: new Date().toLocaleTimeString(),
      durationMs,
      snapshot: storeAPI.getState(),
    };

    entries = [entry, ...entries].slice(0, 20);
    notify();

    return result;
  };

  return {
    middleware,
    getEntries: () => entries,
    clear: () => {
      entries = [];
      notify();
    },
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
