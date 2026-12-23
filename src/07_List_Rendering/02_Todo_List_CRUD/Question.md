# Todo List CRUD

**Topic:** 07_List_Rendering
**Difficulty:** Beginner
**Concepts:** CRUD state updates, immutable arrays, inline editing, list filtering, derived counts

## Problem Statement
Build a full CRUD Todo list supporting adding, toggling completion, inline editing, deleting, filtering, and clearing completed tasks.

## Requirements
- Add a new todo item via a controlled input form (ignore blank input).
- Toggle a todo between active and completed using a checkbox.
- Support inline editing with **Edit**, **Save**, and **Cancel** buttons.
- Delete individual todos.
- Filter visible todos by **All**, **Active**, or **Completed**.
- Display the count of remaining active items and provide a **Clear Completed** button.

## Sample Input / Expected Output
- **Input:** Add `"Write unit tests"`, then click **Complete** on another item.
- **Output:** New item appears in the list; remaining active counter updates automatically.
- **Input:** Click **Edit** on a task, change its text, click **Save**.
- **Output:** The updated text replaces the old text immutably; clicking **Cancel** discards changes.

## Key Concepts Explained
- **Immutable CRUD:** Use spread `[...todos, newTodo]` to add, `.map()` to update/toggle, and `.filter()` to delete or clear completed items.
- **Inline edit state:** Storing `editingId` and `editingText` in the list keeps editing isolated to one row at a time.
- **Derived state:** `remainingCount` and `visibleTodos` are computed directly from `todos` and `filter` instead of duplicating them in state.
