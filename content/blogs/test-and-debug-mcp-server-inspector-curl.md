---
title: "How to Test and Debug an MCP Server With Inspector and curl"
seoTitle: "Test and Debug an MCP Server: Inspector, curl"
date: "2026-12-28"
description: "Find out why an MCP server is not working. Test tools with MCP Inspector, check the HTTP endpoint and OAuth challenge with curl, and add automated tests."
author: "Himanshu Yadav"
tags: ["MCP", "Troubleshooting", "MCP Development", "Tutorial"]
---

When a server fails inside an AI app, the message is often just "could not connect". The app hides the useful part. Test in layers instead, from the inside out, and you will know which layer is broken.

## Layer 1: the tools, in code

Test the functions before any network is involved. FastMCP includes a client that connects straight to the server object:

```python
import asyncio
from fastmcp import Client
from server import mcp

async def main():
    async with Client(mcp) as client:
        print([t.name for t in await client.list_tools()])

asyncio.run(main())
```

If this fails, the problem is in your code. The [FastMCP tutorial](/blog/build-mcp-server-python-fastmcp-tutorial) has a full test you can copy.

## Layer 2: the tools, by hand

MCP Inspector is the official test tool. It lists your tools and lets you call them from a form. It needs a recent Node.js version.

For a server that runs locally over stdio:

```bash
npx @modelcontextprotocol/inspector python server.py
```

For a hosted server:

```bash
npx @modelcontextprotocol/inspector --server-url https://api.example.com/mcp --transport http
```

There is also a command-line mode, which is handy in scripts:

```bash
npx @modelcontextprotocol/inspector --cli python server.py --method tools/list
```

Look at each tool the way a model would. Is the description clear? Are required inputs marked? Does a wrong input give a helpful error?

## Layer 3: the HTTP endpoint

Now test the URL itself. This sends the first message every client sends:

```bash
curl -i -X POST https://api.example.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```

Read the status code:

- **200** with a `serverInfo` block: the endpoint works and needs no sign-in.
- **401**: the server wants sign-in. Go to layer 4.
- **404**: wrong path. Many servers live at `/mcp`, not at the domain root.
- **A long wait, then 502 or 503**: the host is asleep or the app crashed. Check the host's logs.

Opening the URL in a browser is not a useful test. A browser sends a GET request without the right headers, so an error page there can be normal.

## Layer 4: sign-in

A protected server should answer 401 with a header that tells the client where to find sign-in details. This is what [Setu's email MCP server](/email-mcp-server) returns, shortened:

```
HTTP/1.1 401 Unauthorized
www-authenticate: Bearer scope="...", resource_metadata="https://api.mimanasa.online/.well-known/oauth-protected-resource/mcp"
```

Open the `resource_metadata` address. It should return JSON. If the header is missing or that page fails, clients cannot start the sign-in at all. The full flow is in [how OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers).

## Layer 5: the real app

Only now test in Claude, ChatGPT or Cursor. If layers 1 to 4 pass, what remains is usually on the client side: an old cached connection, a tool switched off, or a config file in the wrong place. Those are covered in [MCP server connected but tools not showing](/blog/mcp-server-connected-but-tools-not-showing).

## Two kinds of error

MCP separates them, and it helps to know which you are seeing:

1. **Protocol errors** are JSON-RPC errors, for example an unknown tool or a malformed request. The client or the server code is wrong.
2. **Tool errors** are normal results marked `isError: true`. The tool ran and could not finish. The specification says clients should pass these to the model so it can correct itself.

So return a readable tool error for things the model can fix, such as a missing field, instead of letting the server crash.
