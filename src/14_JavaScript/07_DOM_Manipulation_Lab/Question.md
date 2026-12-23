# DOM Manipulation Lab (Safe useRef)

**Topic:** 14_JavaScript
**Difficulty:** Advanced
**Concepts:** `useRef`, `.focus()`, `.scrollIntoView()`, `getBoundingClientRect()`, `classList`, Inline Style Imperative API

## Problem Statement
Demonstrate safe, scoped imperative DOM manipulation in React using `useRef` to focus inputs, scroll smoothly, measure geometry, toggle classes, and adjust inline styles directly on a target box.

## Requirements
- Keep all direct DOM mutations scoped strictly to elements held by `useRef` (never query global `document.querySelector` arbitrarily).
- Provide buttons to:
  1. Focus and select a target text input via `.focus()` / `.select()`.
  2. Smooth-scroll to a target preview box via `.scrollIntoView({ behavior: 'smooth', block: 'center' })`.
  3. Measure live layout geometry using `.getBoundingClientRect()` (`width`, `height`, `top`, `left`).
  4. Toggle a highlight CSS class via `element.classList.toggle(...)`.
  5. Update direct inline style (`transform`, `backgroundColor`, `borderColor`) imperatively on the target box without re-rendering React state.
- Include a reset button restoring the target box's class and style back to defaults.

## Sample Input / Expected Output
| Button | Imperative DOM API | Result |
| --- | --- | --- |
| **Focus Input** | `inputRef.current.focus()` | Cursor moves into the input and text is selected |
| **Scroll to Box** | `boxRef.current.scrollIntoView(...)` | Viewport scrolls smoothly to the target card |
| **Measure Box** | `boxRef.current.getBoundingClientRect()` | Displays exact pixel `width`, `height`, `top`, `left` |
| **Toggle Highlight** | `boxRef.current.classList.toggle(...)` | Switches border & background directly via DOM API |

## Key Concepts Explained
- **Declarative First, Imperative When Needed:** Use React state/props for data-driven UI; reach for `useRef` when calling browser-only APIs (focus, scroll, media, measurement).
- **Null Safety:** Always guard `if (!ref.current) return;` before touching DOM nodes.
- **No `dangerouslySetInnerHTML`:** Safe DOM labs never inject raw HTML strings into elements.
