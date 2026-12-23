# Click DoubleClick Tracker

**Topic:** 05_Event_Handling
**Difficulty:** Beginner
**Concepts:** `onClick`, `onDoubleClick`, `onContextMenu`, `e.preventDefault()`, SyntheticEvent

## Problem Statement
Create an interactive target box that tracks single clicks, double clicks, and right clicks (suppressing the default browser menu) with a recent event log.

## Requirements
- Display a prominent interactive target area responding to `onClick`, `onDoubleClick`, and `onContextMenu`.
- Call `e.preventDefault()` in `onContextMenu` so the native context menu does not pop up over the box.
- Maintain separate counters for single clicks, double clicks, and right clicks.
- Record a rolling log (latest 8 entries) showing event type, relative click coordinates `(x, y)`, modifier keys, and timestamp.
- Include a **Reset Stats** button to clear all counters and the event log.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Single-click target box | Single Click count increments by 1; log prepends `click` entry |
| Double-click target box | Double Click count increments by 1; log prepends `dblclick` entry |
| Right-click target box | Browser menu stays hidden; Right Click count increments by 1; log prepends `contextmenu` |

## Key Concepts Explained
- **Preventing default behavior:** React wraps DOM events in a `SyntheticEvent`. Calling `e.preventDefault()` inside `onContextMenu` cancels the browser's built-in right-click menu.
- **Event ordering on double-click:** Browsers naturally fire two `click` events before emitting `dblclick`, which learners can observe directly in the live event log.
- **Relative coordinates:** Subtracting `getBoundingClientRect()` `left`/`top` from `e.clientX`/`e.clientY` gives clean coordinates inside the target box.
