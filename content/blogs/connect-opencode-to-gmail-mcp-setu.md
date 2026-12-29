---
title: "How to Connect OpenCode to Gmail With Setu MCP (Windows Setup)"
seoTitle: "Connect OpenCode to Gmail With Setu MCP"
date: "2026-12-21"
description: "Install Node.js and OpenCode on Windows, add Setu as a remote MCP server, sign in with Google, and send approved emails from your own Gmail."
author: "Himanshu Yadav"
tags: ["OpenCode", "MCP", "Gmail", "Tutorial"]
---

OpenCode is a terminal-based AI coding agent that can also talk to MCP servers. That makes it a good home for **Setu**, a [Gmail MCP server](/email-mcp-server): you chat in the terminal, OpenCode calls Setu's tools, and Setu sends the email from your own Gmail after you approve it.

This guide is the Windows path from nothing installed to a working connection. It was run end to end, and OpenCode showed `setu connected` at the end.

---

## 1. Install Node.js

OpenCode installs through npm, so you need Node.js first. In PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS
```

Close the window and open a new one. This matters: an old window does not see the new `node` and `npm` commands. Check both:

```powershell
node --version
npm --version
```

If `winget` is not available, download the LTS installer from nodejs.org instead.

## 2. Install OpenCode

```powershell
npm install -g opencode-ai@latest
opencode --version
```

## 3. Add Setu to the OpenCode config

Open (or create) the global config file:

```powershell
mkdir $env:USERPROFILE\.config\opencode -Force
notepad $env:USERPROFILE\.config\opencode\opencode.jsonc
```

Paste this and save:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "setu": {
        "type": "remote",
        "url": "https://api.mimanasa.online/mcp"
      }
    }
  }
}
```

Recent OpenCode versions read servers under `mcp.servers`. Some older versions expect the server directly under `mcp`, like `"mcp": { "setu": { ... } }`. If one layout does not show Setu in the `/mcp` list, try the other.

## 4. Sign in with Google

Run this in a normal terminal, not inside OpenCode:

```powershell
opencode mcp auth setu
```

A browser opens. Choose your Google account and approve. Setu asks for one Gmail permission, **send email on your behalf** (`gmail.send`). It cannot read your inbox.

Then start OpenCode and open the MCP list with `/mcp`. Before sign-in, Setu shows `needs_auth`. After sign-in it shows `connected`.

## 5. Pick a model and try it

Use `/connect` to add a provider, and `/models` to choose a model. OpenCode offers some free models through its Zen service, and which ones are free changes over time, so check the list instead of trusting a blog post.

Start small. Ask for one company, and tell the model not to send anything:

> Use Setu to find the careers or contact email for one company I name, and show me where each address was published. Do not send anything.

Once you trust how the model behaves, let it draft, show you the recipients and the full text, and wait for your yes before sending. More on that in [why your assistant should ask before it sends](/blog/ai-assistant-should-ask-before-sending-email).

## Troubleshooting

- **The auth command sits on "Starting authorization.."** The server may be waking up or briefly unavailable. Wait a minute and run it again.
- **"Invalid or expired authorization transaction."** A sign-in attempt only lives for about 15 minutes, and a second tab or a repeated attempt breaks it. Close old tabs, run the command once, and finish the Google screen in one go. See [how OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers).
- **Clicking `needs_auth` in the MCP menu does nothing.** Signing in is a terminal step. Use `opencode mcp auth setu`.
- **Free models stop mid-task.** Small and free models are weaker at calling several tools in a row. Break the job into steps, or switch models.

Setu's [docs](/docs) list the connect steps for every other client, and the [Claude guide](/blog/how-to-connect-claude-to-gmail-mcp) covers the same flow there.
