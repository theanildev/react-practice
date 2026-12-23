# Shopping Cart Context

**Topic:** 11_Context_API
**Difficulty:** Intermediate
**Concepts:** CartContext, Derived Totals, Immutable Updates, Custom Hook

## Problem Statement
Build a `CartContext` that manages add, remove, increment, decrement, clear, total item count, and subtotal across separate product catalog and cart summary components.

## Requirements
- Create `CartContext.jsx` exposing `items`, `addItem`, `removeItem`, `incrementQty`, `decrementQty`, `clearCart`, `totalCount`, and `subtotal`.
- Adding an existing product increments its quantity instead of duplicating the row.
- Decrementing an item whose quantity is `1` removes it cleanly from the cart.
- Derive `totalCount` and `subtotal` using `useMemo` rather than storing redundant state.
- Display a live item count badge and interactive catalog alongside the cart summary.

## Sample Input / Expected Output
| Action | Total Count | Subtotal |
| --- | --- | --- |
| Add Mechanical Keyboard (\$89) | 1 | \$89.00 |
| Add it again | 2 | \$178.00 |
| Decrement quantity | 1 | \$89.00 |
| Clear cart | 0 | \$0.00 |

## Key Concepts Explained
- **Immutable State Updates**: Always return new arrays/objects via `map` and `filter` so React detects changes reliably.
- **Derived State**: Calculating `totalCount` and `subtotal` from `items` keeps the state minimal and prevents synchronization bugs.
- **Shared Actions**: Both the catalog cards and the summary table call context methods directly.
