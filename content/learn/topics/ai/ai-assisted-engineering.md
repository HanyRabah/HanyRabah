---
title: AI-assisted engineering, honestly
topic: ai
seniority: senior
tags: [workflow, llm, coding]
order: 1
updated: 2026-11-30
references:
  - Anthropic - Claude Code best practices | https://www.anthropic.com/engineering/claude-code-best-practices | Anthropic
  - Simon Willison - AI-assisted coding | https://simonwillison.net/tags/ai-assisted-programming/ | Simon Willison
---

Every fintech JD in 2026 asks about it. Here is the honest answer that works in interviews and in real work.

## The mental model

**Fast junior pair programmer.** Faster typing, still your judgment on correctness, security, design.

Not an oracle. Not a replacement. Not a stochastic parrot either. Somewhere in between, and the gap is filled by your review.

## Where it accelerates you

- Boilerplate. Types from an OpenAPI spec. Test scaffolds. Repetitive refactors.
- Exploring unfamiliar APIs. "What are the methods on this class, give me examples."
- Migration SQL from a schema diff.
- First drafts of documentation.
- Rubber-ducking a bug. The act of writing out the question often reveals the answer.

## Where it misleads

- Hallucinated method names on less common libraries.
- Security anti-patterns (storing secrets client-side, `dangerouslySetInnerHTML` on user input).
- Outdated patterns (class components, legacy router APIs, deprecated hooks).
- Confident wrong answers in domains it does not know well.

I have caught AI suggesting `dangerouslySetInnerHTML` on user input more than once. Senior responsibility does not transfer to the model.

## Review discipline

- Read every line before accepting.
- Run it.
- Write the test.
- Check the diff against your mental model.
- If the diff touches security or data, treat it as a stranger's PR, not your own code.

## Team adoption

What I would push for:

- A shared prompt library in the repo (`.claude/`, `.cursor/rules`, or similar).
- A code review checklist that specifically flags AI-generated pitfalls.
- Humans on the final call for architecture, security, data model.
- No metric that rewards "lines of AI-generated code." That is a Goodhart's Law trap.

## The one-line interview answer

"I use Claude Code and Cursor daily. Fast junior pair. Faster typing, still my judgment on correctness. I read every line before accepting, and I have caught it suggesting security anti-patterns, so trust is calibrated, not absolute."
