---
title: How "this" works
topic: javascript
seniority: junior
tags: [functions, binding]
order: 5
references:
  - MDN - this | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this | MDN
  - You Don't Know JS: this & Object Prototypes | https://github.com/getify/You-Dont-Know-JS/blob/1st-ed/this%20%26%20object%20prototypes/README.md | Kyle Simpson
---

`this` is determined by **how a function is called**, not where it was defined. Four rules, in precedence order.

## 1. new binding

```js
function Foo() { this.x = 1; }
const f = new Foo(); // this = the new object
```

## 2. Explicit binding

```js
fn.call(obj);
fn.apply(obj);
const bound = fn.bind(obj);
```

## 3. Implicit binding

```js
obj.method(); // this = obj
```

## 4. Default

Standalone call. `undefined` in strict mode, `window` in sloppy mode.

```js
const g = obj.method;
g(); // this = undefined (strict) or window (sloppy)
```

## Arrow functions break the pattern

Arrow functions have no `this` of their own. They inherit it lexically from the enclosing scope. That is why arrow functions solved the "lost this" problem in React class components, and why you should not use an arrow when you actually want the four rules.

## The classic gotcha

```js
const obj = { x: 1, get() { return this.x; } };
const g = obj.get;
g();        // undefined - rule 4, context lost
obj.get();  // 1 - rule 3
```

Passing a method as a callback strips its binding. If you need to preserve it, `.bind()` or wrap in an arrow.
