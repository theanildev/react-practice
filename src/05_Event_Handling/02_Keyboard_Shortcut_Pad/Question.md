# Keyboard Shortcut Pad

**Topic:** 05_Event_Handling
**Difficulty:** Beginner
**Concepts:** `onKeyDown`, `e.key`, `e.code`, modifier keys, `e.preventDefault()`, focusable elements (`tabIndex`)

## Problem Statement
Build a focusable keyboard pad that captures arrow keys, Enter, Escape, Space, and `Ctrl+S` (preventing browser save) while displaying live key metadata.

## Requirements
- Make a styled pad focusable using `tabIndex={0}` and visually indicate when it has keyboard focus.
- Handle `onKeyDown` to inspect `e.key`, `e.code`, and modifier flags (`ctrlKey`, `shiftKey`, `altKey`, `metaKey`).
- Move a small marker inside a 5×5 coordinate grid using `ArrowUp`, `ArrowDown`, `ArrowLeft`, and `ArrowRight` (preventing page scroll).
- Prevent the browser's default save dialog when `Ctrl+S` (or `Cmd+S`) is pressed inside the pad and show a confirmation message.
- Recognize `Enter`, `Escape` (resets marker to center), and `Space` with explicit feedback badges.
- Display a live readout of the last pressed key and recent shortcut history.

## Sample Input / Expected Output
| User Action (with pad focused) | Expected Output |
| --- | --- |
| Press `ArrowRight` | Marker shifts right; readout displays `key: ArrowRight`, `code: ArrowRight` |
| Press `Ctrl+S` / `Cmd+S` | Browser Save dialog is blocked; status shows `Shortcut intercepted: Save!` |
| Press `Escape` | Marker returns to center `(2, 2)` and action log records reset |

## Key Concepts Explained
- **`tabIndex={0}` for custom widgets:** Non-input elements like `<div>` do not receive keyboard events unless made focusable via `tabIndex={0}`.
- **Modern `e.key` vs `e.code`:** `e.key` reflects the produced character or logical key name, while `e.code` identifies the physical key position on the keyboard.
- **Blocking browser defaults:** Calling `e.preventDefault()` on arrow keys, Space, and `Ctrl+S` keeps the browser from scrolling or popping up the Save As dialog.
