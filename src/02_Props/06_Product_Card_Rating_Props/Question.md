# Product Card Rating Props

**Topic:** 02_Props
**Difficulty:** Intermediate
**Concepts:** Nested object props, multi-component composition, discount calculation, cart callback props

## Problem Statement
Render a responsive product grid where each `ProductCard` receives nested price, discount, and rating props and reports add-to-cart clicks to update a live mini cart badge.

## Requirements
- Create `RatingBadge.jsx` to render a star rating summary badge from `rating` (`score` and `count`) props.
- Create `ProductCard.jsx` accepting a `product` object (with nested `pricing` and `rating` objects) plus an `onAddToCart` callback prop.
- Compute the discounted final price and savings percentage from the nested `pricing` object.
- Display a live mini cart bar in `Solution.jsx` showing total item count, total cart cost, and a `"Clear Cart"` button.

## Sample Input / Expected Output
- **Input:** Product `{ title: "Wireless Headphones", pricing: { original: 120, discountPercent: 25 }, rating: { score: 4.8, count: 312 } }`
- **Output:** Card showing `"$90.00"` (with `"$120.00"` struck through and `"-25%"` badge), `"4.8 (312)"` rating badge, and `"Add to Cart"` button that increments the cart summary.

## Key Concepts Explained
- **Nested Object Props:** Grouping related fields (`pricing: { original, discountPercent }`, `rating: { score, count }`) keeps component signatures clean and structured.
- **Composing Sub-Components:** `ProductCard` delegates rating display to `RatingBadge`, creating a shallow, readable component tree.
- **Callback Propagation:** Each card calls `onAddToCart(product)` so the parent owns cart state and calculates the running subtotal.
