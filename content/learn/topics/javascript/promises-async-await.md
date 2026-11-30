---
title: Promises vs async/await
topic: javascript
seniority: mid
tags: [async]
order: 7
references:
  - MDN - Using Promises | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises | MDN
  - MDN - async function | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function | MDN
---

async/await is syntactic sugar over Promises. An `async` function always returns a Promise, and `await` pauses the function until the Promise settles. Nothing new under the hood.

What matters is the three pitfalls that come up constantly in real code.

## Serial when you meant parallel

```js
// Serial, slow
for (const item of items) {
  await process(item);
}

// Parallel, fast
await Promise.all(items.map(process));
```

If `process` is a network call and there are ten items, the first version takes 10x as long. Always ask: do these need to be in order, or can they run together?

## Unhandled rejection

`await` without try/catch crashes the function. Either wrap:

```js
try {
  const data = await fetch(url);
} catch (err) {
  // handle
}
```

Or catch at the call site:

```js
doWork().catch(logError);
```

The ESLint rule `no-floating-promises` catches most of these. Turn it on.

## Forgotten await

```js
async function foo() {
  doThing(); // missing await
  return 'done';
}
```

`foo` returns before `doThing` finishes. The linter catches this too.

## Combinators worth knowing

- `Promise.all(arr)` - all or none. One rejection rejects the whole thing.
- `Promise.allSettled(arr)` - wait for all, always resolves. Use when some failures are acceptable.
- `Promise.race(arr)` - first to settle, fulfill or reject.
- `Promise.any(arr)` - first to fulfill. Ignores rejections unless all fail.
