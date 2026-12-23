# Product List Catalog

**Topic:** 07_List_Rendering
**Difficulty:** Beginner
**Concepts:** `Array.prototype.map`, `key` prop, conditional badges, currency formatting, view toggle

## Problem Statement
Render a catalog of products as either cards or table rows with category badges, formatted prices, and stock status indicators.

## Requirements
- Store an array of product objects in a helper data file (`productsData.js`).
- Render each product using `.map()` with a unique `key={product.id}`.
- Display the product name, category badge, formatted USD price, rating, and an in-stock / out-of-stock badge.
- Allow switching between a **Cards** grid view and a **Table** view.
- Show a quick summary row with total products, in-stock count, and out-of-stock count.

## Sample Input / Expected Output
- **Input:** `{ id: 101, name: 'Mechanical Keyboard', category: 'Electronics', price: 89.99, stock: 14 }`
- **Output:** Card/row showing `Mechanical Keyboard`, badge `Electronics`, price `$89.99`, and green badge `In Stock (14)`.
- **Input:** `{ id: 104, name: 'Ergonomic Footrest', category: 'Office', price: 45, stock: 0 }`
- **Output:** Card/row showing `Ergonomic Footrest`, badge `Office`, price `$45.00`, and red badge `Out of Stock`.

## Key Concepts Explained
- **`.map()` in JSX:** Transforms each data object into a React element array.
- **Stable `key` props:** Giving each item a unique ID helps React efficiently update only changed DOM nodes.
- **Formatting utilities:** `Intl.NumberFormat` formats numbers reliably as currency without manual string concatenation.
- **Conditional styling:** Mapping stock status and category names to CSS badge classes keeps JSX readable.
