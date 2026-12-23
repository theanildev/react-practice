# Array Methods Explorer

**Topic:** 14_JavaScript
**Difficulty:** Beginner
**Concepts:** `map`, `filter`, `reduce`, `find`, `some`, `every`, Immutable `sort`

## Problem Statement
Explore core JavaScript array methods interactively over a sample employee dataset, inspecting the exact code snippet and comparing input vs output JSON.

## Requirements
- Provide a clean sample array of employees (`id`, `name`, `department`, `salary`, `active`).
- Provide pill buttons for all 7 methods: `map`, `filter`, `reduce`, `find`, `some`, `every`, and immutable `sort`.
- Display the exact JavaScript expression being executed so beginners see the syntax clearly.
- Render the original **Input JSON** side by side with the live **Output JSON**.
- Ensure `sort` copies the array first (`[...employees].sort(...)`) so it never mutates the original dataset.

## Sample Input / Expected Output
| Method | Operation | Output Type |
| --- | --- | --- |
| `map` | Extract `"Name (Department)"` labels | Array of strings |
| `filter` | Active engineers | Subset array |
| `reduce` | Total salary payroll | Single number |
| `find` | First employee earning `> 110000` | Single object |
| `some` / `every` | Check inactive or salary threshold | Boolean |
| `sort` | Copy & sort by salary descending | Sorted new array |

## Key Concepts Explained
- **Immutability in React:** Methods like `map` and `filter` return new arrays automatically, whereas `.sort()` mutates in place — always spread `[...arr].sort(...)` first.
- **`reduce` Accumulator:** Reduces an array down to a single summary value (sum, object map, or grouped counts).
- **Short-Circuiting:** `find`, `some`, and `every` stop iterating as soon as the answer is determined.
