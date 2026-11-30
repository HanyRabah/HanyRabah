---
title: Server Components vs Client Components
topic: nextjs
seniority: mid
tags: [rsc, app-router]
order: 3
updated: 2026-11-30
references:
  - Server and Client Components | https://nextjs.org/docs/app/getting-started/server-and-client-components | Next.js
  - When to use Server vs Client Components | https://leerob.io/blog/using-nextjs | Lee Robinson
---

App Router defaults to Server Components. Client Components opt in with `"use client"`. Picking right keeps your bundle small and your data layer honest.

## Server Components (default)

- Rendered on the server. Zero JS shipped.
- Can hit the DB or an API directly. No API route in between needed.
- Cannot use hooks, event handlers, or browser APIs.

Use for anything read-only, data-heavy, or SEO-critical. Marketing pages, article content, product listings.

## Client Components (`"use client"`)

- Hooks, event handlers, browser APIs.
- Hydrated on the client. Code ships.

Use for anything interactive: forms, modals, charts the user clicks, anything that reads from `window`.

## The break that catches everyone

Passing a function or a class instance from a Server to a Client Component. Only serializable props cross the boundary. Pass a function, get a runtime error.

Also: you cannot import a Server Component inside a Client Component. You pass it as `children`.

```tsx
// ClientWrapper.tsx
'use client';
export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return <div onClick={handleClick}>{children}</div>;
}

// page.tsx (Server Component)
<ClientWrapper>
  <ServerOnlyThing /> {/* works, passed as children */}
</ClientWrapper>
```

## The rule

Keep the `"use client"` boundary as deep in the tree as possible. The further up you push it, the more JS ships.
