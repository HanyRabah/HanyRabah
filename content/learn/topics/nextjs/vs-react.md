---
title: Next.js vs React
topic: nextjs
seniority: junior
tags: [framework]
order: 2
updated: 2026-11-30
references:
  - Next.js - Why Next.js? | https://nextjs.org/docs/app/getting-started | Next.js
---

React is a **library** for building UIs. Components, state, reconciliation. That is it. You bring your own router, bundler, data fetching, SSR setup.

Next.js is a **framework** built on React. It gives you:

- File-based routing. Folders in `app/` or `pages/` become routes.
- Server rendering out of the box: SSR, SSG, ISR, streaming.
- Server Components. Render on the server, ship zero JS.
- API routes. Backend endpoints next to your frontend.
- Built-in image, font, and script components for performance.
- Middleware / proxy. Request interception at the edge.
- Caching layers: fetch cache, full route cache, router cache.
- Deploy integration. Tuned for Vercel, works elsewhere.

## The practical take

Create-React-App is dead. For anything non-trivial you want a framework: Next.js, Remix, or Astro.

Reach for Next.js when the app has mixed static and dynamic routes, needs SEO, or benefits from Server Components. Reach for Astro when the site is mostly content with small islands of interactivity. Remix if you want the old Rails-era "fullstack but opinionated" feel.

For a dashboard-only app with no SEO, Vite + React + a router may still be the lazier choice.
