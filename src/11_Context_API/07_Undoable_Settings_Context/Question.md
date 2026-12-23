# Undoable Settings Context

**Topic:** 11_Context_API
**Difficulty:** Advanced
**Concepts:** Context + useReducer, Undo History Stack, Scoped UI Preferences, Reset

## Problem Statement
Combine Context with `useReducer` to manage UI font size, density, and accent color settings with undo history and reset controls scoped cleanly to a preview card.

## Requirements
- Create `SettingsContext.jsx` using `useReducer` with `{ past, present, future? }` or `{ past, present }` state shape.
- Support actions: `SET_FONT_SIZE`, `SET_DENSITY`, `SET_ACCENT`, `UNDO`, and `RESET`.
- Ignore duplicate updates that don't actually change a value so the undo stack stays clean.
- Provide a control bar displaying the current undo stack depth and disabling `Undo` when `past` is empty.
- Apply the settings strictly to a scoped preview card so the rest of the dashboard remains untouched.

## Sample Input / Expected Output
| User Action | Undo Stack | Preview Card |
| --- | --- | --- |
| Change Font Size from `14px` to `18px` | 1 step available | Preview text grows to 18px |
| Switch Density to `Comfortable` | 2 steps available | Card padding increases |
| Click `Undo` | 1 step available | Density reverts; font stays 18px |
| Click `Reset` | 0 steps (or saved snapshot) | Restores default settings |

## Key Concepts Explained
- **Time-Travel / Undo Stack**: Storing previous `present` snapshots in a `past` array lets `UNDO` simply pop the latest snapshot back into `present`.
- **`useReducer` + Context**: Ideal when multiple interdependent fields and history transitions benefit from explicit action types.
- **No-Op Guarding**: Skipping history pushes when the selected value equals the current value avoids redundant undo steps.
