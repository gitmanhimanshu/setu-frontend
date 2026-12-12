---
title: "Scraping Greenhouse, Lever & Ashby Job Boards With Built-In AI Tools"
seoTitle: "Scrape Greenhouse, Lever and Ashby Job Boards"
date: "2026-12-06"
description: "How Setu reads structured open roles and embedded recruiter emails from Greenhouse, Lever, and Ashby job boards automatically—no browser extensions needed."
author: "Himanshu Yadav"
tags: ["ATS", "Greenhouse", "Lever", "Ashby"]
---

Tech startups rarely host raw HTML lists of every job—they embed links to **Greenhouse**, **Lever**, or **Ashby** (`boards.greenhouse.io`, `jobs.lever.co`, `jobs.ashbyhq.com`). Generic HTML scrapers often return empty shells on those client-rendered boards.

Setu's `scrape_careers_page` and `find_company_emails` inspect ATS links automatically using public job-board JSON feeds.

---

## What Setu Pulls From Supported ATS Boards

- **Greenhouse (`boards-api.greenhouse.io`):** Up to 40 live job titles, locations, direct apply URLs, update timestamps, plus email extraction across job descriptions.
- **Lever (`api.lever.co/v0/postings`):** Role title, location, team/department, hosted posting URL, and any `mailto:` or plain-text recruiter addresses inside posting descriptions.
- **Ashby (`api.ashbyhq.com/posting-api/job-board`):** Active engineering/product openings, teams, job links, and embedded contact addresses.

---

## Combine ATS Jobs With Company Domain Contacts

Even when an ATS posting doesn't expose a direct email, `find_company_emails` simultaneously crawls the company's `/contact`, `/about`, and `/team` pages so your assistant gets **both the exact role requirements from the ATS board and the right hiring email** to send a personalized note alongside your application.

See all supported discovery tools in the [Tools Reference](/docs/tools).
