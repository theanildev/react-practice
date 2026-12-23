# Render Props Data Box

**Topic:** 02_Props
**Difficulty:** Advanced
**Concepts:** Render props pattern, function-as-children (`children(state)`), logic reuse without UI coupling

## Problem Statement
Create `ToggleProvider` and `DataFilterBox` components that share internal state and filtering logic with callers via a `children(state)` render prop function.

## Requirements
- Create `ToggleProvider.jsx` managing `isOpen`, `toggle`, `open`, and `close` state, passing them into `children({ isOpen, toggle, open, close })`.
- Create `DataFilterBox.jsx` managing search `query`, selected `category`, and computed `filteredItems`, passing them into `children({ query, setQuery, category, setCategory, filteredItems, totalCount })`.
- Render the exact same `DataFilterBox` logic with **two completely different UIs** (e.g., compact badge list vs structured table) inside `Solution.jsx`.
- Wrap the advanced details panel in `ToggleProvider`.

## Sample Input / Expected Output
- **Input:** `query = "hook"`, `category = "React"` passed into `DataFilterBox`
- **Output:** Both custom render layouts receive the matching `filteredItems` array and render their own markup using the shared state logic.

## Key Concepts Explained
- **Function as Children (Render Prop):** Instead of passing static JSX as `children`, pass a function: `<DataFilterBox items={data}>{(state) => <MyUI {...state} />}</DataFilterBox>`.
- **Inversion of Control:** The provider owns *state and logic*, while the caller owns *100% of the visual rendering*.
- **Modern Context:** Custom hooks now handle many cases render props used to solve, but render props remain ideal for scoped headless UI widgets and component-level composition.
