---
title: Owning an architecture decision
topic: architecture
seniority: senior
tags: [leadership, decisions]
order: 1
updated: 2026-11-30
references:
  - ADR GitHub organization | https://adr.github.io/ | Reference
---

"Tell me about an architecture decision you own and would defend." Half the interview rides on this answer being specific, honest, and self-aware.

## The shape

- The decision in one sentence.
- Two or three reasons that come from the actual context (team size, product phase, constraints).
- One trade-off you accepted on purpose.
- One thing you would change with hindsight.

That last part separates senior from staff. Senior defends. Staff also reflects.

## Template you can fill in

> At `<project>`, we had to choose between `<option A>` and `<option B>`. I chose `<B>`.
>
> Why: `<reason 1 tied to context>`. `<reason 2 tied to constraint>`. `<reason 3 tied to team shape>`.
>
> Trade-off: `<honest downside you knew about>`. We absorbed it because `<the thing it unblocked mattered more>`.
>
> What I would change: `<specific, small, learnable>`.

## Worked example

> At Carizmo, we picked Radix primitives + Tailwind over a full component library like MUI.
>
> Why: design was going to be distinctive, not generic admin. Team was small, so maintenance cost was acceptable. Radix gives accessibility for free without the visual lock-in.
>
> Trade-off: onboarding a new engineer was slightly slower vs. "just use MUI." We absorbed it because design quality shaped the product.
>
> What I would change: introduce Storybook earlier. We added it 6 months in and documentation was the gap.

## The failure mode

Generic answers: "we picked React because it's popular." That is not a decision. That is a default. Interviewers can smell the difference.
