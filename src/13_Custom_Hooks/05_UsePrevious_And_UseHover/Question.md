# usePrevious and useHover Custom Hooks

**Topic:** 13_Custom_Hooks
**Difficulty:** Intermediate
**Concepts:** Custom Hooks, `useRef`, `useEffect`, DOM Event Listeners, Cleanup, Delta Tracking

## Problem Statement
Create `usePrevious` (using `useRef`) and `useHover` custom hooks to power a stock price delta tracker and interactive hoverable info cards.

## Requirements
- Create `usePrevious.js` that stores the previous render's value in a ref updated inside `useEffect` and returns it.
- Create `useHover.js` returning `[ref, isHovered]` by attaching `mouseenter` and `mouseleave` listeners and cleaning them up properly.
- Power a stock ticker widget showing current price, previous price, dollar delta, percentage change, and directional badge (Up / Down / Unchanged).
- Power three hoverable info cards that react visually when hovered using `useHover`, revealing extra tips without CSS-only hacks.

## Sample Input / Expected Output
| Stock Ticker Action | Previous | Current | Delta Badge |
| --- | --- | --- | --- |
| Initial render | `—` | `$185.00` | `Initial` |
| Click **+$3.50** | `$185.00` | `$188.50` | `▲ +$3.50 (+1.89%)` (green) |
| Click **−$5.00** | `$188.50` | `$183.50` | `▼ -$5.00 (-2.65%)` (red) |
| Move mouse onto Info Card | — | — | Card border highlights & badge changes to `Hovering` |

## Key Concepts Explained
- **How `usePrevious` Works:** `useEffect` runs *after* React paints the screen, so during render `ref.current` still holds the value from the *previous* render.
- **No Extra Re-render:** Updating `ref.current` does not trigger another render cycle.
- **Safe Listener Cleanup:** Always remove `mouseenter` and `mouseleave` listeners in the `useEffect` cleanup function to prevent memory leaks.
