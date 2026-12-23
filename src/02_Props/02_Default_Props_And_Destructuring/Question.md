# Default Props & Destructuring

**Topic:** 02_Props
**Difficulty:** Beginner
**Concepts:** ES6 destructuring, default parameter values, optional props, fallback UI

## Problem Statement
Create a reusable `AlertBanner` component that uses ES6 parameter destructuring and default values so omitted props fall back gracefully.

## Requirements
- Build `AlertBanner.jsx` destructuring `{ title = 'Notice', message = 'No additional details provided.', type = 'info', dismissible = false, onDismiss }`.
- Map `type` (`info`, `success`, `warning`, `error`) to the shared `demo-alert-*` classes.
- Show an alert rendered with **zero** props passed (`<AlertBanner />`) alongside customized alerts.
- Support optional dismiss behavior when `dismissible` is `true` and provide a reset button to bring dismissed banners back.

## Sample Input / Expected Output
- **Input:** `<AlertBanner />` (no props passed)
- **Output:** Blue info alert showing default title `"Notice"` and default message `"No additional details provided."`
- **Input:** `<AlertBanner title="Saved" message="Profile updated." type="success" dismissible />`
- **Output:** Green success alert with a working `"Dismiss"` button

## Key Concepts Explained
- **ES6 Destructuring:** Instead of repeatedly typing `props.title` and `props.type`, destructure directly in the function signature: `function AlertBanner({ title, type })`.
- **Default Parameters:** In modern React functional components, ES6 default values (`type = 'info'`) replace the legacy `Component.defaultProps` pattern.
- **Note on `undefined` vs `null`:** Default parameter values apply only when a prop is omitted or explicitly `undefined` — passing `null` or `""` keeps that passed value.
