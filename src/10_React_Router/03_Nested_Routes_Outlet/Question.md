# Nested Routes and Outlet Layout

**Topic:** 10_React_Router
**Difficulty:** Intermediate
**Concepts:** Nested Routes, Outlet, Layout Route, Index Redirect, MemoryRouter

## Problem Statement
Build an admin dashboard layout route (`/dashboard`) with a persistent sidebar that renders nested child views (`overview`, `analytics`, and `settings`) through `<Outlet />`.

## Requirements
- Wrap the app in `<MemoryRouter>` starting at `/dashboard/overview`.
- Define a parent `<Route path="/dashboard" element={<DashboardLayout />}>` containing nested child routes for `overview`, `analytics`, and `settings`.
- Include an `index` route that redirects `/dashboard` to `/dashboard/overview`.
- Keep the sidebar navigation visible across all child routes and render the active child inside `<Outlet />`.
- Track a local render note or interaction inside the persistent layout (e.g., an admin note input) to prove parent layout state persists when switching child routes.

## Sample Input / Expected Output
| User Action | Route | Content inside `<Outlet />` |
| --- | --- | --- |
| Initial load | `/dashboard/overview` | KPI overview cards inside the main pane |
| Click `Analytics` | `/dashboard/analytics` | Traffic and conversion table; sidebar stays mounted |
| Click `Settings` | `/dashboard/settings` | Workspace notification preferences form |

## Key Concepts Explained
- **Nested Routes**: Child `<Route>` elements declared inside a parent `<Route>` append their relative paths (e.g., `analytics` becomes `/dashboard/analytics`).
- **`<Outlet />`**: Acts as a placeholder inside the parent layout component where the matched child route element is rendered.
- **Persistent State**: Because the parent layout does not unmount when moving between sibling child routes, its UI and local state stay intact.
