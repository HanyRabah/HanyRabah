---
title: var vs let vs const
topic: javascript
seniority: junior
tags: [scope, hoisting]
order: 1
references:
  - MDN - var, let, const | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let | MDN
  - You Don't Know JS: Scope & Closures | https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/scope-closures/README.md | Kyle Simpson
---

Three real differences, in order of how often each one bites.

## 1. Scope

`var` is function-scoped. It ignores blocks entirely. `let` and `const` are block-scoped, which means any `{ }` holds them, including `if`, `for`, and bare blocks.

```js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(a); // 1
console.log(b); // ReferenceError
```

## 2. Hoisting

All three are hoisted, but they behave differently before the declaration runs.

`var` is initialized to `undefined`. Accessing it early returns `undefined`, no error.

`let` and `const` sit in the **Temporal Dead Zone** until the line runs. Accessing them early throws `ReferenceError`.

```js
console.log(x); // undefined
var x = 1;

console.log(y); // ReferenceError
let y = 1;
```

## 3. Reassignment

`var` and `let` can be reassigned. `const` cannot.

But `const` does not mean immutable. The reference is constant. The value it points to can still mutate.

```js
const arr = [];
arr.push(1); // fine
arr = [];    // TypeError
```

## The rule I actually use

`const` by default. `let` when I need to reassign. `var` never.

The classic loop-closure bug (`for (var i ...)` where every `setTimeout` prints the last `i`) just does not happen with `let`, because `let` creates a new binding per iteration.

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// 0, 1, 2 (with let)
// 3, 3, 3 (with var)
```
