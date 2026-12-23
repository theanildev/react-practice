# Subscription Plan Badge

**Topic:** 06_Conditional_Rendering
**Difficulty:** Beginner
**Concepts:** object lookup pattern, dictionary dispatch, billing toggle, conditional styling

## Problem Statement
Use a JavaScript object lookup map to render pricing, feature lists, accent badges, and call-to-action labels for Free, Pro, and Enterprise subscription tiers.

## Requirements
- Store tier metadata (`free`, `pro`, `enterprise`) inside a single `PLAN_CONFIG` object instead of chained `if/else` or `switch` statements.
- Render pill selector buttons allowing users to switch between Free, Pro, and Enterprise.
- Include a Monthly / Annual billing toggle (showing a `Save 20%` discount for annual plans).
- Display the selected plan's badge, tagline, calculated price, feature checklist, and CTA button.
- Include a fallback plan lookup (`PLAN_CONFIG[selectedPlan] || PLAN_CONFIG.free`) so invalid keys never crash rendering.

## Sample Input / Expected Output
| Selected Tier | Billing | Expected Output |
| --- | --- | --- |
| `Free` | Monthly | `$0 / mo`, Starter badge, core features |
| `Pro` | Monthly | `$19 / mo`, Most Popular badge |
| `Pro` | Annual | `$15 / mo` (billed annually, 20% saved) |
| `Enterprise` | Annual | `$63 / mo` (or Custom), Priority SLA features |

## Key Concepts Explained
- **Object lookup vs `switch`:** Mapping keys (`free`, `pro`, `enterprise`) to configuration objects keeps conditional UI declarative, compact, and easy to extend with new tiers.
- **Safe fallback:** Always guard dynamic lookups with `|| PLAN_CONFIG.free` in case data comes from URL params or storage.
- **Computing derived pricing:** Calculating the annual discount from `monthlyPrice` guarantees consistency when prices change.
