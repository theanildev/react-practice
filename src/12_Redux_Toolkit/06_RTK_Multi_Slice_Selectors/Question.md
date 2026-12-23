# RTK Multi-Slice Memoized Selectors

**Topic:** 12_Redux_Toolkit
**Difficulty:** Advanced
**Concepts:** Multiple Slices, createSelector, Memoization, Cross-Slice Derived Data

## Problem Statement
Combine three Redux Toolkit slices (`authSlice.js`, `filtersSlice.js`, and `inventorySlice.js`) using memoized `createSelector` functions to compute filtered low-stock summary statistics.

## Requirements
- Create three separate slices: `authSlice.js` (active role/warehouse user), `filtersSlice.js` (search, category, low-stock threshold, low-stock-only flag), and `inventorySlice.js` (stock items + restock action).
- Build `selectors.js` using `createSelector` from `@reduxjs/toolkit` to derive:
  - `selectFilteredInventory`
  - `selectInventoryStats` (total matching SKUs, low-stock count, total units, estimated inventory value)
- Track and display how many times the memoized selector actually recomputed — switching unrelated auth state should **not** trigger a recomputation!
- Allow Managers to restock low-stock items (`+10` units) while Viewers see read-only controls.

## Sample Input / Expected Output
| Action | Low-Stock Selector Recomputations | Result |
| --- | --- | --- |
| Toggle user role `Manager` ↔ `Viewer` | **Does NOT increment** | Auth slice updated independently |
| Lower or raise low-stock threshold | Increments by 1 | Stats & warning badges update |
| Click `+10 Restock` as Manager | Increments by 1 | Item stock rises above threshold |

## Key Concepts Explained
- **Domain Separation with Multiple Slices**: Splitting auth, filters, and inventory keeps reducers compact and focused.
- **`createSelector` Memoization**: Caches derived results based on input selector references; unrelated slice updates reuse the cached output instantly.
- **Role-Aware UI**: Reading `authSlice` alongside derived inventory selectors cleanly controls permissions.
