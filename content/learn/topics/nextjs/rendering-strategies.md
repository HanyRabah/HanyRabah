---
title: SSR vs ISR vs SSG vs streaming
topic: nextjs
seniority: senior
tags: [rendering, performance]
order: 4
updated: 2026-11-30
references:
  - Next.js - Partial Prerendering | https://nextjs.org/docs/app/getting-started/partial-prerendering | Next.js
  - Next.js - Caching | https://nextjs.org/docs/app/guides/caching | Next.js
---

Four strategies, one question: how fresh does this page need to be, and who sees it?

## SSG (static site generation)

Built at deploy time. Serves from CDN. Cheapest, fastest. Use for the marketing shell, docs, anything the same for every visitor.

## ISR (incremental static regeneration)

Static page with a revalidation window. Semi-dynamic content where "5 min stale is fine": leaderboards, blog feeds, pricing pages that change occasionally.

## SSR (full server rendering)

Per-request render. Use when every visitor sees different content (logged-in dashboards, personalization) and TTFB is critical.

## Streaming

SSR, but the shell streams immediately and panels resolve inside `<Suspense>` boundaries. The user sees progress instead of a spinner.

## Picking one: a fintech dashboard

Logged-in, per-user data, needs to feel instant.

**SSR with streaming**: shell streams first (layout + nav), each panel streams in as its data resolves. Each panel wrapped in `<Suspense>` with its own loading state.

If data is slow and TTFB must be fast, lean harder on streaming. If data is fast, plain SSR without streaming avoids the complexity.

## Disable caching when it matters

For anything with PII or authenticated data:

```ts
export const dynamic = 'force-dynamic';
// or per-fetch:
fetch(url, { cache: 'no-store' });
```

Default Next.js caching has bitten many admin pages. Default to cache-off on authenticated routes, opt in to caching explicitly.
