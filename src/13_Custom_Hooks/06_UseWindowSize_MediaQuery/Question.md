# useWindowSize and useMediaQuery Custom Hooks

**Topic:** 13_Custom_Hooks
**Difficulty:** Advanced
**Concepts:** Custom Hooks, `resize` Events, `window.matchMedia`, Responsive Breakpoints, Cleanup

## Problem Statement
Build `useWindowSize` and `useMediaQuery` custom hooks that track live viewport dimensions, evaluate CSS media queries reactively, and drive an adaptive grid preview.

## Requirements
- Create `useWindowSize.js` returning `{ width, height }` and updating on `window` `resize` events with proper listener cleanup.
- Create `useMediaQuery.js` accepting a CSS media query string (e.g., `(min-width: 768px)`) and subscribing to `matchMedia.addEventListener('change', ...)` with legacy `addListener` fallback.
- Display live viewport width, height, orientation, and active breakpoint label (`Mobile`, `Tablet`, `Desktop`, `Wide`).
- Show a table of evaluated media queries (`isMobile`, `isTablet`, `isDesktop`, `prefersReducedMotion`, `prefersDark`).
- Render an adaptive preview grid whose column count automatically adjusts to the active breakpoint (plus a manual simulated viewport width toggle to test without resizing the browser).

## Sample Input / Expected Output
| Viewport Width | Breakpoint | Adaptive Grid Columns |
| --- | --- | --- |
| `< 640px` | `Mobile` | `1` column |
| `640px – 1023px` | `Tablet` | `2` columns |
| `1024px – 1279px` | `Desktop` | `3` columns |
| `≥ 1280px` | `Wide` | `4` columns |

## Key Concepts Explained
- **`window.matchMedia`:** Unlike checking `window.innerWidth` on every pixel resize, `matchMedia` only fires its `change` callback when a breakpoint boundary is actually crossed.
- **SSR Guard:** Checking `typeof window !== 'undefined'` keeps custom hooks safe during server-side rendering or Node tests.
- **Cleanup Discipline:** Always remove `resize` and `matchMedia` listeners when the component unmounts or the query string changes.
