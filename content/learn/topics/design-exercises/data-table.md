---
title: Designing a reusable DataTable
topic: design-exercises
seniority: senior
tags: [component-design, api-design]
order: 1
updated: 2026-11-30
references:
  - TanStack Table | https://tanstack.com/table/latest | Official
  - WAI-ARIA - Table Pattern | https://www.w3.org/WAI/ARIA/apg/patterns/table/ | W3C
---

A common whiteboard prompt. The trap is diving into code before asking two questions.

## Start by asking

- Client-side or server-side pagination?
- Who owns sort state, parent or table?
- How large is "large"? 50 rows or 50,000?
- Are columns dynamic (user picks them) or fixed?

Clarifying questions are the senior signal. Diving in is the junior signal.

## API sketch

```tsx
<DataTable<Row>
  columns={cols}
  data={rows}
  pagination={{ mode: 'server', page, pageSize, total, onChange }}
  onSort={fn}
  loading={bool}
  empty={<EmptyState />}
  error={err}
  rowKey={(r) => r.id}
/>
```

Columns as config, generic over row type for TS safety:

```ts
type Column<T> = {
  key: keyof T;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  width?: number | string;
  align?: 'left' | 'right';
};
```

## Layered state

Parent owns data + pagination (server source of truth). Table owns UI state (expanded rows, selection). Keeps the table reusable; no component should assume where its data comes from.

## Accessibility

Semantic `<table>`, not divs. Scope on headers. `aria-sort`. Keyboard nav for selection. Interviewers who care about a11y will notice when you bring this up unprompted.

## Virtualization

Opt-in via a `virtual` prop. Virtualization breaks native find-in-page, so it is not the default.

## What to say out loud

"I would build the dumb version first, add complexity when a consumer actually asks for it. One `<DataTable>` that handles 90% of cases is better than three specialized ones nobody can find."
