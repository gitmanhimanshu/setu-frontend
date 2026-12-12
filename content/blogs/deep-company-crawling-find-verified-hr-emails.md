---
title: "Deep Company Crawling: How Setu Extracts Hidden Career & HR Emails Safely"
seoTitle: "Find Verified HR Emails With Deep Company Crawling"
date: "2026-12-07"
description: "Learn how Setu's 2-hop crawler uncovers obfuscated, Cloudflare-protected, JSON-LD, sitemap, and ATS hiring emails without external paid scrapers."
author: "Himanshu Yadav"
tags: ["Web Crawler", "Email Finder", "ATS", "Architecture"]
---

Most naive scrapers hit a company's homepage, check `/careers`, see nothing, and give up. Real hiring teams hide their contact addresses across sub-pages, structured metadata, obfuscated spans, or external ATS boards.

Setu's built-in crawler ([`find_company_emails`](/docs/tools)) performs **2-hop deep discovery** using only lightweight HTTP and stdlib HTML parsing:

---

## 5 Techniques Setu Uses Under the Hood

1. **Cloudflare XOR Email Decoding:** Decodes `/cdn-cgi/l/email-protection#...` links and `data-cfemail` attributes that hide `careers@` or `hr@` addresses from basic regex scrapers.
2. **JSON-LD & App Metadata Extraction:** Inspects `<script type="application/ld+json">` and structured `<meta>` / `data-email` attributes without polluting clean page text.
3. **Obfuscated Text Normalization:** Extracts human-readable obfuscations like `talent [at] company [dot] ai` and ranks `hiring` prefixes (`careers@`, `jobs@`, `talent@`, `recruiting@`, `founders@`) above generic addresses.
4. **2-Hop Internal + `/sitemap.xml` Discovery:** Follows discovered team/contact/careers sub-links (like `/careers/team` or `/about/leadership`) and falls back to `/sitemap.xml` if shallow routes return zero contacts.
5. **Greenhouse, Lever & Ashby ATS Mining:** Automatically queries structured public APIs for `boards.greenhouse.io`, `jobs.lever.co`, and `jobs.ashbyhq.com` links—pulling open roles plus any hiring emails embedded in job descriptions.

---

## SSRF-Safe by Design

Before touching any URL or redirect hop, Setu resolves DNS and blocks `localhost`, private networks, and cloud metadata IPs so your hosted MCP crawler stays secure.

Read the full walkthrough in our [How to Use Playbook](/how-to-use).
