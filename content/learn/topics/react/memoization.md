---
title: useMemo vs React.memo vs useCallback
topic: react
seniority: mid
tags: [hooks, performance]
order: 1
updated: 2026-11-30
references:
  - useMemo - React docs | https://react.dev/reference/react/useMemo | React
  - Before You memo() | https://overreacted.io/before-you-memo/ | Dan Abramov
---

Three tools that all claim to be about "performance." The truth: they each guard a different thing, and wrapping everything reflexively makes profiling harder, not easier.

## useMemo

Memoizes a computed **value**. Use when the computation is expensive and the dependencies change rarely.

Not for cheap references. The equality check itself has a cost.

## useCallback

Memoizes a **function reference**. Only useful when that function is passed to a memoized child, or into a dependency array where identity matters.

Wrapping every handler is cargo-culting. If nothing depends on the function identity, it changes nothing except the garbage collector's workload.

## React.memo

Memoizes a **component's render** based on prop equality. Useful for lists of items that re-render often because a parent changes unrelated state.

Pass a custom comparator only when the default shallow compare is wrong. If you need deep compare, you probably have a different problem.

## When they hurt

- Wrapping cheap computations. The comparison takes longer than the recalculation.
- Wrapping components that re-render for reasons other than props (context, hook subscriptions). Memo does not save you.
- Making every function `useCallback`. Reads as busywork, fails profiling.

## The rule

Measure first with React DevTools Profiler. Add memo only to the hot path. Your default should be "no memo" and let real performance data pull it in.
