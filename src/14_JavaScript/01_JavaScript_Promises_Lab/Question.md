# JavaScript Promises Lab

**Topic:** 14_JavaScript
**Difficulty:** Beginner
**Concepts:** Promises, `.then/.catch/.finally`, `Promise.all`, `Promise.race`, Asynchronous Logging

## Problem Statement
Build an interactive runner that executes real JavaScript Promises using `.then/.catch/.finally`, `Promise.all`, and `Promise.race` with a live timestamped log and success/failure toggle.

## Requirements
- Create a reusable simulated async task helper returning a real `Promise` that resolves or rejects after a delay.
- Provide buttons to run:
  1. Single Promise with `.then()`, `.catch()`, and `.finally()`.
  2. `Promise.all` over 3 concurrent tasks (demonstrating fail-fast behavior when one fails).
  3. `Promise.race` over 3 tasks with different durations (showing the fastest settled winner).
- Include a toggle to force Task B to reject so learners can compare resolved vs rejected flows.
- Display a live timestamped execution log and a **Clear Log** button, cleaning up any pending timeouts on unmount.

## Sample Input / Expected Output
| Scenario | Force Task B Fail | Expected Outcome |
| --- | --- | --- |
| Single Promise | Off | `.then` logs value, `.finally` marks done |
| `Promise.all` | Off | Resolves with array of all 3 task values |
| `Promise.all` | On | Immediately jumps to `.catch` with Task B error |
| `Promise.race` | Off/On | Settles with whichever task finishes first (Fastest ~250ms) |

## Key Concepts Explained
- **Promise States:** Every Promise starts `pending` and settles once as either `fulfilled` or `rejected`.
- **`Promise.all`:** Waits for *all* promises to fulfill; rejects immediately if *any* promise rejects.
- **`Promise.race`:** Settles as soon as the *first* promise settles (whether fulfilled or rejected).
- **`.finally()`:** Always runs after settlement, making it ideal for clearing loading indicators.
