# Split Context Performance Pattern

**Topic:** 11_Context_API
**Difficulty:** Advanced
**Concepts:** Split Context, CounterStateContext, CounterDispatchContext, React.memo, Render Counting

## Problem Statement
Split `CounterStateContext` and `CounterDispatchContext` to prevent dispatch-only button components from re-rendering whenever the counter value changes.

## Requirements
- Create `CounterContext.jsx` with two separate contexts: `CounterStateContext` (holds `{ count }`) and `CounterDispatchContext` (holds the stable `dispatch` function from `useReducer`).
- Export `useCounterState()` and `useCounterDispatch()` custom hooks.
- Build a state-reading display component (`CounterDisplay`) and a `React.memo`-wrapped dispatch-only control component (`CounterControls`).
- Display live render counters inside both components using `useRef` so learners can observe the difference on every click.

## Sample Input / Expected Output
| User Action | `CounterDisplay` Renders | `CounterControls` Renders |
| --- | --- | --- |
| Initial mount | 1 | 1 |
| Click `+1` five times | 6 (re-renders each time) | Still 1 (skipped!) |
| Click `Reset` | 7 | Still 1 (skipped!) |

## Key Concepts Explained
- **Single Context Pitfall**: Combining `{ state, dispatch }` in one context forces every consumer — even buttons that only call `dispatch` — to re-render whenever `state` updates.
- **Stable `dispatch` Identity**: React guarantees `dispatch` returned by `useReducer` never changes across renders, making it an ideal separate context value.
- **Split Contexts + `React.memo`**: Consumers reading only `CounterDispatchContext` stay completely idle when `count` changes.
