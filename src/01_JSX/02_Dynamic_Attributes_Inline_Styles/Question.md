# Dynamic Attributes & Inline Styles

**Topic:** 01_JSX
**Difficulty:** Beginner
**Concepts:** Dynamic `className`, inline `style` objects, camelCase CSS properties, computed attributes

## Problem Statement
Create an interactive profile banner that dynamically updates avatar color, initials, border radius, and status badge `className` using JSX attributes and inline styles.

## Requirements
- Compute avatar initials automatically from the entered full name.
- Switch the avatar background color using a preset color picker or buttons.
- Adjust the avatar `borderRadius` dynamically (Square, Rounded, Circle) via an inline `style` object.
- Toggle user status (`Online`, `Away`, `Offline`) and map it dynamically to shared badge classes (`demo-badge-green`, `demo-badge-amber`, `demo-badge-slate`).
- Display the currently applied inline `style` object and `className` string so learners can inspect the exact JSX values.

## Sample Input / Expected Output
- **Input:** Name = `"Priya Nair"`, Color = `"#4f46e5"`, Shape = `"Circle"` (`50%`), Status = `"Online"`
- **Output:**
  - Circular indigo avatar showing `"PN"`
  - Status badge styled with `demo-badge demo-badge-green` displaying `"Online"`
  - Live preview of the generated `style` object and `className`

## Key Concepts Explained
- **`className` Instead of `class`:** Because `class` is a reserved keyword in JavaScript, JSX uses `className` to apply CSS classes.
- **Inline Styles Are Objects:** Pass a JS object with camelCase property names (`borderRadius`, `backgroundColor`, `fontSize`) instead of a CSS string.
- **Dynamic Attributes:** Any HTML/JSX attribute (`style`, `className`, `title`, `aria-label`, `disabled`) can accept a JavaScript expression.
- **Lookup Maps:** Using a plain object like `STATUS_CLASS[status]` keeps conditional class logic clean and readable.
