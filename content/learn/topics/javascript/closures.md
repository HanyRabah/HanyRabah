---
title: Closures
topic: javascript
seniority: junior
tags: [scope, patterns]
order: 4
references:
  - MDN - Closures | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures | MDN
  - A Complete Guide to useEffect (stale closures section) | https://overreacted.io/a-complete-guide-to-useeffect/ | Dan Abramov
---

A closure is a function that remembers variables from the scope where it was created, even after that scope has exited.

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c = makeCounter();
c(); // 1
c(); // 2
```

The `count` variable lives inside `makeCounter`, which has returned. It is still alive because the returned function closed over it.

## Where closures show up in real code

- **Private state** without classes. The counter above.
- **Memoization**. The cache lives in the closure.
- **Debounce and throttle**. The timer id and last-args are held in closure.
- **Every React hook**. `useState` returns a setter that closes over the state slot.
- **Event handlers** that need access to the component's props at the moment they were bound.

## The stale closure bug

The most common closure pitfall in React:

```js
function Counter() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => console.log(n), 1000);
    return () => clearInterval(id);
  }, []); // empty deps: closes over n=0 forever
}
```

The interval logs `0` forever because `n` was captured on the first render.

Two fixes:

1. Include `n` in the deps array. Effect re-runs, closure refreshes.
2. Use a ref to hold the latest value and read `ref.current` inside the callback.
