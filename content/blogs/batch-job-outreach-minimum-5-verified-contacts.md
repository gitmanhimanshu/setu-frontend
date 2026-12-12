---
title: "Automated Outreach Loops: Collect at Least 5 Verified Company Emails in One Run"
seoTitle: "Batch Job Outreach: Find 5+ Verified HR Emails"
date: "2026-12-06"
description: "Stop getting stuck after 1 or 2 HR emails. Use Setu's find_multiple_company_emails tool to crawl companies in waves until at least 5 verified, uncontacted emails are ready."
author: "Himanshu Yadav"
tags: ["Batch Outreach", "Automation", "ChatGPT", "Claude"]
---

One of the biggest frustrations when asking an AI assistant to "find tech companies and get their HR emails" is that models often check one company, find one generic address (or zero), and stop prematurely—forcing you to nudge them five times in a row.

**`find_multiple_company_emails`** fixes this directly on the server side.

---

## How the Adaptive Minimum-5 Loop Works

When you call `find_multiple_company_emails` (with `min_emails=5` or higher):

1. **Concurrent Deep Crawl:** Setu crawls all domains you provide concurrently (`max_concurrency=4`, up to `max_pages_per_company=8` deep pages each).
2. **Duplicate & MX Filtering:** Every address is checked against domain MX records and your personal Setu send history (`already_contacted`). Previously emailed contacts do **not** count toward your `min_emails` target.
3. **Automatic Wave Expansion (`auto_discover_query`):** If your initial list produces fewer than 5 usable new contacts, Setu pulls fresh hiring companies from `search_jobs` matching your role keywords (like `"React frontend"` or `"Python backend"`) and crawls them in waves of 4 until **at least `min_emails` verified contacts** are gathered—all inside a single tool call within safe HTTP timeout budgets.

---

## Example Prompt for ChatGPT or Claude

> "Run `find_multiple_company_emails` with `auto_discover_query='TypeScript fullstack'` and `min_emails=5`. Once you have at least 5 verified uncontacted contacts, draft tailored applications using my fullstack resume and show them to me before sending."

Explore every parameter in the [Tools Reference](/docs/tools).
