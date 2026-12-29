---
title: "Google Sheets to Gmail Outreach: Bulk Apply Without Duplicates or Bounces"
seoTitle: "Google Sheets to Gmail: Apply Without Duplicates"
date: "2026-12-06"
description: "Import recruiter contacts straight from a public Google Sheet into Setu MCP, verify MX records automatically, filter already-contacted emails, and send paced batches."
author: "Himanshu Yadav"
tags: ["Google Sheets", "Bulk Email", "Deliverability", "Workflow"]
---

Many job seekers maintain curated spreadsheets of startups, founders, and campus recruiters in Google Sheets. Copying each row manually into Gmail wastes hours—and blasting a raw CSV risks bouncing dead domains or double-emailing someone you contacted last week.

With **`load_recipients_from_sheet`**, a tool in the [Setu email MCP server](/email-mcp-server), Setu turns any public Google Sheet into a clean, verified outreach queue in seconds.

---

## How to Prepare Your Sheet

1. Set sharing to **"Anyone with the link → Viewer"**.
2. Include an **`email`** column—Setu flexibly matches headers like `Email Address`, `HR Email`, `Company`, `Job Position`, `Name`, `Resume Link`, and `Source URL`.
3. Paste the Sheet URL to Claude, ChatGPT, or Antigravity and ask Setu to load it.

---

## Automatic Safety Checks Built In

- **Flexible CSV Export:** Fetches directly via Google Sheets CSV export—no heavy spreadsheets API permission required.
- **Per-Domain MX Verification:** Optionally verifies (`verify_mx=True`) whether each recipient domain actually accepts email, flagging typos and dead startup domains before sending.
- **Duplicate Guard (`already_contacted`):** Every row is marked against your Setu send log so follow-ups and fresh batches never accidentally double-pitch the same HR contact.
- **Paced Batch Delivery (`send_applications`):** Sends in controlled batches with configurable delays between emails to protect your Gmail sender reputation.

Learn the full prompt patterns in [How to Use Setu Efficiently](/how-to-use).
