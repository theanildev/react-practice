# Focus Blur Pin Input

**Topic:** 05_Event_Handling
**Difficulty:** Advanced
**Concepts:** `onFocus`, `onBlur`, `onPaste`, `onKeyDown`, `useRef` arrays, OTP/PIN UX

## Problem Statement
Implement a 4-digit OTP/PIN input supporting auto-focus advance, Backspace navigation, active focus styling, and multi-digit clipboard paste.

## Requirements
- Render 4 numeric single-character inputs backed by a `useRef([])` array for direct focus management.
- Accept only single digits (`0-9`); typing a digit automatically advances focus to the next box.
- Pressing `Backspace` on an empty box moves focus back to the previous input and clears it.
- Support `ArrowLeft` / `ArrowRight` navigation between PIN cells.
- Handle `onPaste` to extract up to 4 digits from pasted text (e.g. `"4829"` or `"48-29"`) and populate all boxes immediately.
- Visually highlight the currently focused input via `onFocus` / `onBlur` state and display a verification status when all 4 digits are entered.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Type `4`, `8`, `2`, `9` | Focus advances smoothly across all 4 boxes; status shows `Entered PIN: 4829` |
| Press `Backspace` on empty 3rd box | Focus moves to 2nd box and clears its digit |
| Paste `"12-34"` into box #1 | Boxes fill with `1`, `2`, `3`, `4` automatically |

## Key Concepts Explained
- **Managing sibling DOM refs:** Storing DOM elements in `inputRefs.current[index] = el` lets event handlers imperatively call `.focus()` without touching `document.querySelector`.
- **Preventing bad input early:** Stripping non-digit characters with `.replace(/\D/g, '')` keeps both typing and pasting clean and predictable.
- **Demo verification code:** Comparing the entered 4 digits against a sample code (`2468`) shows instant feedback without requiring any backend.
