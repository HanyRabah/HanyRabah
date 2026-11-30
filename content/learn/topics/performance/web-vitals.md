---
title: What moves LCP, INP, and CLS
topic: performance
seniority: mid
tags: [web-vitals, core-web-vitals]
order: 1
updated: 2026-11-30
references:
  - web.dev - Core Web Vitals | https://web.dev/articles/vitals | Google
  - INP - the new responsiveness metric | https://web.dev/articles/inp | web.dev
---

Three metrics Google ranks on and that users actually feel. Each one has its own cause and its own fix.

## LCP (Largest Contentful Paint)

The biggest visible element, usually the hero image or headline. Target: under 2.5s.

Fixes:
- Preload the hero image.
- `next/image` with `priority`.
- Serve AVIF or WebP, not JPEG.
- Kill render-blocking CSS and JS above the fold.
- Keep the critical HTML small so first bytes are useful.

## INP (Interaction to Next Paint)

Replaced FID in 2024. Measures how fast the UI responds to **any** input, not just the first one. Target: under 200ms.

Fixes:
- Break long JS tasks with `scheduler.yield()` or `useTransition`.
- Reduce hydration work. Smaller client components, deeper `"use client"` boundaries.
- Avoid heavy synchronous handlers. Debounce, defer, batch.
- Virtualize huge lists.

## CLS (Cumulative Layout Shift)

Things moving after they appear. Target: under 0.1.

Fixes:
- Explicit `width` and `height` on images and iframes.
- Font loading: `font-display: optional` or preloaded fonts.
- Reserve space for ads, embeds, async content.
- Avoid injecting content above existing content once the page is painted.

## The one habit

Open Chrome DevTools → Performance → Lighthouse. Run it on your deployed preview, not localhost. Localhost is a lie because the network is instant and the CPU is yours.
