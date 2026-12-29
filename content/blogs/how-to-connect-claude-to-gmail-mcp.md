---
title: "How to Connect Claude to Gmail Using Setu MCP (Zero-Install Guide)"
seoTitle: "Connect Claude to Gmail With Setu MCP (Guide)"
date: "2026-12-06"
description: "Step-by-step guide to connecting Claude (claude.ai and Claude Code) to your Gmail via Setu's remote MCP server—send verified, user-approved emails without giving inbox read access."
author: "Himanshu Yadav"
tags: ["Claude", "MCP", "Gmail", "Tutorial"]
---

If you use Claude to draft job applications, follow-ups, or client outreach, copying and pasting every message into Gmail slows you down. With the **Model Context Protocol (MCP)**, Claude can draft each email in context and hand it straight to your Gmail—while still showing you every draft for approval before anything leaves.

**Setu** is a free, hosted remote [Gmail MCP server](/email-mcp-server) built specifically for this workflow. There is nothing to install locally, and Setu only requests Google's send-only permission (`gmail.send`), meaning it **cannot read your inbox**.

---

## What You Need Before Starting

- A **Claude** account (`claude.ai` Pro/Max/Team or **Claude Code** CLI)
- A **Google / Gmail** account
- A public link (Google Drive, Dropbox, or personal site) to your resume or portfolio—or a PDF uploaded on the [Setu Dashboard](/dashboard)

---

## Option 1: Connect on Claude Web (`claude.ai`)

1. Open **Claude** → go to **Settings → Connectors**.
2. Click **Add custom connector**.
3. Paste the Setu MCP connector URL:
   ```text
   https://api.mimanasa.online/mcp
   ```
4. Click **Connect**. A Google OAuth window opens.
5. Sign in with the Gmail account you want to send from and grant **`Send email on your behalf`**.

That is the entire setup. Setu uses OAuth 2.1 with Dynamic Client Registration, so you never copy API keys or edit JSON files.

---

## Option 2: Connect on Claude Code (CLI)

If you live in the terminal, add Setu in one command:

```bash
claude mcp add --transport http setu https://api.mimanasa.online/mcp
```

The first time Claude Code calls a Setu tool, it opens your browser for the same one-time Google sign-in.

---

## First Conversation: Set Your Role & Resume

Once connected, ask Claude:

> "Check my Setu profile and help me set it up."

Claude calls `get_my_profile`, sees your account, and walks you through:

1. **Choosing your role** (`set_role`):
   - `job_seeker` — applying for jobs (resume link required before sending)
   - `recruiter` — reaching out to candidates (job description link optional)
   - `professional` — client pitches, meeting requests, and general outreach
2. **Saving your resume or portfolio link** (`save_link`): Setu fetches the URL immediately to verify it is publicly openable. If you forgot to turn on *"Anyone with the link can view"* in Google Drive, Setu catches it right there so recruiters never hit a "Request access" wall.
3. **Personalizing your profile** (`update_profile` / `set_profile_info`): Save your LinkedIn, GitHub, notice period, city, and reason for job change once so Claude remembers it across every future session.

---

## Safe Sending Workflow in Claude

Before sending, Setu enforces mechanical guardrails on the server—not just prompt suggestions:

- **Draft review first:** Claude displays the recipient, subject, and full email body for your approval.
- **Address verification (`verify_hr_emails`):** Checks MX records and flags guessed email patterns before you burn your Gmail sender reputation.
- **Duplicate protection (`get_sent_history`):** Tracks every sent recipient across sessions so you never accidentally email the same company twice.
- **Paced delivery:** Batch sends (`send_applications`) pause between emails and cap at 25 per batch. Setu is free, with up to 10 emails per day.

Ready to try it? Follow the full setup instructions in the [Setu Docs](/docs), explore every available tool in the [MCP Tools Reference](/docs/tools), or watch the walkthrough on the [Tutorials](/tutorials) page.
