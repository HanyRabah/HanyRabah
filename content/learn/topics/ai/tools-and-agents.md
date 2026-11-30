---
title: Tool use and agent patterns
topic: ai
seniority: mid
tags: [agents, tools, llm]
order: 4
updated: 2026-11-30
references:
  - Anthropic - Building effective agents | https://www.anthropic.com/engineering/building-effective-agents | Anthropic
  - Anthropic - Tool use overview | https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview | Anthropic
---

A "tool" is a function the model can decide to call. An "agent" is a loop that lets the model keep calling tools until it is done. Both are simpler than most frameworks make them look.

## Tool use, in one API call

You declare tools with name + description + JSON schema for the arguments. The model, given a user question, either answers directly or returns a "call this tool with these args" response. You run the tool, send the result back, and get the final answer.

```ts
const tools = [
  {
    name: 'get_weather',
    description: 'Get the current weather for a city',
    input_schema: {
      type: 'object',
      properties: { city: { type: 'string' } },
      required: ['city'],
    },
  },
];
```

That is it. The hard part is writing descriptions the model can follow and schemas tight enough to avoid garbage in.

## Agent loop, in 10 lines

```ts
let messages = [{ role: 'user', content: question }];
for (let i = 0; i < MAX_STEPS; i++) {
  const res = await model.chat({ messages, tools });
  messages.push(res.message);
  if (res.stop_reason === 'tool_use') {
    const results = await runTools(res.tool_calls);
    messages.push({ role: 'tool', content: results });
  } else {
    return res.message.content;
  }
}
```

Set `MAX_STEPS`. Always. An agent without a step cap is an agent with a cloud bill you cannot explain.

## Patterns worth knowing

- **Planner / Executor**: one model plans the steps, another executes each step. Keeps token costs down.
- **Reflection**: after an action, ask the model "did this work, and what would you do differently." Improves quality, doubles cost.
- **Human in the loop**: before any side-effectful tool (send email, charge card, delete), pause for user confirmation.
- **Tool parallelism**: the model can request multiple tools in one turn. Execute in parallel.

## Where it falls apart

- Agents drift. Long loops lose track of the original goal. Compress or re-state periodically.
- Error handling is brittle. A failed tool call needs to propagate structured error info, not a stack trace.
- Debugging is painful without tracing. Instrument every tool call with input, output, latency, tokens. LangSmith, Langfuse, or roll your own.

## When NOT to build an agent

- The task has deterministic steps. Just write the code.
- One API call with the right prompt works. Agents are overhead.
- The failure mode is unacceptable (production money movement without human review).
