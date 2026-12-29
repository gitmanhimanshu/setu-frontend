---
title: "Connect Codex CLI and Goose to Gmail With Setu's Remote MCP Server"
seoTitle: "Codex CLI and Goose + Gmail MCP (Setu Setup)"
date: "2026-12-21"
description: "Commands and config for adding Setu to OpenAI's Codex CLI and to Goose over Streamable HTTP, with the sign-in step for each and where each tends to break."
author: "Himanshu Yadav"
tags: ["Codex CLI", "Goose", "MCP", "Tutorial"]
---

Two terminal agents, two different ways to add a remote MCP server. Both can talk to **Setu**, an [email MCP server for Gmail](/email-mcp-server), over Streamable HTTP with OAuth: one URL, one Google sign-in, no local install.

The URL for both is `https://api.mimanasa.online/mcp`. The Codex CLI steps are in Setu's docs; the Goose steps come from Goose's documentation and have not been run by us.

---

## Codex CLI

**Option 1: the commands.**

```bash
codex mcp add setu --url https://api.mimanasa.online/mcp
codex mcp login setu
```

The second command opens a browser for the Google sign-in. Approve the one permission, **send email on your behalf**.

**Option 2: the config file.** Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.setu]
url = "https://api.mimanasa.online/mcp"
```

On older Codex versions, OAuth login may also need `experimental_use_rmcp_client = true` at the top of that file. If `codex mcp login` complains that the server does not support login, that setting is the first thing to try, followed by a Codex update.

## Goose

**Option 1: the interactive setup.**

```bash
goose configure
```

Choose **Add Extension**, then **Remote Extension (Streamable HTTP)**. Give it the name `Setu`, paste the URL, and accept the default timeout. When the server asks for authorization, a browser window opens for the Google sign-in.

**Option 2: the config file.** Goose keeps extensions in `~/.config/goose/config.yaml`. A remote entry uses `uri`, not `url`, which is easy to get wrong:

```yaml
extensions:
  setu:
    type: streamable_http
    name: Setu
    enabled: true
    uri: https://api.mimanasa.online/mcp
    timeout: 300
```

**In the desktop app,** open Extensions and choose **Add custom extension**.

Goose does not support SSE-only servers. Setu uses Streamable HTTP, so it fits.

## Check that it works

Ask the agent to list the Setu tools, or to do one harmless lookup:

> Use Setu to find the published careers email for one company and show me the page it came from. Do not send anything.

If the tools are missing, check three things in order: the server name in your config, the transport spelling (`streamable_http` in Goose), and whether the sign-in actually finished.

## If sign-in fails

Some versions and platforms have trouble with OAuth for remote servers. Use the `mcp-remote` bridge, which runs the sign-in locally and presents your agent with a plain local server. [How OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers) explains the steps and the bridge config.

## Stay in control of the send

A terminal agent will happily run a multi-step plan without stopping. Tell it, at the start of the session, to show you each recipient and full draft and to wait for your "send". The reasoning is in [why your assistant should ask before it sends](/blog/ai-assistant-should-ask-before-sending-email). Setu's connect steps for every other client are in the [docs](/docs).
