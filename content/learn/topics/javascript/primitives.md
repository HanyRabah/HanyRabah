---
title: Primitives vs Objects
topic: javascript
seniority: junior
tags: [types]
order: 10
references:
  - MDN - Primitive | https://developer.mozilla.org/en-US/docs/Glossary/Primitive | MDN
  - MDN - Data types | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures | MDN
---

**Seven primitives**: `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`.

Everything else is an object: arrays, functions, dates, plain objects, class instances, all of it.

## The three real differences

**Immutable.** Primitives cannot be mutated. String methods return new strings. `'abc'.toUpperCase()` returns a new string; the original is untouched.

**Compared by value.**

```js
'a' === 'a';   // true
{} === {};     // false (different references)
```

**Passed by value.** Pass a primitive to a function, the function gets a copy. Pass an object, the function gets the reference, so mutations inside are visible outside.

```js
function mutate(obj) { obj.x = 1; }
const o = {};
mutate(o);
o.x; // 1
```

## The famous bug

```js
typeof null; // "object"
```

A bug kept for backward compat since 1996. Use `x === null` to check for null specifically.
