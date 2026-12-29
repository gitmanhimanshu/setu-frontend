---
title: "How to Connect Google Antigravity IDE to Setu Gmail MCP (Zero Local Setup)"
seoTitle: "Connect Google Antigravity IDE to Gmail MCP"
date: "2026-12-05"
description: "Connect Google Antigravity IDE directly to Setu's hosted Streamable HTTP MCP server with Google OAuth, persistent tokens, and full Gemini tool-schema compatibility."
author: "Himanshu Yadav"
tags: ["Antigravity", "MCP", "Gemini", "Setup Guide"]
---

If you code inside **Google Antigravity IDE**, you don't need to install Node scripts or run a local SMTP relay just to send outreach emails or check hiring pipelines. Setu is a [hosted Gmail MCP server](/email-mcp-server) that speaks standard **Streamable HTTP MCP with Google OAuth** out of the box.

---

## Why Setu Runs Smoothly Inside Antigravity

Setu's hosted backend includes optimizations built specifically for Gemini-powered MCP clients and serverless/container deployments:

- **Strict Gemini Schema Compliance:** Every MCP tool exposes clean typed inputs (no empty `object` / bare `dict` parameters that trip Gemini FunctionDeclaration validators).
- **Stateless HTTP + Persistent OAuth Storage:** Container restarts never invalidate your session (`Mcp-Session-Id`) or wipe your registered OAuth client tokens—they persist inside PostgreSQL.
- **Non-Blocking Execution & Time Budgets:** Gmail sends run off the main event loop and batch crawls respect strict wall-clock budgets so tool calls don't stall behind proxy timeouts.

---

## Quick Connect Checklist

1. Add the hosted connector URL (`https://api.mimanasa.online/mcp`) in your Antigravity MCP settings.
2. Complete Google OAuth sign-in (`gmail.send` scope only—Setu cannot read your inbox).
3. Save your role & resume link (`save_link`), then try `"Search remote Python jobs with search_jobs and find 5 verified HR emails"`.

Need copy-paste prompts? Visit [How to Use Setu](/how-to-use) or [Documentation](/docs).
