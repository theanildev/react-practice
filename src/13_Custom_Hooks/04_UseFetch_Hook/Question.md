# useFetch Custom Hook

**Topic:** 13_Custom_Hooks
**Difficulty:** Intermediate
**Concepts:** Custom Hooks, `fetch`, `AbortController`, Cleanup, Loading & Error States, Mock vs Live Toggle

## Problem Statement
Create a reusable `useFetch` hook that returns `{ data, loading, error, refetch }`, cancels stale requests with `AbortController`, and supports both mock and live JSON endpoints.

## Requirements
- Create `useFetch.js` returning `{ data, loading, error, refetch }`.
- Create a fresh `AbortController` per request and abort it inside the `useEffect` cleanup function so unmounted or superseded requests never update state.
- Ignore `AbortError` exceptions so intentional cancellations do not flash error banners.
- Support switching between **Mock Mode** (works offline immediately) and **Live Mode** (fetches JSONPlaceholder API), plus a simulated error toggle and a manual **Refetch** button.
- Render distinct loading, error, and success states cleanly.

## Sample Input / Expected Output
| Mode | Resource | Result |
| --- | --- | --- |
| Mock Mode | Users | Returns 5 mock user records after ~450ms delay |
| Mock Mode + Simulate Error | Posts | Displays `demo-alert-error` banner with retry via **Refetch** |
| Live Mode | `https://jsonplaceholder.typicode.com/users?_limit=4` | Fetches live JSON or gracefully reports network error |

## Key Concepts Explained
- **Race Condition Prevention:** Rapidly switching endpoints can cause an older, slower request to overwrite newer data unless you abort the older request.
- **`AbortController`:** Passing `{ signal: controller.signal }` to `fetch()` cancels the in-flight HTTP request when `controller.abort()` runs.
- **Refetch Trigger:** Incrementing a `reloadKey` counter in state gives callers a declarative way to re-run the effect without duplicating fetch logic.
