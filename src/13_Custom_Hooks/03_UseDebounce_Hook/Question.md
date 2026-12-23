# useDebounce Custom Hook

**Topic:** 13_Custom_Hooks
**Difficulty:** Intermediate
**Concepts:** Custom Hooks, `useEffect`, `setTimeout` Cleanup, Performance Optimization, Live Search

## Problem Statement
Implement a `useDebounce` custom hook that delays updating a value until the user stops typing, and compare the instant query against the debounced query while filtering React libraries.

## Requirements
- Create `useDebounce.js` accepting `(value, delay = 400)` and returning the debounced value.
- Clear the pending `setTimeout` inside the `useEffect` cleanup function whenever `value` or `delay` changes or the component unmounts.
- Let users adjust the debounce delay (e.g., `150ms`, `400ms`, `800ms`, `1200ms`).
- Display both the instant query and the debounced query side by side, along with a counter showing how many "API searches" were saved.
- Filter a list of popular React libraries using the debounced value and show a subtle "Waiting for pause..." status badge while they differ.

## Sample Input / Expected Output
| User Action | Instant Query | Debounced Query (500ms) | Search Count |
| --- | --- | --- | --- |
| Quickly type `redux` (5 keys) | `r` → `re` → `red` → `redu` → `redux` | Updates once to `redux` after 500ms pause | 1 instead of 5 |
| Click **Clear** | `""` | Resets after delay to `""` | Shows all libraries |

## Key Concepts Explained
- **Why Debounce?** Firing an API call on every keystroke wastes bandwidth and risks out-of-order responses.
- **Effect Cleanup:** Returning `() => clearTimeout(timer)` cancels the previous timer before starting a new one.
- **Derived Pending State:** Checking `query !== debouncedQuery` cleanly tells the UI whether a debounced update is still queued.
