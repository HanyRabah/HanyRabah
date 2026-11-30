---
title: Picking a state management tool
topic: react
seniority: mid
tags: [state, architecture]
order: 3
updated: 2026-11-30
references:
  - TanStack Query - Overview | https://tanstack.com/query/latest/docs/framework/react/overview | Official
  - Zustand - Introduction | https://zustand.docs.pmnd.rs/getting-started/introduction | Official
  - You Might Not Need Redux | https://medium.com/@dan_abramov/you-might-not-need-redux-be46360cf367 | Dan Abramov
---

Most "state" questions are actually "what kind of state is this" questions. Four tools, four jobs.

## React Query (TanStack Query)

Anything from the server. Caching, background refetch, mutations, optimistic updates, request dedup.

Default for server state. If the data lives on a backend, start here.

## Zustand

Small to medium global client state. A modal stack, a theme, selected filters, a shopping cart UI.

Low boilerplate, works outside React, selectors prevent unnecessary re-renders. Good when Redux feels like overkill.

## Redux Toolkit

Larger apps with time-travel debugging needs, complex cross-slice flows, or a team already fluent in it.

Reach for it when the **shape** of state matters as much as the state itself. Entity adapters, selectors, middleware all pay off at scale. For a 10-component app, it is overhead.

## Context

For cross-cutting, rarely-changing values: auth user, theme, i18n locale.

Not for anything that updates often. Every consumer re-renders when the provider value changes, and there is no selector pattern built in.

## The real-world mix

Most senior apps use React Query + Zustand. No Redux until the team or the domain actually asks for it. Context for the stuff that sets itself once and sits still.
