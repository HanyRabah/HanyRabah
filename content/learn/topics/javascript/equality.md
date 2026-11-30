---
title: "== vs ==="
topic: javascript
seniority: junior
tags: [equality, coercion]
order: 8
references:
  - MDN - Equality comparisons | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness | MDN
  - dorey/JavaScript-Equality-Table | https://dorey.github.io/JavaScript-Equality-Table/ | Visual
---

`===` is strict equality. Same type, same value, no coercion.

`==` is loose equality. It coerces types before comparing, and the rules are famously surprising.

```js
[] == false        // true
'' == 0            // true
null == undefined  // true
NaN == NaN         // false (always)
```

## The rule

Use `===` always. One legitimate exception: `x == null` is a clean way to check both `null` and `undefined` in one go.

```js
if (x == null) { /* handles null and undefined */ }
```

Some codebases ban even that and prefer `x === null || x === undefined`. Both positions are defensible. Pick one, let the linter enforce it, move on.

## What to say in an interview

"I use `===` by default and let the linter enforce it. The coercion rules of `==` aren't worth the mental tax."
