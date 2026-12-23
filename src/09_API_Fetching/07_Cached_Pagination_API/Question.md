# Cached Pagination API

**Topic:** 09_API_Fetching
**Difficulty:** Advanced
**Concepts:** In-memory `Map` cache, TTL expiration (30s), cache HIT vs MISS badges, latency measurement

## Problem Statement
Cache paginated API responses in an in-memory `Map` with a 30-second TTL, showing cache HIT vs MISS badges, request latency, and a Clear Cache action.

## Requirements
- Store cached pages in a `useRef(new Map())` keyed by page number, saving `{ data, source, cachedAt }`.
- Use a **30-second TTL** (`TTL_MS = 30000`). If `Date.now() - entry.cachedAt < TTL_MS`, serve immediately from cache (**HIT**).
- Otherwise fetch the page (live `jsonplaceholder.typicode.com/posts?_page=X&_limit=5` with graceful mock fallback), store it in the `Map`, and show **MISS**.
- Display request latency (e.g. `1 ms` for HIT vs `450 ms` for MISS), remaining TTL countdown, cached page keys, and a **Clear Cache** button.

## Sample Input / Expected Output
- **Input:** Visit Page 1, then Page 2, then return to Page 1 within 30 seconds.
- **Output:** Page 1 (first visit) → `MISS` (~300–600 ms); Page 2 → `MISS`; Page 1 (revisit) → `HIT` (0–2 ms).
- **Input:** Click **Clear Cache** and reload Page 1.
- **Output:** Cache empties and Page 1 fetches fresh with `MISS`.

## Key Concepts Explained
- **Why `useRef(new Map())`?** A ref persists the cache across re-renders without triggering extra renders whenever the cache map mutates.
- **Time-To-Live (TTL):** Storing `cachedAt = Date.now()` guarantees stale entries expire automatically after 30 seconds.
- **Graceful offline fallback:** Falling back to deterministic paged mock posts keeps cache hit/miss timing clear even offline.
