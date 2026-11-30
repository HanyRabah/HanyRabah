# Contributing

The Learn section at [hanyrabah.com/learn](https://hanyrabah.com/learn) is a free, peer-to-peer resource. Contributions are welcome via PR.

## What belongs here

- Interview questions with real, honest answers.
- Fundamentals that trip people up at 3am.
- Trade-offs, not slogans. "Here is when this is wrong" matters as much as "here is when this is right".
- Short, runnable code examples.

## What does not belong

- Rehashed docs. Link to the official source and add what the docs leave out.
- AI buzzwords: unlock, leverage, empower, seamless, robust. Delete them.
- Em dashes. Use a period or a comma.
- "In today's fast-paced world" openings. Start with the thing itself.

## How to add a note

1. Fork the repo.
2. Add a markdown file under `content/learn/topics/<topic>/<slug>.md`.
3. Use this frontmatter:

```md
---
title: Short, specific title
topic: javascript
seniority: junior | mid | senior | staff
tags: [one, two]
order: 11
---
```

4. Write the note. Peer-to-peer tone. Explain like you would to a teammate who asked in Slack.
5. Open a PR. One note per PR keeps review easy.

## Style

- Use `##` and `###` for structure.
- Code blocks with a language tag (`js`, `ts`, `tsx`, `bash`).
- Short paragraphs. Long ones are usually hiding a list.
- Bold for the thing you want the reader to remember, not for emphasis-as-decoration.

## Adding a topic

Topic exists only when a note lives under its folder. To add a new topic (e.g. `rust`):

1. Create `content/learn/topics/rust/<first-note>.md`.
2. Add the topic to the `TOPICS` list in `app/learn/page.tsx`.

## Adding a roadmap

Roadmaps live in `app/learn/roadmaps/[slug]/page.tsx` as a static `ROADMAPS` dictionary. Add a new key with nodes and edges. Keep them small, around 10 to 15 nodes. Roadmaps that try to list everything teach nothing.

## License

MIT for the code. Content under CC BY 4.0, attribution to the learn.
