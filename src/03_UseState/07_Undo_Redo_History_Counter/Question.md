# Undo / Redo History Counter

**Topic:** 03_UseState
**Difficulty:** Advanced
**Concepts:** Immutable history stack (`{ past, present, future }`), undo/redo transitions, state timeline

## Problem Statement
Implement a counter backed by an immutable `{ past, present, future }` history stack supporting `+1`, `+5`, `-1`, custom set value, Undo, Redo, Reset, and a visual timeline.

## Requirements
- Store state in a single object: `{ past: [], present: 0, future: [] }`.
- Every new change (`+1`, `+5`, `-1`, or custom value):
  - Appends old `present` to `past`
  - Sets `present` to the new value
  - Clears `future` (just like standard text editors)
- **Undo:** Moves the last item of `past` to `present`, and prepends the old `present` onto `future`. Disabled when `past.length === 0`.
- **Redo:** Moves the first item of `future` to `present`, and appends old `present` onto `past`. Disabled when `future.length === 0`.
- Render a visual timeline highlighting `past` (slate badges), `present` (primary badge), and `future` (amber badges).
- Never mutate `past` or `future` arrays in place (no `.push()`, `.pop()`, or `.shift()`).

## Sample Input / Expected Output
- **Input:** Start `0` → `+5` → `+1` → `Undo`
- **Output:** `past: [0]`, `present: 5`, `future: [6]`. Redo becomes enabled.

## Key Concepts Explained
- **Time-Travel Data Structure:** Storing `{ past, present, future }` models undo/redo cleanly without external libraries.
- **Why Clear `future` on New Edit:** Once you undo and then make a *new* change, the old redo branch no longer represents a valid forward path.
- **Immutable Updates:** Use slice and spread (`past.slice(0, -1)`, `[...past, present]`, `future.slice(1)`) so React reliably detects state changes.
