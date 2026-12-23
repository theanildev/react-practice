# Reusable Button Variants

**Topic:** 02_Props
**Difficulty:** Intermediate
**Concepts:** Variant & size props, loading/disabled states, rest/spread prop forwarding (`...rest`)

## Problem Statement
Design a reusable `ActionButton` component supporting visual `variant`, `size`, `loading`, and `disabled` props along with `...rest` HTML attribute forwarding.

## Requirements
- Create `ActionButton.jsx` accepting: `variant` (`default`, `primary`, `success`, `danger`, `warning`), `size` (`sm`, `md`), `loading`, `disabled`, `children`, and `...rest`.
- Forward native attributes like `onClick`, `type`, `title`, `aria-label`, and `data-testid` directly to the underlying `<button>` using `{...rest}`.
- Disable the button automatically when `loading` or `disabled` is `true`, and show a `"Loading..."` label when `loading` is active.
- Build an interactive playground in `Solution.jsx` allowing users to test variants, sizes, loading simulation, and forwarded attributes.

## Sample Input / Expected Output
- **Input:** `<ActionButton variant="primary" size="md" loading={false} title="Save item" onClick={fn}>Save</ActionButton>`
- **Output:** Primary styled button that triggers `fn` on click and shows tooltip `"Save item"`. When `loading={true}`, it becomes disabled and displays `"Loading..."`.

## Key Concepts Explained
- **Design System Props:** Mapping prop strings (`variant`, `size`) to CSS classes keeps button styling consistent across an app.
- **Rest/Spread (`...rest`):** Captures any extra attributes passed by callers and spreads them onto the native `<button>` element without manually listing every HTML prop.
- **Safe Defaults:** Setting `type = 'button'` prevents accidental form submissions when used inside `<form>` elements.
