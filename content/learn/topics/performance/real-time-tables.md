---
title: Real-time tables without killing the browser
topic: performance
seniority: senior
tags: [react, websockets]
order: 2
updated: 2026-11-30
references:
  - TanStack Virtual | https://tanstack.com/virtual/latest | Official
  - useTransition - React docs | https://react.dev/reference/react/useTransition | React
---

The interview version: "trading or payments table, thousands of rows updating per second." The real version: any dashboard that streams.

## Six moves, in order

**Virtualize.** `react-window` or `@tanstack/react-virtual`. Only render visible rows. Without this, nothing else matters.

**Batch updates.** Accumulate incoming WebSocket messages in a `ref`, flush with `requestAnimationFrame`. One re-render per frame, not per message.

```js
const buffer = useRef([]);
useEffect(() => {
  socket.on('tick', (msg) => buffer.current.push(msg));
  let raf;
  const flush = () => {
    if (buffer.current.length) {
      setRows((prev) => applyUpdates(prev, buffer.current));
      buffer.current = [];
    }
    raf = requestAnimationFrame(flush);
  };
  raf = requestAnimationFrame(flush);
  return () => cancelAnimationFrame(raf);
}, []);
```

**Isolate rows.** Each row wrapped in `React.memo` with a tight prop comparator. A row whose data did not change does not re-render.

**useTransition / useDeferredValue.** Keep the UI responsive while non-urgent updates queue.

**WebSocket, not polling.** Cut network overhead and jitter.

**Normalize state.** Keep rows in a `Map` keyed by id, not a filtered array you rebuild every tick.

## What to say in the interview

"The naive version works until about 50 rows per second. Past that, you need virtualization, batching, and row isolation. All three, not pick-one."
