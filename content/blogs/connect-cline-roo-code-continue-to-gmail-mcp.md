---
title: "Connect Cline, Roo Code and Continue.dev to Gmail With Setu MCP"
seoTitle: "Cline, Roo Code, Continue.dev + Gmail MCP (Setu)"
date: "2026-12-21"
description: "Exact config for adding Setu's remote MCP server to Cline, Roo Code and Continue.dev, with the transport names each one expects and a fallback if sign-in fails."
author: "Himanshu Yadav"
tags: ["Cline", "Roo Code", "Continue.dev", "MCP", "Tutorial"]
---

Cline, Roo Code and Continue.dev can all talk to a remote MCP server, but each one spells the transport differently. A wrong spelling is the most common reason a remote server silently fails to load. Here are the three configs for **Setu**, a [send-only Gmail MCP server](/email-mcp-server), side by side.

We have not run these three clients against Setu ourselves. The shapes come from each tool's documentation. Whether a given version starts the Google sign-in on its own varies, so the last section covers a fallback.

The Setu URL in all three is the same: `https://api.mimanasa.online/mcp`.

---

## Cline

In the Cline panel, click the **MCP Servers** icon, go to **Configure**, then **Configure MCP Servers**. Add:

```json
{
  "mcpServers": {
    "setu": {
      "type": "streamableHttp",
      "url": "https://api.mimanasa.online/mcp",
      "disabled": false
    }
  }
}
```

The transport string is camelCase: `streamableHttp`. Some guides omit the `type` field, but including it matches Cline's own documentation.

## Roo Code

Open the MCP settings and choose **Edit Global MCP**. Roo Code does not guess the transport from the URL, so write it out:

```json
{
  "mcpServers": {
    "setu": {
      "type": "streamable-http",
      "url": "https://api.mimanasa.online/mcp"
    }
  }
}
```

Here the value is lowercase with a hyphen: `streamable-http`. A project-level `.roo/mcp.json` takes precedence over the global file if both define the same server name.

## Continue.dev

Edit `~/.continue/config.yaml`. In Continue, `mcpServers` is a **list**, not a map, and the type is spelled with a hyphen:

```yaml
mcpServers:
  - name: Setu
    type: streamable-http
    url: https://api.mimanasa.online/mcp
```

Writing `streamableHttp` or `http` here will not work.

---

## Three spellings, one server

| Client | Config shape | Transport value |
|---|---|---|
| Cline | JSON map | `streamableHttp` |
| Roo Code | JSON map | `streamable-http` |
| Continue.dev | YAML list | `streamable-http` |

If a server shows as failed, check the spelling of `type` before anything else.

## Signing in

Setu uses OAuth, and you approve one Gmail permission: **send email on your behalf**. Some clients open the Google sign-in themselves on first use. If yours does not, or the sign-in loops, use the `mcp-remote` bridge. It is a small Node.js helper that runs the sign-in locally and hands the result to your client:

```json
{
  "mcpServers": {
    "setu": {
      "command": "npx",
      "args": ["mcp-remote", "https://api.mimanasa.online/mcp"]
    }
  }
}
```

This works in any client whose built-in OAuth misbehaves. The reasons are in [how OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers).

## Before you send anything

Start with a harmless test, such as looking up one company's published careers email without sending. Then make the assistant show every recipient and the full draft before it sends, as described in [why your assistant should ask before it sends](/blog/ai-assistant-should-ask-before-sending-email). The [docs](/docs) list the setup for every other client.
