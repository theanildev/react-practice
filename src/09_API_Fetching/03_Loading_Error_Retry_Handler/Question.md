# Loading Error Retry Handler

**Topic:** 09_API_Fetching
**Difficulty:** Intermediate
**Concepts:** Async state machine, spinner feedback, empty state, error recovery, retry counter

## Problem Statement
Simulate four API response scenarios (Success, Slow, Error 500, Empty) to practice robust loading, error, empty state, and Retry button handling.

## Requirements
- Provide a mode switcher with 4 simulated endpoint modes: **Success**, **Slow (2s)**, **Error 500**, and **Empty (`[]`)**.
- Display an explicit animated loading indicator while the request is in flight.
- Render distinct UI states for **error banner** (with Retry button), **empty state**, and **data list**.
- Track and display an **attempt counter** that increments on each retry.
- Support toggling to a live JSONPlaceholder check or keeping it simulated offline.

## Sample Input / Expected Output
- **Input:** Select **Error 500** mode and click **Fetch**.
- **Output:** Spinner appears briefly, then a red alert shows `500 Internal Server Error`, attempt count `1`, and a **Retry** button.
- **Input:** Click **Retry**.
- **Output:** Attempt counter increments to `2` and the request runs again.

## Key Concepts Explained
- **Explicit request status:** Modeling `status` as `'idle' | 'loading' | 'success' | 'empty' | 'error'` avoids impossible boolean combinations (like `loading && error`).
- **Retry ergonomics:** Giving users a direct Retry action with clear feedback builds resilient async UIs.
