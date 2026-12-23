# Programmatic Navigation with useNavigate

**Topic:** 10_React_Router
**Difficulty:** Intermediate
**Concepts:** useNavigate, location.state, History Controls, Form Redirect, MemoryRouter

## Problem Statement
Implement a checkout submission flow that redirects programmatically with `useNavigate()` and passes order details via `location.state`, alongside Back and Forward history buttons.

## Requirements
- Wrap the app in `<MemoryRouter>` starting at `/checkout`.
- Provide a simple checkout form (customer name, plan selection, and quantity).
- On submit, generate a mock order ID and call `navigate('/confirmation', { state: { ... } })`.
- On `/confirmation`, read the passed details from `useLocation().state` and show a fallback warning if the user lands there without state.
- Provide **Back** (`navigate(-1)`) and **Forward** (`navigate(1)`) buttons in the header so learners can step through the in-memory history stack.

## Sample Input / Expected Output
| Action | Route | Result |
| --- | --- | --- |
| Fill name "Asha", select "Pro", submit | `/confirmation` | Success banner with order ID, "Asha", "Pro", and total price |
| Click `Back` | `/checkout` | Returns to the checkout form |
| Click `Forward` | `/confirmation` | Moves forward again with the preserved `location.state` |

## Key Concepts Explained
- **`useNavigate()`**: Returns a function to trigger navigation from event handlers or effects (e.g., after form submission or login).
- **Passing `state`**: `navigate(path, { state })` stores serializable data on the history entry without cluttering the URL query string.
- **History Deltas**: Passing `-1` or `1` to `navigate()` mimics clicking the browser's Back or Forward buttons.
