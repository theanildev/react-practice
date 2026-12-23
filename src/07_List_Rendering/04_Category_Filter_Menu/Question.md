# Category Filter Menu

**Topic:** 07_List_Rendering
**Difficulty:** Intermediate
**Concepts:** Multi-criteria filtering, pill tabs, derived counts, conditional empty state

## Problem Statement
Build a restaurant menu with category filter pills, item count badges, a vegetarian-only toggle, and a helpful empty state.

## Requirements
- Display category pills: **All**, plus every unique category derived from the menu dataset.
- Show an item count badge inside each category pill (respecting the vegetarian toggle so counts stay accurate).
- Add a **Vegetarian Only** checkbox toggle.
- Render matching dishes in a responsive card grid with price and vegetarian badge.
- Show an empty state with a **Reset Filters** button when no items match the selected combination.

## Sample Input / Expected Output
- **Input:** Category `Grill`, Vegetarian Only `ON`.
- **Output:** Empty state showing no vegetarian dishes exist under `Grill`, with a button to reset filters.
- **Input:** Category `All`, Vegetarian Only `ON`.
- **Output:** Only dishes where `vegetarian: true` are displayed, and category pill counts reflect vegetarian items only.

## Key Concepts Explained
- **Single source of truth:** Deriving categories using `new Set(MENU_ITEMS.map(...))` guarantees pills stay in sync with data.
- **Composable filters:** Combining category and vegetarian predicates inside one `.filter()` pass keeps filtering predictable.
- **Accurate facet counts:** Computing counts from the vegetarian-filtered pool prevents misleading numbers on pills.
