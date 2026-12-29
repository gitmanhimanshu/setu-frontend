---
title: "How to Connect Zed to Gmail With Setu's Remote MCP Server"
seoTitle: "Connect Zed to Gmail With Setu MCP"
date: "2026-12-21"
description: "Add Setu as a remote context server in Zed, sign in with Google when Zed prompts, and send approved emails from your own Gmail through Zed's AI agent."
author: "Himanshu Yadav"
tags: ["Zed", "MCP", "Gmail", "Tutorial"]
---

Zed calls MCP servers "context servers". Remote ones are supported, and when no authorization header is configured Zed starts the standard MCP sign-in on its own. That is exactly how **Setu**, a [hosted email MCP server](/email-mcp-server), works: one URL, one Google sign-in, no local install.

This page has not been run end to end by us in Zed. The config shape below comes from Zed's own documentation, so treat the first connection as a test and check the green indicator described at the end.

---

## 1. Open your settings file

In Zed, run the command **`zed: open settings file`** from the command palette. This opens `settings.json`.

## 2. Add Setu as a remote context server

Add this entry. If you already have a `context_servers` block, add `setu` inside it instead of creating a second one:

```json
{
  "context_servers": {
    "setu": {
      "url": "https://api.mimanasa.online/mcp"
    }
  }
}
```

Do not add an `Authorization` header. Without one, Zed prompts you to sign in using the standard MCP OAuth flow, and Setu handles the Google side.

## 3. Sign in

Zed shows a sign-in prompt for the server. Approve it, pick your Google account, and accept the single permission: **send email on your behalf**. Setu cannot read your inbox.

## 4. Check the connection

Open **Settings → AI → MCP Servers**. A green dot next to `setu` means the server is running and connected. Then open Zed's agent panel and make sure Setu's tools are enabled for the thread.

## What to ask for first

Keep the first run harmless:

> Use Setu to look up the published HR or careers email for one company, and tell me which page it came from. Do not send anything yet.

When you are ready to send, ask the agent to show you the recipient and the complete draft and wait for your approval. Setu also enforces its own limits on its side: a daily cap, a cap per batch, a pause between sends, and no second email to the same address. The reasoning behind that is in [why your assistant should ask before it sends](/blog/ai-assistant-should-ask-before-sending-email).

## If sign-in does not start

OAuth for remote servers differs from client to client and from version to version. If Zed never opens the sign-in, use the `mcp-remote` bridge, a small Node.js helper that handles the Google sign-in locally. The [docs](/docs) show the bridge config, and [how OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers) explains why some clients need it.

New to the idea? Start with [what MCP is](/blog/what-is-mcp-model-context-protocol-email).
