---
title: Scope in JavaScript
topic: javascript
seniority: junior
tags: [scope, closures]
order: 2
references:
  - MDN - Scope | https://developer.mozilla.org/en-US/docs/Glossary/Scope | MDN
  - You Don't Know JS: Scope & Closures | https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/scope-closures/README.md | Kyle Simpson
---

Four kinds of scope. Lexical scope is the one that keeps paying rent.

## Global

Declared outside any function. Available everywhere.

In browsers, `var` globals become properties of `window`. `let` and `const` globals do not.

## Function

Each function creates its own scope. `var` only respects function scope, which is why it leaks out of `if` blocks.

## Block

Any `{ }` block. Only `let` and `const` respect it.

## Lexical (the important one)

An inner function can access variables from the scope where it was **defined**, not where it was **called**.

```js
function outer() {
  const x = 1;
  return function inner() { return x; };
}
const fn = outer();
fn(); // 1, even though outer() has returned
```

The variable `x` lived in `outer`. `outer` has returned. `x` is still alive because `inner` closed over it. That is a closure, and closures are built on lexical scope.

## Say this in an interview

"Lexical means where it is written, not where it is called." That one sentence signals you understand it. Everything else is a consequence.
