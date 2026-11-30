---
title: When NOT to use an LLM
topic: ai
seniority: mid
tags: [cost, latency, correctness]
order: 6
updated: 2026-11-30
references:
  - Simon Willison - Things LLMs are bad at | https://simonwillison.net/2024/Mar/22/claude-and-chatgpt-case-study/ | Simon Willison
---

The pattern of 2025 was "throw an LLM at it." The pattern that holds up is "throw an LLM at it when nothing simpler works."

## Skip LLMs when

**The task is deterministic.** Parse a known CSV, look up a value in a DB, apply a formula. A regex or a SQL query is cheaper, faster, and does not hallucinate.

**Exact math.** LLMs are bad at arithmetic past small numbers. Give them a calculator tool or do the math yourself.

**The schema is rigid.** Extracting fields from a form with a known structure? A parser is more reliable than an LLM. Use LLM only for the variable-structure parts.

**Latency budget is under 500ms.** The fastest hosted models in 2026 are still 300-800ms for the first token. If your UX needs instant, LLMs are out.

**Cost per task is tight.** A $0.001 LLM call becomes $1000/month at 1M requests. Batch where possible, or precompute.

**You cannot tolerate wrong answers.** Legal, medical, financial final decisions. LLM can draft, human must approve.

**The data is private and your deployment is "call an API."** Unless you have a zero-retention contract or a self-hosted model, that data is out of your boundary.

## Use LLMs when

- The input shape varies and a brittle parser would snap.
- The output is natural language (summaries, drafts, translations, explanations).
- The task is "classify this into one of N" where N is open-ended.
- You need creative variety (brainstorming, phrasing).
- You need to glue together unstructured sources (RAG, Q&A over docs).

## The real question in interviews

"How do you decide between LLM and traditional code for a task?"

Answer: cost per call × volume, latency budget, tolerance for wrong answers, whether the task is open or closed. Deterministic and closed? Code. Open-ended and tolerant? LLM. Mixed? Hybrid: parse what you can, LLM for the rest.
