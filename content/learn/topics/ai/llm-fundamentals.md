---
title: LLM fundamentals (tokens, context, embeddings)
topic: ai
seniority: mid
tags: [llm, foundations]
order: 2
updated: 2026-11-30
references:
  - Anthropic - Prompt engineering overview | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview | Anthropic
  - Simon Willison - LLM notes | https://simonwillison.net/tags/llms/ | Simon Willison
---

Four concepts you need to speak about fluently before any AI interview.

## Tokens

The unit LLMs process. Not characters, not words. A rough rule for English: 1 token ≈ 4 characters ≈ 0.75 words. "Hello world" is 2 tokens. "antidisestablishmentarianism" might be 7.

Pricing is per million tokens, for both input and output, and they usually differ. Output is almost always more expensive than input.

## Context window

The maximum tokens a model can see at once: your prompt + the conversation history + any attached docs + the response. In 2026, frontier models are at 200K to 1M tokens.

Hitting the window silently degrades quality long before it errors out. Attention is not uniform across the window; models remember the start and end better than the middle ("lost in the middle" problem).

## Embeddings

A text string → a fixed-length vector of numbers (768 or 1536 or 3072 dims). Similar meanings land close together in vector space.

Uses:
- Semantic search (retrieve docs by meaning, not keyword match).
- Clustering.
- Dedup.
- Classification by nearest-neighbor.

An embedding is cheap to compute (~$0.02 per million tokens for OpenAI `text-embedding-3-small`). A chat completion is 10 to 100x more.

## Temperature

Controls randomness. 0 = deterministic (same input, same output). 1 = creative. For code, extraction, classification: use 0 or near-zero. For writing, brainstorming: 0.7 to 1. Not a magic quality knob; it is a distribution choice.

## The thing beginners miss

LLMs are stateless. Every API call sends the full conversation. "Memory" is you re-sending context on each turn. Agent frameworks are mostly plumbing for this: who remembers what, in what form, for how long.
