# Fetch Users Basic

**Topic:** 09_API_Fetching
**Difficulty:** Beginner
**Concepts:** Native `fetch`, `useEffect`, loading/error states, refresh button, mock fallback

## Problem Statement
Fetch and render a list of users from JSONPlaceholder using the native `fetch` API with loading, error, refresh, and offline mock fallback support.

## Requirements
- Call `fetch('https://jsonplaceholder.typicode.com/users')` inside an async function invoked by `useEffect`.
- Check `response.ok` and throw an explicit error on non-2xx HTTP status codes.
- Show explicit **loading**, **error**, and **success** UI states.
- Provide a **Refresh** button to re-fetch users on demand.
- Include an **Offline Mock Mode** toggle AND gracefully fall back to mock data with a visible notice when offline or blocked.

## Sample Input / Expected Output
- **Input:** Component mounts in Live API mode (with internet).
- **Output:** Shows loading message, then renders user cards displaying name, email, company, and city.
- **Input:** Live API is unreachable or Mock Mode toggle is enabled.
- **Output:** Displays a warning notice and renders the local mock users cleanly without crashing.

## Key Concepts Explained
- **`response.ok` check:** Unlike `axios`, native `fetch` does *not* reject on 404/500 responses — always check `if (!response.ok) throw new Error(...)`.
- **Clean async inside `useEffect`:** Define an `async` helper (or `useCallback`) rather than making the effect callback itself `async`.
- **Graceful degradation:** Providing an offline/mock fallback keeps learning apps usable anywhere.
