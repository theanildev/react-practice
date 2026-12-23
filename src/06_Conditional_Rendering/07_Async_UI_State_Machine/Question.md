# Async UI State Machine

**Topic:** 06_Conditional_Rendering
**Difficulty:** Advanced
**Concepts:** explicit UI state machine (`idle | loading | success | empty | error`), `switch` rendering, `setTimeout` cleanup, transition log

## Problem Statement
Model an explicit `idle | loading | success | empty | error` UI state machine using a `switch` renderer, simulated async fetches, and a live state transition log.

## Requirements
- Represent UI status with one explicit `status` enum string instead of overlapping booleans (`isLoading`, `isError`, `hasData`).
- Provide trigger buttons to simulate:
  - **Fetch Data (Success)** — transitions `→ loading → success` with sample user records.
  - **Fetch Empty** — transitions `→ loading → empty`.
  - **Fetch Error** — transitions `→ loading → error` with a **Retry** button.
  - **Reset** — returns cleanly to `idle`.
- Render each of the 5 states via a clear `switch (status)` helper function.
- Clean up pending simulation timers on unmount or when a new request supersedes the previous one.
- Display a transition history log (e.g. `idle → loading → success`).

## Sample Input / Expected Output
| User Action | Expected Transitions |
| --- | --- |
| Click **Fetch Success** | `idle → loading → success` (renders user table) |
| Click **Fetch Empty** | `success → loading → empty` (renders empty state card) |
| Click **Fetch Error** | `empty → loading → error` (renders error alert with **Retry**) |
| Click **Reset** | `error → idle` |

## Key Concepts Explained
- **Eliminating impossible states:** Separate booleans like `{ isLoading: true, isError: true }` can drift out of sync. A single `status` union guarantees exactly one view renders at any time.
- **Exhaustive `switch` rendering:** Grouping each status branch inside `renderView()` makes missing states immediately obvious during code review.
- **Timer cancellation:** Clearing `timerRef.current` before starting a new request prevents an older slow request from overwriting a newer one.
