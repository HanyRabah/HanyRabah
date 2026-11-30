---
title: Hoisting
topic: javascript
seniority: junior
tags: [scope, temporal-dead-zone]
order: 3
references:
  - MDN - Hoisting | https://developer.mozilla.org/en-US/docs/Glossary/Hoisting | MDN
  - JavaScript Visualized: Hoisting | https://dev.to/lydiahallie/javascript-visualized-the-javascript-engine-4cdf | Lydia Hallie
---

Hoisting is the engine processing declarations before any code runs. But what gets hoisted varies, and that is where interviews probe.

## The breakdown

- **Function declarations**: fully hoisted, name and body. Callable before they appear in source.
- **`var`**: declaration hoisted, initialized to `undefined`. Early access returns `undefined`.
- **`let` / `const`**: declaration hoisted, but in the Temporal Dead Zone. Early access throws `ReferenceError`.
- **Function expressions assigned to a variable**: only the variable is hoisted, not the function body. `foo()` before `const foo = () => {}` throws.
- **Class declarations**: hoisted but in TDZ, same as `let`.

## The trick question

```js
typeof undeclaredVar; // "undefined"
typeof tdzLet;        // ReferenceError
let tdzLet = 1;
```

`typeof` is normally safe on anything, but TDZ breaks that. Catching this detail reads senior.

## Why it matters in practice

Modern code using `let` and `const` rarely hits hoisting bugs. You will meet them in older codebases, in interviews, and when you forget to declare something at all. The real-world payoff of understanding hoisting is reading someone else's legacy code without getting lost.
