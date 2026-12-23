# Callback Props Parent-Child

**Topic:** 02_Props
**Difficulty:** Intermediate
**Concepts:** Callback props, child-to-parent communication, lifting state up, event log

## Problem Statement
Build child components (`ColorButton` and `StepControls`) that notify their parent component via callback props when the user clicks actions.

## Requirements
- Create `ColorButton.jsx` that accepts `label`, `color`, `isActive`, and `onSelect` callback prop. Clicking it calls `onSelect(color, label)`.
- Create `StepControls.jsx` that accepts `step`, `onIncrement`, `onDecrement`, and `onReset` callbacks.
- Hold the selected accent color, current value, and recent event log inside the parent `Solution` component.
- Update a live preview box immediately when either child triggers a callback.

## Sample Input / Expected Output
- **Input:** User clicks `"Emerald"` color button, then clicks `"+1"` twice in `StepControls`
- **Output:**
  - Parent preview box updates border/badge to Emerald and count to `2`
  - Event log displays the latest callbacks sent from child to parent

## Key Concepts Explained
- **Child-to-Parent Data Flow:** Props flow downward, so children communicate upward by invoking functions (callbacks) passed down by the parent.
- **Separation of Concerns:** `ColorButton` and `StepControls` stay stateless and reusable because they do not own the app's state.
- **Passing Arguments Up:** Using `onClick={() => onSelect(color, label)}` lets a child send specific event payloads to its parent handler.
