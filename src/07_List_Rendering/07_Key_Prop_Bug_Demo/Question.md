# Key Prop Bug Demo

**Topic:** 07_List_Rendering
**Difficulty:** Advanced
**Concepts:** React reconciliation, `key={index}` pitfall, uncontrolled inputs, stable ID keys

## Problem Statement
Demonstrate side-by-side how `key={index}` scrambles uncontrolled input state on prepend or delete compared to a stable `key={item.id}`.

## Requirements
- Render two identical lists side by side driven by the exact same `items` state.
- Left list uses the **buggy** `key={index}`; right list uses the **stable** `key={item.id}`.
- Give each row an **uncontrolled** `<input defaultValue={item.initialNote} />` so React preserves DOM input state purely by key.
- Provide **Prepend Item**, **Delete First**, and **Reset** controls affecting both lists simultaneously.
- Explain clearly how to reproduce the bug right inside the UI.

## Sample Input / Expected Output
- **Input:** Type `"My note for Apple"` into the first row's input in both lists, then click **Prepend Item**.
- **Output:** In the `key={index}` list, `"My note for Apple"` stays stuck on row 0 (now labeled with the new item!). In the `key={item.id}` list, the note stays attached to **Apple**.

## Key Concepts Explained
- **How keys guide reconciliation:** React matches old and new elements by `key`. When you prepend an item, index `0` shifts to a different data item, but React thinks index `0` is the same component instance!
- **Uncontrolled state retention:** Local DOM state (like uncontrolled `<input>` values, scroll positions, focus, or child `useState`) stays glued to the wrong item when keys change positions.
- **When index is okay:** Only when the list is static, never reordered, never filtered, and items have no internal state.
