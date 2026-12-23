# Role Based Dashboard View

**Topic:** 06_Conditional_Rendering
**Difficulty:** Intermediate
**Concepts:** RBAC permission map, conditional action controls, read-only vs privileged views

## Problem Statement
Switch between Viewer, Editor, and Admin roles to conditionally show or hide Edit, Publish, and Delete controls across a sample content dashboard.

## Requirements
- Define a declarative `ROLE_PERMISSIONS` object mapping `viewer`, `editor`, and `admin` to `{ canEdit, canPublish, canDelete, badgeClass, summary }`.
- Render a role switcher at the top and a permission matrix showing enabled vs locked capabilities.
- Display a table of sample articles with action buttons rendered strictly according to the active role:
  - **Viewer:** Read-only (no action buttons; displays `View Only` pill).
  - **Editor:** Can **Edit** drafts and **Publish / Unpublish**.
  - **Admin:** Full access including **Delete** (plus a Restore button when all items are deleted).
- Log the latest simulated action inside an info banner.

## Sample Input / Expected Output
| Active Role | Visible Row Controls |
| --- | --- |
| `Viewer` | `View Only` label (no Edit, Publish, or Delete buttons) |
| `Editor` | `Edit` and `Publish` / `Unpublish` |
| `Admin` | `Edit`, `Publish` / `Unpublish`, and `Delete` |

## Key Concepts Explained
- **Permission-driven UI:** Checking `perms.canDelete` instead of scattering `role === 'admin'` everywhere makes adding future roles (like `moderator`) a one-line config change.
- **Security note:** Frontend conditional rendering improves UX, while real applications must always enforce authorization on the backend API too.
