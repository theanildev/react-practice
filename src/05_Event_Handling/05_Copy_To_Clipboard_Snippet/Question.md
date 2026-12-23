# Copy To Clipboard Snippet

**Topic:** 05_Event_Handling
**Difficulty:** Intermediate
**Concepts:** Clipboard API, textarea fallback, `onCopy` event listener, timeout cleanup, toast feedback

## Problem Statement
Display code snippet cards that support one-click copying using the Clipboard API (with a textarea fallback) plus manual-copy feedback via the `onCopy` event.

## Requirements
- Store sample developer snippets in a helper file (`snippets.js`).
- Implement a reusable copy helper trying `navigator.clipboard.writeText` first and falling back to a hidden `<textarea>` + `document.execCommand('copy')`.
- Show a temporary `Copied!` button badge on the clicked snippet card for 2 seconds.
- Attach React's `onCopy` handler on each `<pre>` block so selecting text and pressing `Ctrl+C` also triggers a toast notification.
- Clean up toast/copied reset timers on unmount to avoid updating unmounted state.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Click **Copy** on a snippet card | Text copies to clipboard, button switches to `Copied!`, toast banner appears |
| Highlight text inside a snippet & press `Ctrl+C` | `onCopy` fires and toast confirms manual copy detected |

## Key Concepts Explained
- **Progressive enhancement for clipboard:** `navigator.clipboard` requires HTTPS or `localhost` and may be denied in some frames, so adding a fallback textarea keeps copying reliable everywhere.
- **Native `onCopy` event:** React exposes clipboard events (`onCopy`, `onCut`, `onPaste`) directly as synthetic props on elements.
- **Timer cleanup:** Resetting transient UI badges with `setTimeout` should always clear pending timers when the user re-clicks or navigates away.
