# Pagination Data Table

**Topic:** 07_List_Rendering
**Difficulty:** Advanced
**Concepts:** Client-side pagination, array slicing, dynamic page bounds, page size selector

## Problem Statement
Paginate a 32-row dataset in a table with a configurable page size selector, navigation buttons, numbered page controls, and a range summary.

## Requirements
- Generate or store a 32-row employee dataset in a helper module (`employeesData.js`).
- Allow choosing page size: **5**, **10**, or **15** rows per page.
- Reset `currentPage` safely back to `1` whenever page size changes.
- Provide **First**, **Prev**, numbered page buttons, **Next**, and **Last** controls (disabled appropriately at boundaries).
- Display a clear range summary such as `Showing 1–10 of 32 records`.

## Sample Input / Expected Output
- **Input:** 32 records, page size `10`, navigate to page `4`.
- **Output:** Table displays records 31–32 and summary reads `Showing 31–32 of 32 records`; **Next** and **Last** are disabled.
- **Input:** Change page size from `10` to `15`.
- **Output:** `totalPages` updates to `3`, `currentPage` resets to `1`, and records 1–15 are shown.

## Key Concepts Explained
- **Slice math:** `startIndex = (currentPage - 1) * pageSize`, `endIndex = startIndex + pageSize`, then `data.slice(startIndex, endIndex)`.
- **Total pages:** `Math.max(1, Math.ceil(totalItems / pageSize))` ensures at least 1 page even for empty lists.
- **Clamping & resets:** Resetting to page 1 on page-size change avoids landing on a non-existent page.
