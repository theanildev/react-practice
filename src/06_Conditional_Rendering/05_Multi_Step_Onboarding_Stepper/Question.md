# Multi Step Onboarding Stepper

**Topic:** 06_Conditional_Rendering
**Difficulty:** Intermediate
**Concepts:** conditional step rendering, wizard state, validation guards, `Back` / `Next` / `Finish` flow

## Problem Statement
Create a 3-step onboarding wizard that conditionally renders **Account → Role → Summary** views with validation and Back/Next/Finish controls.

## Requirements
- Display a 3-step horizontal stepper indicator showing completed, active, and upcoming steps.
- **Step 1 (Account):** Full name and email inputs with inline validation before advancing.
- **Step 2 (Role):** Select a developer role (`Frontend`, `Backend`, `Fullstack`, `Student`) and experience level.
- **Step 3 (Summary):** Review all entered data before clicking **Finish Onboarding**.
- After finishing, render a completion confirmation view with a **Start Over** button that resets the wizard cleanly.
- Preserve entered values when stepping backward with **Back**.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Click **Next** on Step 1 with empty name | Shows inline error and stays on Step 1 |
| Complete Step 1 & click **Next** | Advances to Step 2 (**Role**); Step 1 indicator turns green |
| Click **Back** from Step 3 | Returns to Step 2 with previously chosen role preserved |
| Click **Finish Onboarding** | Renders completion confirmation card with **Start Over** button |

## Key Concepts Explained
- **Single source of truth for wizard data:** Keeping `formData` in the parent component preserves field values seamlessly while individual step views mount and unmount.
- **Step validation before transitions:** Validating the current step inside `handleNext()` blocks invalid navigation without hiding the user's progress.
- **Declarative step switching:** A helper `renderStepContent()` using `switch (step)` keeps JSX clean and easy to read.
