# Search API With AbortController

**Topic:** 09_API_Fetching
**Difficulty:** Intermediate
**Concepts:** `AbortController`, cancelling stale requests, race-condition prevention, request log

## Problem Statement
Cancel stale in-flight async search requests using `AbortController` and display a live log comparing aborted versus completed requests.

## Requirements
- Create a new `AbortController` on every search query change and pass its `signal` to `fetch()` (or the mock async helper).
- Call `controller.abort()` in the `useEffect` cleanup function whenever the query changes or the component unmounts.
- Catch `AbortError` cleanly without displaying it as a user-facing error banner.
- Record each request in a visible log showing status badges: **Pending**, **Aborted**, or **Completed**.
- Include both **Live JSONPlaceholder** search (`?q=...`) and **Simulated Variable-Latency Mock** mode (defaulting cleanly to variable latency or auto-fallback so cancellation is immediately obvious!).

## Sample Input / Expected Output
- **Input:** Quickly type `r`, `re`, `rea`, `reac`, `react`.
- **Output:** Earlier requests (`r`, `re`, `rea`, `reac`) are marked **Aborted** in the log; only `react` reaches **Completed** and updates the visible results.

## Key Concepts Explained
- **Race conditions:** Without cancellation, an older *slower* response can arrive *after* a newer faster response and overwrite fresh results with stale data!
- **`AbortController` cleanup:** Returning `() => controller.abort()` from `useEffect` guarantees only the latest request can win.
- **Handling `AbortError`:** Always check `err.name === 'AbortError'` so intentional cancellations aren't treated as failures.
