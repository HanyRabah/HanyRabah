---
title: The Event Loop
topic: javascript
seniority: mid
tags: [async, performance]
order: 6
references:
  - Jake Archibald - In the Loop | https://www.youtube.com/watch?v=cCOL7MC4Pl0 | Talk
  - MDN - Event loop | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop | MDN
  - JavaScript Visualized: Event Loop | https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif | Lydia Hallie
---

JS is single-threaded. The event loop coordinates the call stack with two queues.

## The pieces

- **Call stack**: currently executing code.
- **Microtask queue**: Promises, `queueMicrotask`, `MutationObserver`. Drained **completely** after the stack empties, before the next render or macrotask.
- **Macrotask queue**: `setTimeout`, `setInterval`, I/O, UI events. One per tick.

## The order on each tick

1. Run synchronous code until the stack is empty.
2. Drain **all** microtasks.
3. Render if needed.
4. Run one macrotask.
5. Back to step 2.

## The canonical example

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');

// Output: 1, 4, 3, 2
```

Walkthrough: `1` runs. `setTimeout` schedules `2` on the macrotask queue. `Promise.then` schedules `3` on the microtask queue. `4` runs. Stack is empty, drain microtasks: `3` runs. Then one macrotask: `2` runs.

## Why this matters for UI

Chaining many `.then()` callbacks can starve rendering because microtasks drain fully before the browser paints. If you need to truly defer work, use `setTimeout(fn, 0)` or `scheduler.postTask`. Do not reach for microtasks when you want the browser to catch its breath.
