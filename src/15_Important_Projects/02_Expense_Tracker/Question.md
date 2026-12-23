# Expense Tracker

**Topic:** 15_Important_Projects
**Difficulty:** Intermediate
**Concepts:** Derived State, CRUD Operations, `reduce` Aggregations, Filtering, Pure CSS Bar Chart, `localStorage` Persistence

## Problem Statement
Create an expense tracker with income and expense entry creation, category selection, live balance summary cards, type filtering, deletion, and a category breakdown bar chart.

## Requirements
- Start with helpful sample transactions persisted safely under `localStorage` key `rp_15_expenses`.
- Form to add a new transaction with title, amount (`> 0`), type (`income` / `expense`), and category (`Salary`, `Freelance`, `Food`, `Rent`, `Transport`, `Shopping`, `Utilities`).
- Display three derived summary cards: **Net Balance**, **Total Income**, and **Total Expenses**.
- Allow filtering the transaction ledger by `All`, `Income`, or `Expense`, and deleting individual entries.
- Render a pure-CSS/SVG horizontal bar chart breaking down expense totals by category.

## Sample Input / Expected Output
| Action | Expected Result |
| --- | --- |
| Add Expense `Coffee`, `$12.50`, `Food` | Expense total increases by `$12.50`; Balance decreases by `$12.50` |
| Filter by **Income** | Ledger shows only income rows while summary totals remain accurate |
| Delete any entry | Totals, ledger, and category bar chart recalculate instantly |

## Key Concepts Explained
- **Single Source of Truth:** Store only the `transactions` array in state; compute `income`, `expense`, `balance`, and category totals with `useMemo`.
- **Safe Persistence:** Guard every `localStorage` read/write in `try/catch` and namespace the key (`rp_15_expenses`).
- **Zero-Dependency Charting:** Clean CSS percentage bars provide responsive visual feedback without heavy chart libraries.
