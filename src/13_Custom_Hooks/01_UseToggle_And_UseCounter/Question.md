# useToggle and useCounter Custom Hooks

**Topic:** 13_Custom_Hooks
**Difficulty:** Beginner
**Concepts:** Custom Hooks, `useState`, `useCallback`, Reusable Stateful Logic, Bounds Clamping

## Problem Statement
Build two foundational custom hooks (`useToggle` and `useCounter`) and reuse them across a modal dialog, a dark preview panel, and two independent quantity widgets.

## Requirements
- Create `useToggle.js` returning `[value, toggle, setTrue, setFalse]` with optional initial boolean state.
- Create `useCounter.js` accepting `{ initial = 0, min = -Infinity, max = Infinity, step = 1 }` and returning `{ count, increment, decrement, reset, setCount }`.
- Reuse `useToggle` in at least two distinct UI controls (e.g., modal open/close and dark surface theme toggle).
- Reuse `useCounter` in at least two independent widgets with different `min`, `max`, and `step` options (e.g., cart quantity and guest count).
- Ensure `useCounter` clamps values within `[min, max]` and memoizes handlers with `useCallback`.

## Sample Input / Expected Output
| Control | Action | Expected Output |
| --- | --- | --- |
| Modal `useToggle(false)` | Click **Open Modal** | Modal appears; badge changes to `Open` |
| Dark panel `useToggle(false)` | Click **Toggle Dark Panel** | Card switches to dark background & light text |
| Item Quantity `useCounter({ initial: 1, min: 1, max: 10 })` | Click `-` at `1` | Value stays clamped at `1`; `-` disabled |
| Volume `useCounter({ initial: 50, min: 0, max: 100, step: 10 })` | Click `+` twice | Value moves `50 -> 60 -> 70` |

## Key Concepts Explained
- **Custom Hook Naming:** Every custom hook starts with `use` so React can enforce the Rules of Hooks.
- **State Isolation:** Calling the same hook twice in a component creates completely separate state slots.
- **Functional Updates:** Using `setState((prev) => ...)` avoids stale closures when updates happen rapidly.
- **Clamping Helper:** Centralizing `Math.min(max, Math.max(min, val))` keeps bounds checks consistent across `increment`, `decrement`, and `setCount`.
