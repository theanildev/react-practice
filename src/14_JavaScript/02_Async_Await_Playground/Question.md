# Async / Await Playground

**Topic:** 14_JavaScript
**Difficulty:** Beginner
**Concepts:** `async/await`, Sequential vs Parallel Execution, `Promise.all`, `try/catch`, Timing

## Problem Statement
Compare executing three async tasks sequentially versus in parallel with `Promise.all`, measuring real elapsed milliseconds and demonstrating `try/catch` error handling.

## Requirements
- Define three simulated async API tasks with realistic durations (e.g., `Users: 400ms`, `Products: 500ms`, `Stats: 350ms`).
- Provide a **Run Sequential** button using three `await` lines one after another (~`1250ms` total).
- Provide a **Run Parallel (`Promise.all`)** button launching all tasks simultaneously (~`500ms` total).
- Display individual task statuses (`idle`, `running`, `done`, `error`), elapsed milliseconds, and a simple visual timeline comparison bar.
- Include a **Simulate Error** checkbox showing how `try/catch` catches rejected awaits cleanly without crashing the app.

## Sample Input / Expected Output
| Mode | Task Durations | Approximate Total Time |
| --- | --- | --- |
| Sequential `await` | 400ms + 500ms + 350ms | `~1250ms` |
| Parallel `Promise.all` | max(400, 500, 350) | `~500ms` |
| Simulate Error = On | Task 2 rejects | Caught inside `catch (err)` block and displayed safely |

## Key Concepts Explained
- **`async/await` Readability:** Syntactic sugar over Promises that lets asynchronous code read top-to-bottom like synchronous code.
- **Avoid Accidental Waterfalls:** Awaiting independent requests one by one wastes time; fire them together with `Promise.all` when they don't depend on each other.
- **`performance.now()`:** Gives high-resolution millisecond timings for accurate comparisons.
