# LocalStorage Notes Sync

**Topic:** 04_UseEffect
**Difficulty:** Intermediate
**Concepts:** `useEffect`, `localStorage`, lazy initial state, `try/catch` error handling, debounced save indicator

## Problem Statement
Create an auto-saved scratchpad that loads notes from `localStorage`, persists updates via `useEffect`, displays the last saved timestamp, and includes a clear button.

## Requirements
- Read initial note text lazily inside `useState(() => ...)` using a namespaced key (`rp_04_05_notes`).
- Wrap every `localStorage.getItem`, `setItem`, and `removeItem` call in `try/catch` so restricted browsers or quota errors never crash the app.
- Synchronize changes to `localStorage` inside `useEffect` and record the exact saved timestamp.
- Show live character and word counts alongside a Saved badge.
- Provide a **Clear Note** button that empties the editor and removes the stored entry.
- Handle storage unavailability gracefully by showing a warning alert.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Type `"Buy milk and eggs"` | Shows `Saved at HH:MM:SS`, `17 chars`, `4 words` |
| Reload page or switch question & return | Draft text is restored automatically from `localStorage` |
| Click **Clear Note** | Textarea empties and `localStorage` key is removed |

## Key Concepts Explained
- **Lazy state initialization:** Passing a function to `useState(() => readStorage())` runs the synchronous storage read only once on initial mount instead of on every keystroke.
- **Side-effect safety:** Storage APIs can throw in private browsing modes or when storage quotas fill up, so wrapping them in `try/catch` keeps the UI resilient.
- **Namespaced keys:** Prefixing keys with `rp_04_05_` prevents accidental collisions with other apps or exercises sharing the same origin.
