# Axios Posts Viewer

**Topic:** 09_API_Fetching
**Difficulty:** Beginner
**Concepts:** `axios.get`, query params, automatic JSON parsing, loading/error handling, mock fallback

## Problem Statement
Load and display 8 posts from JSONPlaceholder using `axios.get()` with clean loading states, error feedback, and an offline mock fallback toggle.

## Requirements
- Fetch posts with `axios.get('https://jsonplaceholder.typicode.com/posts?_limit=8')`.
- Display loading, error/fallback notice, and formatted post cards showing ID, title, and body.
- Allow toggling between **Live Axios** and **Offline Mock** modes, plus a **Reload Posts** button.
- Gracefully fall back to `mockPosts.js` if the live request fails or times out.
- Allow clicking a post to expand/highlight its details.

## Sample Input / Expected Output
- **Input:** Load posts in Live mode.
- **Output:** 8 posts returned by Axios (`res.data`) rendered as cards.
- **Input:** Network unavailable.
- **Output:** Warning banner explains the fallback and displays 8 local mock posts cleanly.

## Key Concepts Explained
- **`axios.get()` vs `fetch()`:** Axios automatically parses JSON into `response.data`, supports request timeouts (`timeout: 5000`), and throws on HTTP error status codes (4xx/5xx).
- **Cleanup guard:** Tracking a `cancelled` boolean inside `useEffect` prevents updating state after unmount.
