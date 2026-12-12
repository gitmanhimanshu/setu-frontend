---
title: "Why Hosted MCP Servers Need Stateless HTTP & Persistent OAuth Token Storage"
seoTitle: "Stateless HTTP for Hosted MCP Servers: Lessons"
date: "2026-12-05"
description: "Engineering lessons from deploying FastMCP + GoogleProvider on Render behind Cloudflare: solving 404 session drops, invalid_token after sleep, and 100s timeouts."
author: "Himanshu Yadav"
tags: ["Engineering", "FastMCP", "OAuth", "Architecture"]
---

Running an open-source MCP server locally on `stdio` is effortless. Deploying the same server as a **hosted HTTP MCP server** behind Cloudflare and Render's container runtime introduces three subtle failure modes that rarely show up on localhost.

Here is what we fixed while scaling **Setu**:

---

## 1. Ephemeral Container Sleep Breaks Stateful `Mcp-Session-Id`

FastMCP's default Streamable HTTP mode keeps session state in process memory. Whenever a container restarts or scales down after idle time, connected clients still hold their old `Mcp-Session-Id`—resulting in `404 Session not found` errors even though OAuth shows "Connected". Switching HTTP transport to **`stateless_http=True`** removes fragile in-memory session coupling across reconnects.

## 2. OAuth Proxy Clients & Signing Keys Must Survive Restarts

Because Google OAuth does not support Dynamic Client Registration (DCR), FastMCP's `GoogleProvider` acts as an OAuth proxy issuing downstream JWTs. Leaving `jwt_signing_key` or `client_storage` on ephemeral container RAM/disk wipes all registered clients on redeploy. Persisting `client_storage` inside **PostgreSQL** (`AsyncKeyValue` + Fernet encryption) alongside a deterministic `jwt_signing_key` keeps clients signed in seamlessly.

## 3. Respect Proxy Timeout Ceilings & Non-Blocking I/O

Edge proxies like Cloudflare enforce a 100-second HTTP read ceiling. Wrapping blocking Gmail API calls in `asyncio.to_thread(...)`, bounding Drive PDF fetches, and adding a 70-second batch budget prevents mid-batch `524` drops.

Browse the open-source implementation on [GitHub](https://github.com/gitmanhimanshu/Email_automation) or explore our [API Reference](/docs/api).
