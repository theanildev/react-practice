# Hover Tooltip Gallery

**Topic:** 05_Event_Handling
**Difficulty:** Intermediate
**Concepts:** `onMouseEnter`, `onMouseLeave`, `onFocus`, `onBlur`, tooltip positioning, active item highlight

## Problem Statement
Create an interactive card gallery that reveals rich contextual tooltips and highlights the active card when hovered or focused.

## Requirements
- Store gallery items in a separate helper file (`galleryItems.js`) with title, tag, summary, and detailed tip fields.
- Use `onMouseEnter` and `onMouseLeave` on each card to track the currently hovered item ID.
- Also wire `onFocus` and `onBlur` with `tabIndex={0}` so keyboard users can preview the exact same tooltip cleanly.
- Highlight the active card with a border/shadow change and render a floating tooltip banner containing extra details.
- Include a sticky preview panel underneath showing the currently active item (or instructions when none is active).

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Hover over a gallery card | Card highlights with primary border and floating tooltip appears |
| Move mouse off the card | Tooltip disappears and card returns to neutral styling |
| Tab to a card with keyboard | Same tooltip and highlight state trigger for accessibility |

## Key Concepts Explained
- **`onMouseEnter` vs `onMouseOver`:** `onMouseEnter` does not bubble from child elements, avoiding flickering tooltips when moving the cursor over inner text or badges.
- **Accessible hover equivalents:** Pairing `onMouseEnter`/`onMouseLeave` with `onFocus`/`onBlur` ensures tooltip details are never locked behind a mouse-only interaction.
- **Single source of truth:** Tracking just `activeId` in state keeps highlighting and tooltip visibility perfectly synchronized.
