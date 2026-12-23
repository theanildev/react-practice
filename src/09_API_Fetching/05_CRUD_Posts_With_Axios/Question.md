# CRUD Posts With Axios

**Topic:** 09_API_Fetching
**Difficulty:** Intermediate
**Concepts:** `axios.post`, `axios.put`, `axios.delete`, optimistic UI updates, rollback on error

## Problem Statement
Perform Create, Update, and Delete operations on posts using `axios` with optimistic UI updates and a clean local demo mode toggle.

## Requirements
- Load initial posts using `axios.get()` (with automatic fallback to local mock posts).
- **Create** a new post with `axios.post()` (or local demo mode).
- **Update** an existing post inline using `axios.put()`.
- **Delete** a post using `axios.delete()` with optimistic removal and rollback on failure.
- Provide a **Local Demo Mode** toggle so CRUD works reliably without internet, plus a visible status banner explaining the last operation.

## Sample Input / Expected Output
- **Input:** Submit title `"Optimistic UI"` and body `"Instant feedback feels snappy."`.
- **Output:** New post appears immediately at the top of the list; status banner confirms `POST` completed (or simulated in Local Demo Mode).
- **Input:** Click **Delete** on a post.
- **Output:** Post disappears immediately from the UI and confirms `DELETE` succeeded.

## Key Concepts Explained
- **Optimistic UI:** Update local React state immediately before the server responds, storing a snapshot so you can roll back if the request rejects.
- **REST verbs with Axios:** `axios.get`, `axios.post`, `axios.put`, and `axios.delete` map directly to Read, Create, Update, and Delete.
- **JSONPlaceholder note:** JSONPlaceholder accepts writes and returns realistic HTTP responses, though it does not persist changes permanently on the server.
