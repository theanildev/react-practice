# Nested Comment Threads

**Topic:** 07_List_Rendering
**Difficulty:** Intermediate
**Concepts:** Recursive components, tree state updates, collapse/expand toggle, nested reply forms

## Problem Statement
Render multi-level nested comment threads using a recursive `CommentNode` component with collapse/expand and reply creation.

## Requirements
- Store comments as a tree structure where each node has `id`, `author`, `text`, `timestamp`, and `replies: []`.
- Create a recursive `CommentNode.jsx` component that renders a comment and recursively renders its `replies`.
- Support collapsing and expanding any comment's child thread.
- Provide an inline **Reply** form inside each comment node that appends a new child reply at any nesting depth.
- Update the comment tree immutably using a recursive helper function (`addReplyToTree`).

## Sample Input / Expected Output
- **Input:** Click **Reply** on a nested child comment, type `"Great point!"`, click **Post Reply**.
- **Output:** The new reply appears indented underneath that exact child comment without mutating existing nodes.
- **Input:** Click **Collapse (2)** on a parent comment.
- **Output:** Its nested replies hide and the toggle changes to **Expand (2)**.

## Key Concepts Explained
- **Recursive rendering:** A component can render itself for each item in `comment.replies` as long as there is a natural base case (empty `replies` array).
- **Immutable tree updates:** Walk the tree recursively returning new object references only along the path being modified.
- **Depth-based indentation:** Using `depth` lets you style nested levels visually with subtle left borders and spacing.
