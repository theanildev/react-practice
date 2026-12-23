# Closures, Scope, and Hoisting

**Topic:** 14_JavaScript
**Difficulty:** Intermediate
**Concepts:** Closures, Lexical Scope, Private State, Memoization Cache, Hoisting, Temporal Dead Zone

## Problem Statement
Explore JavaScript closures, lexical scope, and hoisting through an independent private counter factory and a memoized square calculator cache.

## Requirements
- Implement a `createPrivateCounter(label, start)` closure factory where the internal `count` variable cannot be accessed or overwritten directly from outside.
- Allow creating multiple independent counters (each with its own private lexical environment) and incrementing, decrementing, or resetting them.
- Implement a `createMemoSquare()` closure holding a private `cache` object; compute `n * n` and log whether each lookup was a **Cache Miss (Computed)** or **Cache Hit (Instant)**.
- Include a concise reference table contrasting `var`, `let`, `const`, and function declarations for scope and hoisting behavior.

## Sample Input / Expected Output
| Action | Expected Output |
| --- | --- |
| Click `+1` on Counter A twice | Counter A = `2`, Counter B remains `0` |
| Compute square of `12` first time | Result `144` · badge `Cache Miss (Computed)` |
| Compute square of `12` second time | Result `144` · badge `Cache Hit (Cached)` |

## Key Concepts Explained
- **Closure:** A function bundled together with references to its surrounding lexical environment, keeping variables alive after the outer function returns.
- **Data Privacy:** Only the returned methods (`increment`, `getValue`, etc.) can touch `count` or `cache`.
- **Hoisting & TDZ:** Function declarations are hoisted with their body; `var` hoists as `undefined`; `let` and `const` remain in the Temporal Dead Zone until their declaration line executes.
