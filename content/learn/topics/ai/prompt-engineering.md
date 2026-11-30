---
title: Prompt engineering, the parts that still matter
topic: ai
seniority: mid
tags: [prompting, llm]
order: 5
updated: 2026-11-30
references:
  - Anthropic - Prompt engineering | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview | Anthropic
---

Modern models follow instructions well. Most "prompt engineering" tricks from 2023 are obsolete. These are the handful that still move the needle.

## The structure that works

1. **Role** (if useful): "You are a code reviewer who..."
2. **Task**: what you want, in plain language.
3. **Constraints**: must-haves, must-nots, format, length.
4. **Examples**: 1 to 3 for tasks the model might misinterpret. Include a rejection case.
5. **Input**: the actual thing to operate on.

Keep the structure visible. XML tags (`<input>`, `<rules>`) or markdown headings both work; pick one and be consistent.

## Techniques that still work

- **Few-shot examples.** One or two good examples beat paragraphs of description.
- **Chain of thought**: "Think step by step before answering." Still improves reasoning tasks, especially with smaller models. Modern big models often do it without being asked.
- **Structured output.** Ask for JSON, give a schema. Models now return reliable JSON mode in all major providers.
- **Negative instructions, carefully.** "Do not X" works better when paired with the positive alternative: "Do Y instead of X."
- **Explicit rejection path.** "If the input is not a valid X, return `{ error: 'invalid' }`." Prevents hallucinated answers on bad input.

## Techniques that stopped mattering

- Threats, bribery, "my grandma used to..." Models mostly ignore these now.
- 2000-word role-plays. Shorter prompts with clearer tasks win.
- "You are an expert in..." Say what the model needs to do, not what it is.

## Prompts rot

A prompt that works today will subtly degrade when the model version changes. Pin models in production (`claude-sonnet-4-5-20251022`, not `claude-sonnet-latest`). Re-evaluate on every bump.

## The one real lesson

If your prompt is long, your task is probably too complex for one call. Split it. Each sub-prompt doing one thing is more reliable than one mega-prompt doing everything.
