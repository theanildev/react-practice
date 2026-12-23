# Conditional JSX Badges

**Topic:** 01_JSX
**Difficulty:** Intermediate
**Concepts:** Conditional rendering, short-circuit `&&` pitfall, ternary `? :`, render helper functions

## Problem Statement
Demonstrate short-circuit `&&`, ternary expressions, and a render helper function while exposing and fixing the classic JSX `count && <Badge />` bug that accidentally renders `0`.

## Requirements
- Provide controls for `unreadCount` (including `0`), `isVerified`, and `accountRole` (`guest`, `member`, `admin`).
- Display a side-by-side comparison showing:
  - **Buggy:** `{unreadCount && <Badge />}` which renders a stray `0` in the DOM when `unreadCount === 0`.
  - **Fixed:** `{unreadCount > 0 && <Badge />}` and ternary `{unreadCount > 0 ? ... : null}`.
- Use a ternary operator to display Verified / Unverified status badges.
- Use a render helper function (`renderRoleBadge(role)`) to cleanly handle multi-branch conditions without nested ternaries.

## Sample Input / Expected Output
- **Input:** `unreadCount = 0`, `isVerified = false`, `accountRole = "guest"`
- **Output:**
  - Buggy card visibly shows a stray `0` where the badge would be
  - Fixed card shows nothing (or `"All caught up"`) with zero stray numbers
  - Verification badge shows `"Unverified"`, Role badge shows `"Guest Access"`

## Key Concepts Explained
- **Why `0` Renders in JSX:** In JavaScript, `0 && <Badge />` evaluates to `0`. React ignores `false`, `null`, and `undefined`, but **renders** numbers including `0`!
- **Safe Short-Circuiting:** Always convert counts to booleans using `count > 0 && <Badge />` or `Boolean(count) && <Badge />`.
- **Ternary Operator:** Best for choosing between two UI branches (`condition ? <A /> : <B />`).
- **Render Helper Functions:** For 3+ branches (like user roles or statuses), a helper function with `switch` or early returns beats deeply nested ternaries.
