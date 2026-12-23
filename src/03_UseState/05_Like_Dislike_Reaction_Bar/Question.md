# Like / Dislike Reaction Bar

**Topic:** 03_UseState
**Difficulty:** Intermediate
**Concepts:** Functional updater (`setCount(c => c + 1)`), batched state updates, stale snapshot pitfall

## Problem Statement
Build a reaction bar that lets users like or dislike posts while visually demonstrating why functional state updaters beat stale direct updates during batched `+3` clicks.

## Requirements
- Track `likes` and `dislikes` counts with `+1` buttons and live approval percentage.
- Include a side-by-side batched `+3` experiment:
  - **Buggy (`+3 Stale`):** Calls `setStaleLikes(staleLikes + 1)` three times in one click handler — increments by only `1`.
  - **Fixed (`+3 Functional`):** Calls `setFunctionalLikes((c) => c + 1)` three times in one click handler — accurately increments by `3`.
- Display a brief explanation noting why React batches state updates within an event handler.
- Provide a Reset button to clear all counters back to `0`.

## Sample Input / Expected Output
- **Input:** User clicks `"+3 Stale"` once and `"+3 Functional"` once from initial value `0`
- **Output:**
  - Stale counter increases from `0` to `1`
  - Functional counter increases from `0` to `3`

## Key Concepts Explained
- **State Snapshots:** Within a single event handler, a state variable like `staleLikes` keeps the exact snapshot value from the render in which the handler was created.
- **React Batching:** Calling `setState(value + 1)` three times passes the same number (`0 + 1`) three times, so the final value is `1`.
- **Functional Updater Queue:** Passing a function `setState((prev) => prev + 1)` tells React to feed each update the *latest queued state*, so three queued updates become `0 → 1 → 2 → 3`.
