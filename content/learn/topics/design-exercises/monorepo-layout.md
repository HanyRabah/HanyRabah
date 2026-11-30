---
title: Monorepo layout for a multi-product company
topic: design-exercises
seniority: senior
tags: [monorepo, architecture]
order: 2
updated: 2026-11-30
references:
  - Turborepo docs | https://turborepo.com/docs | Official
  - Monorepo.tools | https://monorepo.tools/ | Reference
---

Prompt: three Next.js apps, one shared design system. Draw the folder structure.

## Turborepo skeleton

```
apps/
  insurtech/      # Next.js app
  fintech/        # Next.js app
  govtech/        # Next.js app
packages/
  ui/             # shared components (Button, Card, DataTable)
  tokens/         # design tokens → CSS vars
  auth/           # shared auth client
  api-client/     # generated from OpenAPI, shared
  tsconfig/       # shared TS configs
  eslint-config/  # shared lint rules
```

## Key calls to defend

- **Turbo for pipeline caching.** A change in `ui` rebuilds only the dependents.
- **Tokens as source of truth.** Components consume tokens. Apps can theme independently.
- **Each app owns its routing and pages.** Shared packages have no Next.js imports, which keeps them portable.
- **Changesets** for versioning if you publish `ui` externally. Workspace protocol otherwise.
- **Storybook at the `packages/ui` level.** One Storybook for all three apps.

## The real question behind the question

They want to see if you think in dependencies. The right answer is not the fanciest tool, it is the one that makes "change one thing in one place" true.

## Alternatives worth naming

- **Nx** for larger teams, better graph tooling, more opinions.
- **pnpm workspaces alone** for small teams. No Turbo needed until builds start hurting.
- **One Next.js app with multiple route groups** if the apps share enough. Monorepo is overhead; only do it when the apps are genuinely separate deploys.
