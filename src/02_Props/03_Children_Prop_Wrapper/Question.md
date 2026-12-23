# Children Prop Wrapper

**Topic:** 02_Props
**Difficulty:** Beginner
**Concepts:** `props.children`, composition over inheritance, named slot props (`header`, `footer`)

## Problem Statement
Create a reusable `PanelCard` layout wrapper that composes arbitrary JSX via the `children` prop alongside optional `header` and `footer` slots.

## Requirements
- Create `PanelCard.jsx` accepting `header`, `footer`, `children`, and optional `muted` props.
- Render `header` and `footer` sections only when provided (avoid empty divider borders).
- Use `PanelCard` in at least 3 different ways:
  - Plain body content (`children` only)
  - Body + string `header` + action button `footer`
  - Rich JSX elements passed into `header` (title + badge), `children` (a mini list or form), and `footer`.

## Sample Input / Expected Output
- **Input:** `<PanelCard header={...} footer={<button>Save</button>}>...</PanelCard>`
- **Output:** Structured card displaying the top header bar, flexible middle body content, and bottom footer action row.

## Key Concepts Explained
- **The Special `children` Prop:** Everything nested between `<PanelCard>` and `</PanelCard>` is automatically passed as `props.children`.
- **Named Slot Props:** Passing JSX through props like `header` and `footer` lets parents control multiple layout regions flexibly.
- **Composition in React:** Instead of building rigid specialized cards (`UserPanel`, `SettingsPanel`), compose generic wrapper components with whatever JSX content you need.
