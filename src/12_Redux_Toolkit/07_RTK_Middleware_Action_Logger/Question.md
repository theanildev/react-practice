# RTK Custom Middleware Action Logger

**Topic:** 12_Redux_Toolkit
**Difficulty:** Advanced
**Concepts:** Custom Redux Middleware, getDefaultMiddleware().concat(), Action Inspector, State Snapshots

## Problem Statement
Write custom Redux middleware that intercepts every dispatched action, records its timestamp and resulting state snapshot, and renders a live in-UI inspector panel.

## Requirements
- Create `loggerMiddleware.js` implementing the standard `(storeAPI) => (next) => (action) => ...` curried middleware signature.
- Capture each action's `type`, `payload`, `timestamp`, execution duration (ms), and next state snapshot without dispatching extra actions inside the middleware (preventing infinite recursion).
- Attach the middleware inside `store.js` using `getDefaultMiddleware().concat(loggerMiddleware)`.
- Create a small interactive task slice (`tasksSlice.js`) to generate real dispatched actions (`addTask`, `toggleTask`, `removeTask`, `resetTasks`).
- Display a live inspector panel showing each logged entry expandable/readable with a **Clear Log** button.

## Sample Input / Expected Output
| User Action | Logger Inspector Entry |
| --- | --- |
| Add task "Ship release" | `tasks/addTask` · timestamp · duration · snapshot with updated `items` array |
| Toggle task checkbox | `tasks/toggleTask` · payload = task ID · `done` flips |
| Click `Clear Log` | Clears inspector entries without resetting Redux state |

## Key Concepts Explained
- **Middleware Pipeline**: Every dispatched action flows through `(storeAPI) => (next) => (action) => ...`. Calling `next(action)` forwards it to the next middleware or reducer.
- **Before vs. After Snapshots**: Reading `storeAPI.getState()` after `next(action)` gives you the updated state produced by the reducer.
- **Avoiding Recursion**: Streaming log entries through a listener registry (instead of calling `storeAPI.dispatch(...)` inside the logger) avoids infinite dispatch loops.
