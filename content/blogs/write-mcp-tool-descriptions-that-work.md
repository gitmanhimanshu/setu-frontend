---
title: "How to Write MCP Tool Descriptions That AI Models Actually Follow"
seoTitle: "How to Write Good MCP Tool Descriptions"
date: "2026-12-28"
description: "AI models pick tools by reading their names and descriptions. Learn how to write descriptions, inputs, errors and hints that lead to the right tool call."
author: "Himanshu Yadav"
tags: ["MCP", "MCP Development", "Best Practices", "FastMCP"]
---

An AI model never sees your code. It sees a list of tool names, descriptions and input schemas, and it picks from that list. If it calls the wrong tool, the description is the first place to look.

These are the habits I settled on while building [Setu, an email MCP server](/email-mcp-server) with more than twenty tools.

## 1. Say when to use it, not only what it does

Weak:

> Gets the user profile.

Better:

> Who the signed-in user is, their role, plan and remaining quota. Call this first. Emails go out from this account, so the content must match this person.

The second version tells the model the order and the reason. A reason helps it handle cases you did not write down.

## 2. Make similar tools clearly different

Confusion happens between neighbours. If you have `send_application` and `send_applications`, each description should mention the other: "For a single email. For several at once, use `send_applications`."

If you cannot explain the difference in one sentence, merge the tools.

## 3. Describe the inputs, with limits

```python
from typing import Annotated
from pydantic import Field

@mcp.tool
def search_jobs(
    query: Annotated[str, Field(description="Role or skill, e.g. 'python backend'")],
    limit: Annotated[int, Field(description="How many results", ge=1, le=50)] = 10,
) -> list[dict]:
    """Search public job boards. Read-only; sends nothing."""
```

An example inside the description prevents more mistakes than a paragraph of explanation. Limits such as `le=50` go into the schema, so the model knows them before calling.

## 4. Write errors for the model

The model reads your error and decides what to do next. Compare:

- `ValueError: invalid input`
- `No resume link is saved. Ask the user for a link and call save_link, then try again.`

The second one names the missing thing and the tool that fixes it. In FastMCP, raise `ToolError` with that text.

## 5. Return less

Everything you return takes up space in the conversation. Return the fields the model needs for its next step, not a full API response. If a result can be long, return a page of it and say how to get more.

## 6. Add hints, but do not depend on them

MCP lets you attach annotations:

| Hint | Meaning |
| --- | --- |
| `readOnlyHint` | The tool changes nothing |
| `destructiveHint` | It may delete or overwrite |
| `idempotentHint` | Repeating the same call has no extra effect |
| `openWorldHint` | It talks to systems outside the server |

Apps can use these to decide when to ask for confirmation. They are hints only. The specification tells clients to treat them as untrusted unless the server is trusted.

## 7. Put rules in code

"Never send more than 10 emails a day" in a description is a request. A check in the function is a rule. Models usually follow instructions, and usually is not good enough for sending mail, spending money or deleting data. There is more on this in [why an assistant should ask before sending](/blog/ai-assistant-should-ask-before-sending-email).

## A quick test

Give the model ten real requests, written the way a user would type them, without naming any tool. Note which tool it picks each time. Fix the descriptions of the ones it gets wrong, and run the same ten again. It takes about half an hour and finds more problems than rereading your own text.

For the wider setup, see [how to test an MCP server](/blog/test-and-debug-mcp-server-inspector-curl).
