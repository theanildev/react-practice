# Redux Toolkit Todo Slice

**Topic:** 12_Redux_Toolkit
**Difficulty:** Beginner
**Concepts:** createSlice, Array Mutations with Immer, Filtering State, Clear Completed

## Problem Statement
Build a Todo list powered by Redux Toolkit (`todosSlice.js` and `store.js`) with add, toggle, remove, status filter (`all | active | done`), and clear completed actions.

## Requirements
- Create `todosSlice.js` storing `items` and `filter` (`'all' | 'active' | 'done'`).
- Implement reducers: `addTodo`, `toggleTodo`, `removeTodo`, `setFilter`, and `clearCompleted`.
- Seed the initial list with a few helpful tasks so learners can immediately test toggling and filtering.
- Provide filter pill buttons and live counts for total, active, and completed tasks.
- Wrap the UI in `<Provider store={store}>` using an isolated store factory.

## Sample Input / Expected Output
| User Action | Filter | Visible Tasks |
| --- | --- | --- |
| Add "Write unit tests" | `All` | Appears immediately at the end (or top) of the list |
| Toggle task checkbox | `Active` | Task moves out of Active view and into Done |
| Click `Clear Completed` | `All` | Removes all checked items in one action |

## Key Concepts Explained
- **`prepare` / Payload Shaping**: Using a clean action payload keeps component dispatch calls simple (`dispatch(addTodo(text))`).
- **Co-located UI Filters**: Keeping `filter` in the slice allows any component connected to the store to inspect or switch the active view.
- **Derived Lists**: Compute the filtered todos inside the selector/component rather than duplicating a second array in Redux state.
