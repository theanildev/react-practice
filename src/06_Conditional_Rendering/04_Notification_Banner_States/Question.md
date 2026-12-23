# Notification Banner States

**Topic:** 06_Conditional_Rendering
**Difficulty:** Intermediate
**Concepts:** conditional rendering, array filtering, dismissible state, empty fallback, restore all

## Problem Statement
Create an interactive notification banner showcase with Info, Success, Warning, and Error states, per-banner dismissal, and a Restore All control.

## Requirements
- Display four banner types (`Info`, `Success`, `Warning`, `Error`) using shared alert classes (`demo-alert-*`).
- Allow filtering visible banners by severity (`All` or a specific type).
- Allow dismissing individual banners with an **× Dismiss** button.
- When all banners are dismissed, conditionally render a friendly empty state panel with a **Restore All** button.
- Track dismissed IDs cleanly in state (without mutating the master banner list).

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Click **Dismiss** on Warning banner | Warning disappears; badge count drops from `4` to `3` |
| Dismiss all 4 banners | Shows "All caught up!" empty state with **Restore All** button |
| Click **Restore All** | All 4 banners reappear immediately |

## Key Concepts Explained
- **Storing dismissed IDs vs deleting items:** Keeping `INITIAL_BANNERS` intact and tracking `dismissedIds` makes restoring all banners trivial and predictable.
- **Logical `&&` rendering:** Guarding sections like `visibleBanners.length === 0 && <EmptyState />` renders fallback UI cleanly only when needed.
- **Dictionary styling:** Mapping each severity (`info`, `success`, `warning`, `error`) to its alert CSS class and badge avoids repetitive branching.
