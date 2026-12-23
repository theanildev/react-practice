# Color Palette Picker

**Topic:** 03_UseState
**Difficulty:** Intermediate
**Concepts:** Object state updates, derived HEX conversion, immutable arrays, preset swatches

## Problem Statement
Build an interactive RGB color picker with live sliders, preset swatches, computed HEX/RGB readouts, and a saved mini swatch palette.

## Requirements
- Store `{ r, g, b }` channels in state and update them immutably using object spread (`{ ...prev, r: nextR }`).
- Compute the live `rgb(r, g, b)` string and `#RRGGBB` hex code during render.
- Choose readable foreground label ink (dark vs light) automatically based on color luminance.
- Include quick preset color swatches that populate all three channels at once.
- Allow saving unique colors into a mini swatch palette, clicking any saved swatch to load it back, and removing individual swatches immutably with `.filter()`.

## Sample Input / Expected Output
- **Input:** `r = 79`, `g = 70`, `b = 229`
- **Output:** Large preview box showing `#4F46E5` and `rgb(79, 70, 229)` with white label text. Clicking `"Save Swatch"` appends `#4F46E5` to the saved palette strip.

## Key Concepts Explained
- **Immutable Object Updates:** Always create a new object (`setRgb((prev) => ({ ...prev, g: value }))`) rather than mutating `rgb.g = value`.
- **Immutable Array Updates:** Add saved swatches with `[hex, ...prev]` and remove with `prev.filter((item) => item !== hex)`.
- **Derived Formatting:** Computing `hex` and contrast color from `{ r, g, b }` avoids duplicated state.
