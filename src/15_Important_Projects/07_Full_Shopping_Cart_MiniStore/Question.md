# Full Shopping Cart Mini Store

**Topic:** 15_Important_Projects
**Difficulty:** Advanced
**Concepts:** Component Modularity, Search/Filter/Sort Pipeline, Quick-View Modal, Cart Drawer, Coupon & Tax Calculation, Checkout Receipt

## Problem Statement
Build a complete mini storefront with search, category filtering, sorting, a product quick-view modal, a slide-in Cart drawer with quantity controls, coupon code (`SAVE10`), tax/shipping calculation, and a checkout confirmation receipt.

## Requirements
- Split code cleanly across modular files:
  - `products.js` — Product catalog dataset and category list.
  - `ProductModal.jsx` — Quick-view modal displaying details, rating, specs, and Add to Cart action.
  - `CartDrawer.jsx` — Slide-in/side Cart panel with quantity controls, coupon input (`SAVE10` for 10% off), subtotal, discount, shipping (`Free` at `$100+`, otherwise `$7.99`), 8% tax, total, and Checkout button.
  - `Solution.jsx` — Main storefront state orchestration, search, category pills, sort dropdown, product grid, and order confirmation receipt.
- Persist the shopping cart safely under `rp_15_cart` in `localStorage`.
- Provide clear visual empty states and instant stock/quantity feedback.

## Sample Input / Expected Output
| User Action | Expected Result |
| --- | --- |
| Search `"keyboard"` or filter `Audio` | Product grid narrows instantly |
| Click **Quick View** | `ProductModal` opens with full description & Add to Cart |
| Apply coupon `SAVE10` | Applies 10% discount to subtotal; shows green confirmation badge |
| Order subtotal `>= $100` | Shipping becomes `FREE` (`$0.00`) |
| Click **Checkout** | Clears cart & displays generated order receipt with order ID |

## Key Concepts Explained
- **Modular Architecture:** Separating data (`products.js`), modal (`ProductModal.jsx`), and drawer (`CartDrawer.jsx`) keeps every file focused and easy to read.
- **Derived Pricing:** Computing subtotal, discount, shipping, tax, and grand total from cart items prevents stale totals.
- **Memoized Catalog Pipeline:** Chaining search → category filter → immutable sort inside `useMemo` keeps filtering fast and side-effect free.
