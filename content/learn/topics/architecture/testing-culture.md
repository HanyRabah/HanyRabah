---
title: Introducing testing standards to a team
topic: architecture
seniority: senior
tags: [testing, culture]
order: 2
updated: 2026-11-30
references:
  - Kent C. Dodds - Testing Trophy | https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications | Kent C. Dodds
  - Playwright - Best Practices | https://playwright.dev/docs/best-practices | Official
---

Mandating 80% coverage on day one makes the team hate tests and hate you. Here is the sequence that works.

## 1. Start with the pipeline, not the tests

Lint + type-check + build on every PR. No tests yet. Get the muscle memory of green checks mattering.

Why first: the pipeline is cheap, nobody disagrees with it, and now you have a place to add tests later.

## 2. New code only

Any PR that adds behavior ships with at least one test. Existing code stays as-is until someone touches it. No sweeping "add tests to everything" PRs that nobody reviews.

## 3. One critical path to E2E

Pick the flow the business actually cares about. Usually: login → core action → logout. Get it green with Playwright or Cypress.

Now the team can refactor without fear, because the money path is protected.

## 4. Make failure actionable

Flaky tests are worse than no tests. A flake trains engineers to rerun CI without reading the failure. Quarantine flakes the same day, fix the root cause within a week, or delete the test.

## 5. Celebrate catches, not coverage

When a test catches a real bug before prod, pin it in the team channel. Culture, not enforcement, moves this.

Coverage numbers lie. One useful test on the money path beats 400 snapshot tests on dumb components.

## What you will hear

"We don't have time to write tests." Response: "We don't have time not to." Then show the pipeline that caught yesterday's regression.
