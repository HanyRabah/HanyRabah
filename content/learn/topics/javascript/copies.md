---
title: Shallow vs deep copy
topic: javascript
seniority: mid
tags: [objects, immutability]
order: 9
references:
  - MDN - structuredClone() | https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone | MDN
  - MDN - Object.assign() | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign | MDN
---

**Shallow copy** duplicates the top level. Nested objects are still shared references.

```js
const a = { x: 1, nested: { y: 2 } };
const b = { ...a };
b.nested.y = 99;
a.nested.y; // 99 - shared reference
```

Shallow options: spread, `Object.assign`, `arr.slice()`.

**Deep copy** duplicates nested objects too.

- `structuredClone(obj)` - native, modern, handles Dates, Maps, Sets, cyclic refs. The default choice in 2026.
- `JSON.parse(JSON.stringify(obj))` - works for plain data, but loses functions, undefined, converts Dates to strings, breaks on Maps and Sets.
- `lodash.cloneDeep` - if you already have lodash.

## In React specifically

Immutability matters because React compares by reference. A shallow copy at the level you changed is usually what you want, and what Immer or Redux Toolkit do under the hood.

```js
// Updating one nested field immutably
setState((prev) => ({
  ...prev,
  user: { ...prev.user, name: 'new' },
}));
```

Deep clone only when you genuinely need the whole tree disconnected. It is slower and almost never the right tool for state updates.
