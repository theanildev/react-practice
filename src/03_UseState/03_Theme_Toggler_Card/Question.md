# Theme Toggler Card

**Topic:** 03_UseState
**Difficulty:** Beginner
**Concepts:** String enum state, theme lookup objects, scoped inline theming

## Problem Statement
Create a scoped theme toggler (`Light`, `Dark`, `Sunset`) that updates only the demo card's colors, border, and typography contrast without modifying the rest of the page.

## Requirements
- Store the active theme key (`light`, `dark`, `sunset`) in `useState`.
- Define a `THEMES` lookup object containing surface background, text color, muted text color, border color, and accent color for each theme.
- Render pill buttons for switching between all three themes.
- Apply the active theme strictly to the preview card container (never touch `document.body` or global CSS).

## Sample Input / Expected Output
- **Input:** User clicks `"Dark"` or `"Sunset"`
- **Output:** The preview card smoothly transitions to the chosen palette while the surrounding dashboard stays untouched.

## Key Concepts Explained
- **Lookup Objects Over `if/else`:** Storing theme tokens in a `THEMES` dictionary makes adding new themes trivial and keeps JSX concise.
- **Scoped Styling:** Passing computed style objects directly to a container component isolates theme changes cleanly to one widget.
- **Accessible Contrast:** Pair light backgrounds with dark ink and dark backgrounds with light ink so text remains readable in every state.
