# Counter With Limits

**Topic:** 03_UseState
**Difficulty:** Beginner
**Concepts:** `useState`, numeric bounds, functional updates, disabled boundary buttons, conditional alerts

## Problem Statement
Create an interactive counter with configurable minimum and maximum limits, custom step size, disabled boundary buttons, and a warning alert when either limit is reached.

## Requirements
- Track `count`, `min`, `max`, and `step` values using `useState`.
- Provide Increment (`+step`), Decrement (`-step`), and Reset controls.
- Clamp updates cleanly so `count` never goes below `min` or above `max`.
- Disable Decrement when `count <= min` and Increment when `count >= max`.
- Show a clear `demo-alert-warning` banner when either the minimum or maximum limit is reached.

## Sample Input / Expected Output
- **Input:** `min = 0`, `max = 10`, `step = 2`, user clicks `+2` five times
- **Output:** Count reaches `10`, the Increment button becomes disabled, and a warning reads `"Maximum limit (10) reached."`

## Key Concepts Explained
- **Multiple `useState` Hooks:** Independent values (`count`, `step`, `min`, `max`) stay simple and easy to update when stored separately.
- **Clamping State Updates:** `Math.min(max, Math.max(min, next))` guarantees the counter stays valid even when users change `step` or limits mid-session.
- **Derived Boundary Flags:** Compute `atMin = count <= min` and `atMax = count >= max` during render instead of storing redundant booleans in state.
