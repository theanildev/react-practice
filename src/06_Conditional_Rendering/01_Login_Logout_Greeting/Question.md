# Login Logout Greeting

**Topic:** 06_Conditional_Rendering
**Difficulty:** Beginner
**Concepts:** ternary operator (`? :`), conditional components, boolean auth state, optional user name

## Problem Statement
Build a Sign In / Sign Out switcher that conditionally renders either a guest prompt card or an authenticated welcome dashboard card.

## Requirements
- Start in the signed-out guest view with a name input and a **Sign In** button.
- Validate that the user name is non-empty before signing in (or fall back to `"Alex Morgan"` with a quick demo button).
- When signed in, replace the guest card with an authenticated welcome greeting showing the user's initials avatar, signed-in timestamp, and a **Sign Out** button.
- Display a live status badge reflecting `Guest` vs `Signed In`.
- Clicking **Sign Out** returns cleanly to the guest view.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Initial render | Guest welcome card with name input and `Guest` badge |
| Enter `"Samira"` and click **Sign In** | Welcome card reads `Welcome back, Samira!`, shows avatar `SA`, and `Signed In` badge |
| Click **Sign Out** | Returns immediately to Guest view |

## Key Concepts Explained
- **Ternary rendering:** `isSignedIn ? <MemberView /> : <GuestView />` cleanly swaps between two mutually exclusive UI branches.
- **Co-locating view branches:** Extracting small `GuestCard` and `MemberCard` helper components keeps the parent component readable and easy to scan.
- **Derived display values:** User initials and badge classes come directly from the active user object rather than extra redundant state.
