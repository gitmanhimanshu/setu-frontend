---
title: "How to Search Remotive, Arbeitnow, Remote OK & Hacker News Jobs With AI"
seoTitle: "Search Remote Jobs on 8 Boards With AI"
date: "2026-12-07"
description: "Search four live public tech job boards inside Claude, ChatGPT, or Antigravity using Setu's cached search_jobs MCP tool—with direct hiring email extraction."
author: "Himanshu Yadav"
tags: ["Job Search", "Remote Jobs", "Remotive", "Hacker News"]
---

Finding fresh tech roles shouldn't mean opening twenty browser tabs across job boards. Setu's `search_jobs` MCP tool aggregates **four free, high-signal public job sources** into a single normalized result set right inside your AI assistant:

- **Remotive:** Curated remote software engineering, product, design, and data openings.
- **Arbeitnow:** Fast-moving European & global tech and startup roles (both remote and onsite).
- **Remote OK:** High-volume remote listings with compensation tags and direct apply URLs.
- **Hacker News ("Who is Hiring"):** Monthly startup & engineering threads loaded directly via Algolia API—famous for **founder and CTO direct email addresses** inside comments.

---

## Smart Filters That Save Hours

- **`has_email_only=True`:** Filter down exclusively to listings where a founder, engineer, or HR contact published a real email address inside the posting.
- **`remote_only=True` & `location`:** Narrow down by region (`India`, `Europe`, `USA`) or fully remote roles.
- **`already_contacted` annotation:** Every email discovered by `search_jobs` is automatically checked against your Setu send history into `contacted_emails` and `new_emails`, preventing duplicate applications.

---

## Built for Speed & Rate-Limit Safety

Setu caches upstream job board responses per source with TTL intervals and per-source locking, so concurrent queries stay snappy without hammering Remotive or HN rate limits.

Pair `search_jobs` with [deep company crawling](/blog/deep-company-crawling-find-verified-hr-emails) or jump straight into the [How to Use guide](/how-to-use).
