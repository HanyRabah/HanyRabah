---
title: Reconciliation and re-renders
topic: react
seniority: mid
tags: [internals]
order: 2
updated: 2026-11-30
references:
  - React docs - Preserving and Resetting State | https://react.dev/learn/preserving-and-resetting-state | React
  - React docs - Rendering Lists (keys) | https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key | React
---

A component re-renders when:

- Its own state changes.
- Its parent re-renders.
- A context value it consumes changes.
- A hook subscription fires.

That is the whole list. Everything else is a consequence.

## The reconciliation itself

React builds a new virtual tree from the render, then diffs it against the previous one. The diff uses two things to decide what changed: element **type** and `key`.

Same type at the same position → update in place.
Different type at the same position → full subtree unmounted and replaced.

That last part is why swapping a wrapper component (say wrapping a form in a new provider) can blow away all child state unexpectedly.

## The senior mistake to call out

Using array index as `key` when items reorder.

```jsx
items.map((item, i) => <Row key={i} data={item} />) // wrong
items.map((item)   => <Row key={item.id} data={item} />) // right
```

React thinks you updated items when you moved them. State held inside `<Row>` (local state, inputs, focus) attaches to the wrong item. Classic cause of "my inputs rearrange when I sort the list" bugs.
