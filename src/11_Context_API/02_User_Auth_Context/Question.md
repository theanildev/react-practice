# User Auth Context

**Topic:** 11_Context_API
**Difficulty:** Beginner
**Concepts:** AuthContext, Shared Session State, Conditional UI, Custom Hook

## Problem Statement
Build an `AuthContext` that shares login and logout state across `Navbar`, `ProfilePanel`, and `StatusBanner` sibling components.

## Requirements
- Create `AuthContext.jsx` exporting `AuthProvider` and `useAuth()`.
- Track `user` (`null` when signed out, `{ name, email, role }` when signed in) and provide `login(userData)` and `logout()`.
- Display user greeting and Login/Logout button in `Navbar`.
- Display an info/success banner reflecting auth status in `StatusBanner`.
- Show a login form when signed out and full account details when signed in inside `ProfilePanel`.

## Sample Input / Expected Output
| Action | Navbar | StatusBanner | ProfilePanel |
| --- | --- | --- | --- |
| Initial load | Shows "Guest" badge | Warning: Signed out | Displays sign-in form |
| Submit login form | Shows user name & Sign Out | Success: Authenticated as role | Displays profile details |
| Click Sign Out | Resets to "Guest" | Warning: Signed out | Returns to sign-in form |

## Key Concepts Explained
- **Global Session State**: Authentication is needed by unrelated parts of the UI (navigation bar, banners, profile screens), making Context an ideal fit.
- **Avoiding Prop Drilling**: Each consumer calls `useAuth()` independently instead of threading `user` and `logout` through every wrapper.
- **Derived Booleans**: Computing `isAuthenticated: Boolean(user)` inside the provider keeps checks readable across components.
