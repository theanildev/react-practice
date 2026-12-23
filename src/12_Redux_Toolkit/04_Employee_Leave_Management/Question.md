# Employee Leave Management

**Topic:** 12_Redux_Toolkit
**Difficulty:** Intermediate
**Concepts:** leaveSlice, Multi-Step Workflow, Balance Deduction, Filter Pills, Role Actions

## Problem Statement
Create an employee leave management app using Redux Toolkit (`leaveSlice.js` and `store.js`) where employees apply for Casual, Sick, or Earned leave and HR approves or rejects requests with live balance deduction.

## Requirements
- Track leave balances (`Casual: 10`, `Sick: 8`, `Earned: 15`) and a list of leave requests inside `leaveSlice.js`.
- Let employees submit a new request with name, leave type (`Casual | Sick | Earned`), number of days, and reason (validated against remaining balance).
- Allow HR to **Approve** (deducts days from the matching balance if sufficient) or **Reject** pending requests.
- Allow deleting requests that are still `Pending`.
- Include status filter pills: `All`, `Pending`, `Approved`, and `Rejected`.

## Sample Input / Expected Output
| Action | Request Status | Casual Balance |
| --- | --- | --- |
| Initial state | 1 seeded Pending (2 days Casual) | 10 days |
| HR clicks `Approve` on seeded request | `Approved` | 8 days |
| Employee applies for 20 days Casual | Blocked with validation error | 8 days |
| Delete a `Pending` request | Removed from table | Unchanged |

## Key Concepts Explained
- **Transactional State Updates**: Approving a leave request updates both the request status and the corresponding balance inside the same reducer, keeping state consistent.
- **Guard Clauses**: Prevent approving a request that exceeds available balance or is no longer `Pending`.
- **Workflow Filters**: Status filter pills let HR focus immediately on pending approvals.
