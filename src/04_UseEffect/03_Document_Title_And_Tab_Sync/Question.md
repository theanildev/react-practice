# Document Title And Tab Sync

**Topic:** 04_UseEffect
**Difficulty:** Beginner
**Concepts:** `useEffect`, DOM side effects (`document.title`), cleanup restoration, `useRef`

## Problem Statement
Create an unread notification counter that synchronizes the browser tab title with `document.title` and restores the original title when unmounted.

## Requirements
- Capture the original `document.title` once before overwriting it.
- Allow adding unread notifications, marking one read, or clearing all unread messages.
- Allow customizing the base app title label shown inside the browser tab.
- Prefix the browser tab with `(count)` whenever unread count is greater than `0`.
- Restore the original `document.title` automatically in the `useEffect` cleanup when the component unmounts.
- Show a live preview of the exact `document.title` string inside the card so learners can verify it without looking up at the tab bar.

## Sample Input / Expected Output
| User Action | Expected `document.title` |
| --- | --- |
| Unread count = `0`, label = `Inbox` | `Inbox` |
| Click **+1 Unread** (3 times) | `(3) Inbox` |
| Click **Clear All** | `Inbox` |
| Switch to another question (unmount) | Restored to original host dashboard title |

## Key Concepts Explained
- **Synchronizing external systems:** Updating `document.title` reaches outside React's virtual DOM, so it belongs inside `useEffect`, not inside the render function body.
- **Preserving original state on cleanup:** Storing the initial title in a `useRef` on mount lets the unmount cleanup reliably restore what was there before the component appeared.
- **Separate effects for separate lifecycles:** Keeping title updates in one effect (dependent on `[unread, appTitle]`) and unmount restoration in another (`[]`) prevents unnecessary flicker back to the original title on every counter click.
