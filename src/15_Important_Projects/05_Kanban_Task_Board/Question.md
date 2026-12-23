# Kanban Task Board

**Topic:** 15_Important_Projects
**Difficulty:** Advanced
**Concepts:** HTML5 Drag & Drop, Multi-Column State Management, Search Filtering, Priority Badges, Keyboard/Button Accessibility

## Problem Statement
Build a 3-column Kanban task board (`To Do`, `In Progress`, `Done`) supporting task creation, priority badges, search filtering, drag-and-drop between columns, accessible Move Left/Right buttons, and deletion.

## Requirements
- Organize tasks into three status columns: `todo` (`To Do`), `in-progress` (`In Progress`), and `done` (`Done`).
- Allow adding a new task with title, priority (`High`, `Medium`, `Low`), and target column.
- Implement native HTML5 Drag and Drop (`draggable`, `onDragStart`, `onDragOver`, `onDrop`) with visual column drop highlighting.
- Provide **← Move Left** and **Move Right →** buttons on every card so touch/keyboard users can move tasks effortlessly.
- Add a live search input and priority filter pills, plus safe `localStorage` persistence under `rp_15_kanban`.

## Sample Input / Expected Output
| Action | Expected Behavior |
| --- | --- |
| Add `"Write unit tests"` (`High`, `To Do`) | Card appears in To Do with red `High` badge |
| Drag card from `To Do` to `In Progress` | Column updates immediately and persists across reloads |
| Click `→` on `In Progress` card | Card moves cleanly to `Done` |
| Search `"auth"` | Filters cards across all columns matching `"auth"` |

## Key Concepts Explained
- **Single Array Normalization:** Store all tasks in one array with a `status` field rather than 3 nested arrays — moving a card is just updating one property immutably.
- **Drag-and-Drop Fallbacks:** Pairing drag-and-drop with explicit Move buttons keeps the board usable on mobile devices and keyboards.
- **Drop Prevention:** Calling `e.preventDefault()` inside `onDragOver` is required by browsers to allow dropping onto a column.
