---
title: "How to Connect ChatGPT to Gmail with Setu MCP (Developer Mode Guide)"
seoTitle: "Connect ChatGPT to Gmail With Setu MCP (Guide)"
date: "2026-12-05"
description: "Learn how to connect ChatGPT directly to your Gmail using Setu's remote MCP server in Developer Mode—research companies, draft tailored outreach, and send from your own inbox."
author: "Himanshu Yadav"
tags: ["ChatGPT", "MCP", "Gmail", "Automation"]
---

ChatGPT is great at researching companies and writing personalized outreach—but without a mail connector, you are still stuck copying every draft into Gmail, attaching your PDF resume manually, and tracking who you already emailed in a spreadsheet.

Using **ChatGPT Connectors (Developer Mode)** with **Setu**, a [free email MCP server](/email-mcp-server), you can turn ChatGPT into a complete, human-approved Gmail outreach assistant in two minutes.

---

## Why Use Setu with ChatGPT Instead of Copy-Pasting?

- **Sends from your real Gmail:** Emails appear in your Gmail Sent folder and replies come straight to your inbox.
- **Send-only security:** Setu requests only `gmail.send` (`openid`, `userinfo.email`, `gmail.send`). It cannot read your personal emails, OTPs, or inbox threads.
- **Automatic PDF attachment & link tracking:** Setu attaches your PDF resume automatically and tracks link clicks without invisible spy pixels.
- **Follow-up intelligence:** Ask ChatGPT *"Who opened my resume this week?"* or *"Check my follow-ups due"* and reply inside the same Gmail thread.

---

## Step-by-Step: Adding Setu to ChatGPT

> **Prerequisite:** Custom remote MCP connectors in ChatGPT require **Developer Mode** on a paid ChatGPT plan (Plus, Pro, Team, or Enterprise).

1. Open **ChatGPT** → go to **Settings → Connectors**.
2. Open **Advanced** and toggle on **Developer mode**.
3. Go back to **Connectors** and click **Create**.
4. Fill in the connector form:
   - **Name:** `Setu`
   - **MCP Server URL:** `https://api.mimanasa.online/mcp`
   - **Authentication:** `OAuth`
5. Click **Create** and complete **Sign in with Google**.

---

## Example Prompts That Work Great in ChatGPT

Once Setu is connected, try these workflows:

### 1. Apply to Startups from Job Links
> "Search for 5 hiring AI startups in Bengaluru, find their published careers or HR email addresses, verify the domains with `verify_hr_emails`, and draft a tailored application for each using my backend resume. Show me all drafts first."

### 2. Follow Up on Hot Leads in the Same Thread
> "Run `get_followups_due` on my Setu account. Tell me who opened my resume multiple times and who hasn't opened after 4 days, then draft follow-ups for my approval."

### 3. Send a Casual Meeting Request Without Resume Links
> "Send a short intro email to `alex@company.com` asking for a 15-minute coffee chat next Tuesday. Set `include_link=false`."

---

## Guardrails Built Into the Server

Even when ChatGPT generates a batch of emails, Setu enforces safety limits server-side:

- **Max 25 emails per batch** so you can review as you go
- **5-second delay between sends** to avoid triggering automated-burst spam filters
- **MX record checks** to catch hallucinated or non-existent domains before bouncing
- **Public resume verification** so HR never clicks a locked Google Drive link

Check out the complete [Documentation](/docs) and [Pricing](/pricing) pages, or read our guide on [Model Context Protocol (MCP) for Email](/blog/what-is-mcp-model-context-protocol-email).
