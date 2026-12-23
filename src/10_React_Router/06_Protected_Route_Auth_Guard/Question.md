# Protected Route Auth Guard

**Topic:** 10_React_Router
**Difficulty:** Advanced
**Concepts:** ProtectedRoute, Navigate, location.state.from, Auth Guard, MemoryRouter

## Problem Statement
Build a `<ProtectedRoute>` wrapper component that redirects unauthenticated users to `/login`, remembers their intended path in `state.from`, and returns them there after signing in.

## Requirements
- Wrap the app in `<MemoryRouter>` starting at `/`.
- Create a dedicated `ProtectedRoute.jsx` helper component that checks `isAuthenticated`.
- If unauthenticated, render `<Navigate to="/login" replace state={{ from: location }} />`.
- Include a public Home page (`/`), a Login page (`/login`), and two protected routes: `/dashboard` and `/billing`.
- On `/login`, display the saved intended path (`state.from.pathname`) and after clicking **Sign In**, redirect using `navigate(from, { replace: true })`.
- Allow signing out from anywhere so learners can re-test the guard flow.

## Sample Input / Expected Output
| User Action | Route | Result |
| --- | --- | --- |
| Click `Billing` while signed out | Redirected to `/login` | Login banner shows "Please sign in to access /billing" |
| Click `Sign In` | Redirected to `/billing` | Opens the protected Billing page automatically |
| Click `Sign Out` while on `/billing` | Redirected to `/login` | Guard protects the route immediately |

## Key Concepts Explained
- **Route Guard Component**: A small wrapper that gates access to child routes or components using declarative `<Navigate />`.
- **Preserving Intended Destination**: Passing `state={{ from: location }}` lets the login page send users right back to the page they tried to open instead of always forcing `/`.
- **`replace: true`**: Replaces the `/login` redirect entry in history so clicking Back doesn't bounce the user into a redirect loop.
