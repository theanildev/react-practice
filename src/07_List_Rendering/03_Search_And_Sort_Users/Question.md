# Search And Sort Users

**Topic:** 07_List_Rendering
**Difficulty:** Intermediate
**Concepts:** `useMemo`, live filtering, immutable sorting, sort direction toggle

## Problem Statement
Create a searchable user directory table that sorts immutably by Name, Age, or Score in ascending or descending order.

## Requirements
- Filter users live as the user types a search query (matching name, role, or city case-insensitively).
- Sort by **Name**, **Age**, or **Score** via clickable column headers or a dropdown selector.
- Toggle ascending (`asc`) and descending (`desc`) direction.
- Never mutate the original array when calling `.sort()` — copy it first with `[...list]`.
- Show a clear empty state when no users match the search query.

## Sample Input / Expected Output
- **Input:** Search `"lin"`, sort by `score` descending.
- **Output:** Filtered rows matching `"lin"` ordered from highest score to lowest score.
- **Input:** Search `"zzzz"`.
- **Output:** Empty state message (`No users match "zzzz"`).

## Key Concepts Explained
- **Why copy before sorting?** `Array.prototype.sort()` mutates the array in place. Spreading `[...filtered]` avoids subtle React bugs.
- **String vs. numeric sorting:** Use `localeCompare()` for text columns and numeric subtraction `a - b` for numbers.
- **`useMemo` optimization:** Memoizing the filtered and sorted list avoids recomputing when unrelated state changes.
