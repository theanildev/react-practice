# Debounced Search Effect

**Topic:** 04_UseEffect
**Difficulty:** Intermediate
**Concepts:** `useEffect`, `setTimeout`, cleanup cancellation, debouncing, search filtering

## Problem Statement
Filter a developer glossary using a debounced search effect that compares the raw input with the delayed debounced query and counts how many times the search effect executes.

## Requirements
- Provide a search input bound to `rawQuery` and a selector to adjust the debounce delay (`200ms`, `500ms`, `900ms`).
- Use `useEffect` with `setTimeout` and a `clearTimeout` cleanup so rapid typing cancels pending updates.
- Display both `Raw Input` and `Debounced Query` side by side with a `Typing...` / `Settled` status badge.
- Track and display an `Effect Runs` counter (showing how many debounced searches actually ran vs total keystrokes).
- Filter a sample glossary dataset stored in a helper file (`glossaryData.js`) matching term, category, or definition.
- Include a Clear button to reset the query immediately.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Quickly type `"closure"` (7 keystrokes) | `Keystrokes` jumps by 7, `Debounced Query` waits until pause, then `Effect Runs` increments once |
| Switch delay to `900ms` | Wait period visibly lengthens before results filter |
| Search `"zzzz"` | Shows friendly empty-state message with no matching terms |

## Key Concepts Explained
- **Why debounce:** Without debouncing, typing a 10-character query fires 10 API requests or heavy calculations. Debouncing waits for the user to pause.
- **Cancellation via cleanup:** Every time `rawQuery` changes, React runs the previous effect's cleanup (`clearTimeout(timerId)`) before scheduling a new timeout.
- **Raw vs committed state:** Keeping the input controlled by `rawQuery` makes typing feel instant while `debouncedQuery` safely lags behind for expensive work.
