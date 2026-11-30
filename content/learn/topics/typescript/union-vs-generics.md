---
title: Union types vs generics
topic: typescript
seniority: mid
tags: [types, generics]
updated: 2026-11-30
references:
  - TypeScript Handbook - Unions and Intersections | https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types | Official
  - TypeScript Handbook - Generics | https://www.typescriptlang.org/docs/handbook/2/generics.html | Official
---

Both exist to describe "this can be one of several things." The split is simple once you see it: unions pick from a **known, finite** set. Generics preserve a relationship between input and output, whatever the type happens to be.

## Union types

Use when a value is one of a known set.

```ts
type Status = 'idle' | 'loading' | 'error';
function render(s: Status) { /* ... */ }

type Result = { ok: true; data: User } | { ok: false; error: string };
if (r.ok) r.data; // narrowed
```

The compiler knows the full list up front. You narrow with a type guard (`if (r.ok)`, `typeof`, `instanceof`, discriminant key).

## Generics

Use when a function or component should work with any type while preserving the relationship between its input and output. The caller fixes the type.

```ts
function first<T>(arr: T[]): T | undefined { return arr[0]; }
first([1, 2, 3]);    // T = number
first(['a', 'b']);   // T = string

type ApiResponse<T> = { data: T; status: number };
```

The compiler does not know what `T` is. It only knows the shape: "whatever goes in, the same type comes out."

## Rule of thumb

- Known, finite variants → **union** (state machines, discriminated results, enum-like values).
- "Works with anything, preserves the type" → **generic** (collections, hooks, utility functions, API clients).
- They compose: `function fetch<T>(url: string): Promise<Result<T>>` uses both.
