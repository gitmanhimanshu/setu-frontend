---
title: "How to Land Startup Interviews From Hacker News 'Who is Hiring' Automatically"
seoTitle: "Apply to HN Who Is Hiring Startups Automatically"
date: "2026-12-06"
description: "Why HN Who is Hiring is one of the highest-reply startup job sources, and how Setu extracts founder emails and company domains automatically."
author: "Himanshu Yadav"
tags: ["Hacker News", "Startups", "Job Search", "Cold Email"]
---

Every month on the first business day, Hacker News runs **"Ask HN: Who is hiring?"**—hundreds of YC startups, devtools companies, and AI teams posting open roles directly by engineers, CTOs, and founders.

Unlike corporate job portals where 1,500 resumes disappear into an ATS black hole, HN threads often include **a founder's or engineering manager's direct email** and ask candidates to send a short note plus GitHub/resume.

---

## Why Applying Manually to HN Threads Takes Forever

Scrolling through 200+ nested comments, filtering for your stack (`Python`, `Go`, `React`, `Remote`), extracting the company domain, checking whether you emailed them last month, and writing tailored pitches takes hours.

Setu's `search_jobs(sources=["hn"], has_email_only=True)` automates the entire filter-and-extract step:

- Pulls the **latest monthly "Ask HN: Who is hiring?" thread** via the Algolia HN API.
- Parses structured fields from `Company | Role | Location | Remote | Salary` comment headers.
- Extracts direct `mailto:` and inline emails, plus company domains (`company_domain`) when only a website link is posted.
- Annotates `contacted_emails` vs `new_emails` so you never double-email a founder across consecutive months.

---

## Best Pitch Structure for HN Founders

Keep HN emails **under 120 words**: mention the exact tech stack or problem in their comment, link one real shipped project or GitHub repo, and attach your matching role resume via Setu.

Try it right away using prompts from our [How to Use Playbook](/how-to-use).
