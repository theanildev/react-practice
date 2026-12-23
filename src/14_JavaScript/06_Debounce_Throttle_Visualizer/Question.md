# Debounce and Throttle Visualizer

**Topic:** 14_JavaScript
**Difficulty:** Advanced
**Concepts:** Debounce, Throttle, Rate Limiting, `useRef` Timers, Cleanup, Visual Activity Timeline

## Problem Statement
Visualize the difference between Raw, Debounced, and Throttled event handling using a live interactive typing pad, slider, and mouse-move surface with counters and activity bars.

## Requirements
- Provide an adjustable interval slider (`200ms – 1000ms`, default `400ms`).
- Provide three interactive triggers feeding the same pipeline:
  1. Typing input box.
  2. Range slider.
  3. Mouse-move tracking pad.
- Track counts for **Raw**, **Debounced**, and **Throttled** executions separately.
- Render live scrolling visual activity bars showing *when* each strategy fired over time.
- Clean up all pending `setTimeout` timers on unmount or delay change.

## Sample Input / Expected Output
| User Action (at 400ms) | Raw Calls | Debounced Calls | Throttled Calls |
| --- | --- | --- | --- |
| Swipe mouse across pad for 2 seconds | `60+` | `1` (after stopping) | `~5` (steady every 400ms) |
| Type a 10-letter word quickly | `10` | `1` (after pause) | `~2–3` |

## Key Concepts Explained
- **Debounce:** Resets the timer on every event and fires only *after* activity stops for `delay` ms. Great for search bars and form auto-save.
- **Throttle:** Guarantees the handler runs at most *once* per `delay` ms window while activity continues. Great for scroll listeners, drag events, and window resize handlers.
- **Why `useRef`?** Timer IDs and last-run timestamps persist across renders without triggering extra re-renders.
