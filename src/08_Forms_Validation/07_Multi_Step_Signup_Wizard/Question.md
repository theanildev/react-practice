# Multi-Step Signup Wizard

**Topic:** 08_Forms_Validation
**Difficulty:** Advanced
**Concepts:** Multi-step form state, per-step validation, stepper progress indicator, conditional review step

## Problem Statement
Create a 3-step signup wizard (Personal → Profile → Review) with per-step validation, Back/Next navigation, and a final submission summary.

## Requirements
- Step 1 (**Personal**): First Name, Last Name, and valid Email.
- Step 2 (**Profile**): Username (min 3 chars), Role select, and short Bio.
- Step 3 (**Review**): Read-only summary of all entered fields with **Edit** jump links and a confirmation checkbox.
- Block advancing with **Next** until the current step passes validation.
- Show a numbered step indicator highlighting completed, active, and upcoming steps.
- Preserve entered values when navigating back and forth between steps.

## Sample Input / Expected Output
- **Input:** Click **Next** on Step 1 with empty fields.
- **Output:** Step stays at `1` and displays errors for First Name, Last Name, and Email.
- **Input:** Complete Steps 1 & 2, confirm on Step 3, click **Finish Signup**.
- **Output:** Success card displaying the submitted profile JSON and a **Start Over** button.

## Key Concepts Explained
- **Centralized wizard state:** Holding `formData` in the parent wizard keeps data intact across step switches.
- **Scoped validation:** A `validateStep(step, data)` helper validates only fields visible on the active step.
- **Step navigation:** Allow **Back** freely without losing progress, and restrict **Next** until the active step is valid.
