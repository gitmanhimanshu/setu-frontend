---
title: "How to Build an MCP Server in Python With FastMCP (Tested Code)"
seoTitle: "Build an MCP Server in Python With FastMCP"
date: "2026-12-28"
description: "Build a working MCP server in Python with FastMCP: two tools, clear errors, an automated test and an HTTP endpoint. The code was run before publishing."
author: "Himanshu Yadav"
tags: ["MCP", "FastMCP", "Python", "Tutorial", "MCP Development"]
---

An MCP server is a small program that offers tools to an AI app such as Claude, ChatGPT or Cursor. The AI decides when to call a tool, your code does the work, and the result goes back into the chat.

This tutorial builds one from an empty folder. I ran the code below on Python 3.13 with FastMCP 4.2.11 before publishing it. FastMCP is also the library behind [Setu](/email-mcp-server), the email MCP server I built.

## 1. Install FastMCP

```bash
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS or Linux
pip install fastmcp
```

## 2. Write the server

Save this as `server.py`. It keeps notes in memory, so there is no database to set up.

```python
from typing import Annotated

from fastmcp import FastMCP
from fastmcp.exceptions import ToolError
from pydantic import Field

mcp = FastMCP("notes")
NOTES: dict[str, str] = {}


@mcp.tool
def save_note(
    title: Annotated[str, Field(description="Short unique title", max_length=80)],
    text: Annotated[str, Field(description="The note itself, plain text")],
) -> dict:
    """Save a note. Fails if the title already exists, so nothing is overwritten."""
    if title in NOTES:
        raise ToolError(f"A note called '{title}' already exists. Pick another title.")
    NOTES[title] = text
    return {"saved": title, "total_notes": len(NOTES)}


@mcp.tool(annotations={"readOnlyHint": True})
def search_notes(query: str) -> list[dict]:
    """Find notes whose title or text contains the query. Read-only."""
    q = query.lower()
    return [{"title": t, "text": x} for t, x in NOTES.items() if q in (t + x).lower()]


if __name__ == "__main__":
    mcp.run(transport="http", host="127.0.0.1", port=8000)
```

Three things are doing real work here:

- **Type hints become the input schema.** The AI sees that `title` is a string of at most 80 characters.
- **The docstring becomes the tool description.** It is the main thing the model reads when choosing a tool.
- **`ToolError` sends a readable message back.** The model can read "pick another title" and try again by itself.

## 3. Test it without any AI app

Save this as `test_server.py`:

```python
import asyncio

from fastmcp import Client
from server import mcp


async def main():
    async with Client(mcp) as client:
        tools = await client.list_tools()
        assert {t.name for t in tools} == {"save_note", "search_notes"}

        await client.call_tool("save_note", {"title": "Demo", "text": "Ship on Friday"})
        found = await client.call_tool("search_notes", {"query": "friday"})
        assert found.data[0]["title"] == "Demo"

        again = await client.call_tool(
            "save_note", {"title": "Demo", "text": "x"}, raise_on_error=False
        )
        assert again.is_error
    print("all good")


asyncio.run(main())
```

Run `python test_server.py`. The client talks to the server object directly, so no port is opened. You will see a logged error for the duplicate note, which is expected, and then `all good`.

## 4. Run it and connect an app

Start it with `python server.py`. The endpoint is `http://127.0.0.1:8000/mcp`. In Claude Code, add it like this:

```bash
claude mcp add --transport http notes http://127.0.0.1:8000/mcp
```

Then ask: "Save a note called Demo that says ship on Friday, then find it."

If you would rather have the app start the server for you, replace the last line with `mcp.run()`. That uses the stdio transport. The difference is covered in [remote vs local MCP servers](/blog/remote-vs-local-mcp-server).

## What changes in production

The notes example forgets everything when it restarts, and anyone who can reach the port can use it. A public server needs more:

1. **Sign-in.** See [how OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers).
2. **Storage outside the process.** Free hosts restart often. The reasons are in [stateless HTTP and persistent tokens](/blog/stateless-http-mcp-servers-production-lessons).
3. **Limits in code.** Never rely on the prompt to stop a tool from doing too much. The [security checklist](/blog/mcp-server-security-checklist) lists what to enforce.
4. **Good descriptions.** With more than a few tools, [how you describe them](/blog/write-mcp-tool-descriptions-that-work) decides whether the right one gets called.

Start with two tools and a test. Adding the tenth tool is easy once the first two are reliable.
