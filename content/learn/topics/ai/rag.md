---
title: RAG, without the hype
topic: ai
seniority: mid
tags: [rag, retrieval, embeddings]
order: 3
updated: 2026-11-30
references:
  - Anthropic - Contextual Retrieval | https://www.anthropic.com/news/contextual-retrieval | Anthropic
  - OpenAI - Embeddings guide | https://platform.openai.com/docs/guides/embeddings | OpenAI
---

Retrieval-Augmented Generation: give the model relevant context at query time so it can answer from your data instead of hallucinating.

The hype makes it sound magic. The reality is a four-step pipeline, each step with known failure modes.

## The pipeline

1. **Chunk** your documents into pieces (300 to 1000 tokens each, with overlap).
2. **Embed** each chunk (one vector per chunk). Store in a vector DB (pgvector, Qdrant, Pinecone).
3. **At query time**: embed the user's question, retrieve the top K most similar chunks.
4. **Build the prompt**: `<system> + <retrieved chunks> + <user question>`. Send to the model.

## Where it breaks

- **Bad chunking.** Too small, you lose context. Too large, the retrieval signal gets diluted. Try 500 tokens with 50-token overlap as a start.
- **Keyword-only queries.** Semantic search ("documents about returns") misses when users type exact IDs or codes. Combine with keyword search (hybrid retrieval: BM25 + vectors) and re-rank.
- **Stale index.** The embeddings are only as fresh as your last re-index. Set a re-index schedule.
- **Chunk boundaries that split meaning.** A sentence cut in half retrieves badly. Respect paragraph and section boundaries.

## When NOT to use RAG

- The answer is in a small, stable set of docs. Just put them in the system prompt.
- The task is reasoning, not lookup. Retrieval does not help.
- Latency budget is tight. Each RAG query adds an embedding + DB roundtrip + bigger prompt. 300-500ms minimum.

## The honest take

RAG is 90% engineering (ingestion, chunking, retrieval quality, evaluation) and 10% prompting. Teams ship RAG demos in a day and then spend six months making retrieval not suck.
