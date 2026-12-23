# Event Bubbling StopPropagation

**Topic:** 05_Event_Handling
**Difficulty:** Intermediate
**Concepts:** event bubbling, `e.stopPropagation()`, nested handlers, `target` vs `currentTarget`

## Problem Statement
Visualize DOM event bubbling across nested Outer, Middle, and Inner boxes with a toggle to enable or disable `e.stopPropagation()`.

## Requirements
- Render three clearly labeled nested containers: **Outer → Middle → Inner**.
- Attach `onClick` handlers to each container logging the layer name, `e.target`, and `e.currentTarget`.
- Provide a toggle checkbox controlling whether clicked handlers call `e.stopPropagation()`.
- Also allow toggling `stopPropagation` specifically for the Middle layer to experiment with partial bubbling.
- Display the propagation sequence visually as ordered pill chips (`Inner → Middle → Outer`).
- Include a **Clear Log** button.

## Sample Input / Expected Output
| User Action | `stopPropagation` Off | `stopPropagation` On (Inner) |
| --- | --- | --- |
| Click **Inner** | Logs `Inner → Middle → Outer` | Logs only `Inner` |
| Click **Middle** | Logs `Middle → Outer` | Logs only `Middle` |
| Click **Outer** | Logs `Outer` | Logs `Outer` |

## Key Concepts Explained
- **Bubbling phase:** By default, click events travel upward from the deepest clicked element (`e.target`) through each ancestor until the root.
- **`e.target` vs `e.currentTarget`:** `target` is the element originally clicked; `currentTarget` is the element whose listener is currently running.
- **`e.stopPropagation()`:** Halts further upward travel without blocking the browser's default action (unlike `e.preventDefault()`).
