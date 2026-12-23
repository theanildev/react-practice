# Window Resize Tracker

**Topic:** 04_UseEffect
**Difficulty:** Intermediate
**Concepts:** `useEffect`, `window.addEventListener('resize')`, listener cleanup, derived breakpoints

## Problem Statement
Track the browser viewport width and height in real time using a `resize` event listener with proper cleanup and display the active responsive breakpoint badge.

## Requirements
- Read initial `window.innerWidth` and `window.innerHeight` safely into state.
- Subscribe to the `window` `resize` event inside `useEffect` with an empty dependency array (`[]`).
- Remove the listener in the cleanup function using `window.removeEventListener` with the exact same handler reference.
- Compute and display the active breakpoint (`xs`, `sm`, `md`, `lg`, `xl`) alongside orientation (`Landscape` / `Portrait`) and aspect ratio.
- Render a visual ruler highlighting all breakpoint ranges and marking the current active tier.
- Track how many resize events have fired since mount.

## Sample Input / Expected Output
| Viewport Width | Expected Breakpoint |
| --- | --- |
| `< 640px` | `xs` |
| `640px – 767px` | `sm` |
| `768px – 1023px` | `md` |
| `1024px – 1279px` | `lg` |
| `>= 1280px` | `xl` |

## Key Concepts Explained
- **Stable handler reference:** `removeEventListener('resize', handleResize)` only works when passed the exact same function object registered with `addEventListener`.
- **Single subscription on mount:** Using `[]` attaches one listener per mounted instance instead of detaching and re-attaching on every render.
- **Derived values over extra state:** Breakpoint, orientation, and aspect ratio are pure calculations from `width` and `height`, so computing them during render avoids duplicated state.
