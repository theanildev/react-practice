# Parallel Requests PromiseAll

**Topic:** 09_API_Fetching
**Difficulty:** Advanced
**Concepts:** `Promise.allSettled`, parallel fetching, partial failure handling, per-endpoint status cards

## Problem Statement
Fetch Users, Posts, and Todos in parallel using `Promise.allSettled`, displaying each endpoint's status, duration, and handling partial failures gracefully.

## Requirements
- Fire requests for **Users**, **Posts**, and **Todos** concurrently using `Promise.allSettled([...])`.
- Support both **Live JSONPlaceholder** endpoints and **Offline Mock** mode (with automatic fallback if unreachable).
- Allow simulating a failure on **one** endpoint (e.g., fail Posts) to demonstrate how `Promise.allSettled` still renders Users and Todos instead of failing the entire dashboard!
- Display per-endpoint status badges (`Fulfilled` vs `Rejected`), item counts, and measured latency in milliseconds.

## Sample Input / Expected Output
- **Input:** Enable **"Simulate Posts Failure"** and click **Fetch All in Parallel**.
- **Output:** Users and Todos show green `Fulfilled` cards with records; Posts shows a red `Rejected` card explaining the error without breaking the other two panels.

## Key Concepts Explained
- **`Promise.all` vs `Promise.allSettled`:** `Promise.all` rejects as soon as *any* promise fails (all-or-nothing). `Promise.allSettled` waits for every promise and returns `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }`.
- **Parallel latency:** Fetching 3 endpoints concurrently finishes in roughly `max(t1, t2, t3)` instead of `t1 + t2 + t3`.
