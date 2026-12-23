# Toast Notification Context

**Topic:** 11_Context_API
**Difficulty:** Intermediate
**Concepts:** ToastContext, Auto-Dismiss Timers, Timer Cleanup, Stacked Alerts, useRef

## Problem Statement
Create a `ToastContext` providing `showToast(message, type)` with auto-dismiss timer cleanup and stacked dismissible alerts.

## Requirements
- Create `ToastContext.jsx` exposing `showToast(message, type)` and `dismissToast(id)`.
- Support `info`, `success`, `warning`, and `error` alert types mapped to the shared `demo-alert-*` classes.
- Automatically dismiss each toast after 3.5 seconds.
- Store active timeout IDs in a `useRef` map so timers are cleanly cancelled when a user dismisses manually or when the provider unmounts.
- Render stacked notifications inside the demo container (not fixed over the dashboard chrome) with a Dismiss button on each.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Click `Success Toast` | Green alert appears and auto-dismisses after 3.5s |
| Trigger 3 toasts rapidly | All 3 stack neatly in order |
| Click `Dismiss` on one toast | Only that toast closes immediately and its timer is cancelled |

## Key Concepts Explained
- **Timer Cleanup**: Calling `clearTimeout` on manual dismissal and provider unmount prevents memory leaks and stale state updates.
- **Imperative-style Context API**: `showToast(message, type)` lets deeply nested components trigger notifications without managing local alert state.
- **Ref Map for Side Effects**: Keeping timer handles in `useRef` avoids triggering extra renders when timers are created or cleared.
