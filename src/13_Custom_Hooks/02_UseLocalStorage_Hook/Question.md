# useLocalStorage Custom Hook

**Topic:** 13_Custom_Hooks
**Difficulty:** Beginner
**Concepts:** Custom Hooks, `localStorage`, JSON Serialization, Error Handling, Lazy State Initialization

## Problem Statement
Create a safe `useLocalStorage` custom hook with JSON serialization, `try/catch` protection, and a reset helper to persist user theme and profile preferences across reloads.

## Requirements
- Create `useLocalStorage.js` accepting `(key, initialValue)` and returning `[storedValue, setValue, resetValue]`.
- Read existing values lazily inside `useState(() => ...)` so `localStorage.getItem` only runs once on mount.
- Wrap all `localStorage` read, write, and remove calls in `try/catch` to handle restricted storage or invalid JSON gracefully.
- Namespace all storage keys with `rp_13_` so they never collide with other apps or exercises.
- Demonstrate persisting a profile object, display name, and accent theme selector with a live JSON preview and reset button.

## Sample Input / Expected Output
| Action | Expected Behavior |
| --- | --- |
| Edit display name to `Maya` | Immediately updates UI and saves JSON under `rp_13_profile` |
| Change theme to `Emerald` | Preview card switches accent style and persists selection |
| Refresh browser tab | Saved name, role, notifications toggle, and theme reload automatically |
| Click **Reset Defaults** | Clears storage key and restores default profile & theme |

## Key Concepts Explained
- **Lazy Initialization:** Passing a function to `useState` prevents parsing JSON on every re-render.
- **Functional Setter Support:** Supporting `setValue((prev) => ...)` matches the built-in `useState` API so developers can use it seamlessly.
- **Defensive Storage Access:** Incognito browsers, storage quotas, or corrupted JSON can throw exceptions; `try/catch` keeps the UI alive.
- **Cross-Tab Sync Awareness:** Listening to the `storage` event keeps multiple open tabs aligned (bonus note included in the hook).
