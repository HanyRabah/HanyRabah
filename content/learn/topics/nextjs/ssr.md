---
title: How server-side rendering works in Next.js
topic: nextjs
seniority: mid
tags: [ssr, rendering]
order: 1
updated: 2026-11-30
references:
  - Next.js - Rendering overview | https://nextjs.org/docs/app/getting-started/partial-prerendering | Next.js
  - Next.js - Server Components | https://nextjs.org/docs/app/getting-started/server-and-client-components | Next.js
---

The short version: request hits the server, the server renders HTML, the browser paints it, then React hydrates.

## The flow in order

1. Request hits the Next.js server.
2. Next.js matches the route and runs data fetching (`fetch` inside a Server Component, or `getServerSideProps` in Pages Router).
3. React renders the tree to an HTML string on the server.
4. Response ships: HTML + serialized data + a link to the JS bundle.
5. Browser paints HTML immediately. Fast FCP, SEO-friendly.
6. JS downloads. React **hydrates**: attaches event listeners to the existing DOM without re-rendering.

## App Router (14+) with Server Components

The server now sends serialized React output, not just plain HTML. Client Component boundaries are hydrated selectively. Supports streaming via `<Suspense>`.

That changes what you ship: Server Components contribute zero JS to the client bundle. Everything else is still React, just rendered somewhere else.

## Why it matters

- Faster TTFB for SEO.
- Personalized content without flicker.
- Data fetched close to the DB.

## The one bug you will hit

Hydration mismatches when server HTML and client HTML differ. Classic causes: `Date.now()`, `Math.random()`, `window` references, user locale.

Fix: guard with `useEffect` for anything browser-only. For known differences (a client-generated timestamp), use `suppressHydrationWarning`. Do not reach for it to silence warnings you have not diagnosed.
