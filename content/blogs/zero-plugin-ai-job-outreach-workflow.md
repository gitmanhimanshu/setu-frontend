---
title: "Zero-Plugin AI Job Outreach: Find Jobs, Crawl HR Emails & Apply in One Chat"
seoTitle: "Zero-Plugin AI Job Outreach in One Chat"
date: "2026-12-07"
description: "Replace paid scraping plugins with Setu's built-in end-to-end job search, deep company crawler, MX verification, Gmail delivery, and same-thread follow-ups."
author: "Himanshu Yadav"
tags: ["Workflow", "Job Search", "MCP", "Automation"]
---

Until recently, automating job outreach inside an AI chat required stitching together three or four separate paid plugins: one for web scraping, one for job boards, one for spreadsheet imports, and another for sending email. Every extra plugin meant fragile handoffs and extra subscriptions.

**Setu** bundles the entire pipeline natively inside a single **hosted, [send-only Gmail MCP server](/email-mcp-server)**.

---

## The 5-Step Zero-Plugin Loop

1. **Discover real openings (`search_jobs`):** Query Remotive, Arbeitnow, Remote OK, and Hacker News ("Who is Hiring") in one call—complete with direct founder/recruiter emails when published.
2. **Deep-crawl company domains (`find_multiple_company_emails`):** Automatically crawl career, team, and contact pages (including 2-hop links, Cloudflare-protected emails, JSON-LD, and ATS boards) until at least **5 MX-verified, uncontacted** hiring emails are collected.
3. **Verify before sending (`verify_hr_emails`):** Confirm domain MX records accept email and cross-check every address against your send history (`already_contacted`) so you never email the same recruiter twice.
4. **Approve & send from your Gmail (`send_application` / `send_applications`):** Tailored drafts matched to your role-specific Google Drive resume leave directly from your own Gmail with paced delays.
5. **Follow up in the same thread (`get_followups_due` → `send_followup`):** Reply inside the exact original Gmail conversation (`threadId` + `In-Reply-To`) based on real resume-open signals.

---

## Try This Prompt Right Now

> "Use `search_jobs` to find remote Python or TypeScript roles, run `find_multiple_company_emails` until you have at least 5 verified uncontacted contacts, match my best saved resume, and show me tailored drafts before sending."

Check out our full [How to Use Playbook](/how-to-use) or browse all [20 MCP tools](/docs/tools).
