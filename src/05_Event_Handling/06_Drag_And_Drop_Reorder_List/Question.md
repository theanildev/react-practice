# Drag And Drop Reorder List

**Topic:** 05_Event_Handling
**Difficulty:** Advanced
**Concepts:** HTML5 Drag & Drop (`onDragStart`, `onDragOver`, `onDrop`, `onDragEnd`), immutable array reordering, accessible button fallback

## Problem Statement
Create a reorderable priority task list supporting both HTML5 drag-and-drop events and accessible Move Up / Move Down buttons.

## Requirements
- Render draggable task cards using `draggable`, `onDragStart`, `onDragOver`, `onDrop`, and `onDragEnd`.
- Call `e.preventDefault()` inside `onDragOver` so the browser allows dropping onto another item.
- Visually highlight both the dragged item and the current drop target.
- Reorder items immutably without mutating the existing state array.
- Provide **Up** and **Down** buttons on each row as keyboard/touch-friendly alternatives (disabled at list boundaries).
- Include a **Reset Order** button to restore the default list order.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Drag item #1 onto item #3 | Item #1 moves cleanly to position #3; other items shift upward |
| Click **Up** on item #2 | Swaps item #2 with item #1 immediately |
| Click **Reset Order** | Restores original priority order |

## Key Concepts Explained
- **Why `e.preventDefault()` in `onDragOver`:** HTML5 blocks dropping by default on all elements. Calling `e.preventDefault()` marks an item as a valid drop target.
- **Immutable reordering:** Copy the array (`[...items]`), remove the dragged item via `splice`, and re-insert it at the destination index before calling `setItems`.
- **Accessibility fallback:** Drag-and-drop is difficult on mobile or with keyboards alone, so pairing it with explicit Move Up/Down buttons keeps the list usable for everyone.
