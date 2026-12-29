---
title: "Using Gmail Inside Cursor and VS Code: Developer Outreach via MCP"
seoTitle: "Gmail Outreach in Cursor and VS Code via MCP"
date: "2026-11-28"
description: "Configure Setu's remote MCP server in VS Code, Cursor, or Windsurf to send job applications, startup pitches, and follow-ups without ever leaving your editor."
author: "Himanshu Yadav"
tags: ["Cursor", "VS Code", "MCP", "Developers"]
---

Developers already spend most of their day inside **Cursor**, **VS Code (Copilot Agent Mode)**, or **Windsurf**. When you are actively applying for engineering roles, emailing startup founders, or reaching out to maintainers, switching back and forth between your editor, browser, and Gmail breaks focus.

Because **Setu**, a [Gmail MCP server](/email-mcp-server), speaks standard **Streamable HTTP MCP with OAuth 2.1**, you can connect your Gmail directly to your IDE in 30 seconds.

---

## Add Setu to VS Code (`.vscode/mcp.json`)

Create or edit `.vscode/mcp.json` in your workspace (or your user-level `mcp.json`):

```json
{
  "servers": {
    "setu": {
      "type": "http",
      "url": "https://api.mimanasa.online/mcp"
    }
  }
}
```

For **Cursor** or **Windsurf**, add the same remote MCP URL (`https://api.mimanasa.online/mcp`) in your MCP server settings. On the first tool call, your browser opens Google's official OAuth screen for send-only permission (`gmail.send`).

---

## High-Leverage Developer Use Cases

### 1. Apply Using Your Actual Repo Context
Keep your portfolio project open in Cursor/VS Code and tell the agent:
> "Read my README and architecture here, then draft a concise cold email to the engineering lead at [Company] explaining how this maps to their backend role. Attach my `backend` resume."

### 2. Save Your GitHub & Technical Profile Once
Call `update_profile` with your `github_url`, `linkedin_url`, `reason_for_job_change`, and `extra_data` (stack, notice period, preferred locations). Setu stores it securely so every future chat starts with accurate personal context.

### 3. Check Open Signals & Send Same-Thread Follow-Ups
Without opening Gmail, ask your editor agent:
> "Run `get_followups_due` on Setu and show me who opened my resume."

Review the `hot` and `cold` list right in the side panel, approve a 2-sentence reply, and let `send_followup` keep the conversation in the exact same Gmail thread.

Explore the full [HTTP API & Client Setup](/docs) and [MCP Tools Reference](/docs/tools).
