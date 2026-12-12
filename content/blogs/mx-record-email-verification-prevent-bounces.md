---
title: "Why MX Record & Citation Checks Save Your Gmail Reputation in Cold Outreach"
seoTitle: "MX Record Checks to Prevent Cold Email Bounces"
date: "2026-12-06"
description: "AI models love guessing emails like hr@company.com. Here is how Setu's MX checks and source_url citation guards stop bounces before they hurt your Gmail deliverability."
author: "Himanshu Yadav"
tags: ["Deliverability", "MX Verification", "Gmail", "Best Practices"]
---

Ask a standard AI chatbot for the recruiter email at a random startup, and there's a high chance it will **hallucinate** a plausible pattern like `hr@startup.io` or `careers@company.com`.

Send twenty emails to guessed addresses, and half of them bounce. In Gmail, high bounce rates are one of the fastest signals that push your **future real applications straight into HR's Spam folder**.

---

## How `verify_hr_emails` Protects Your Inbox

Setu includes an advisory verification step (`verify_hr_emails`) built around three checks:

1. **Syntax & Consumer Domain Check:** Catches malformed strings and flags personal mailbox providers (`gmail.com`, `yahoo.com`) when targeting a company domain.
2. **Live DNS MX Lookup:** Resolves the recipient domain's Mail Exchange (`MX`) records via `dnspython` to confirm the domain is actually configured to receive mail (`NXDOMAIN` and `NoAnswer` domains are rejected immediately).
3. **Source Citation Guard (`source_url`):** Inspects the `source_url` passed by the assistant for markers like `"guessed"`, `"inferred"`, or `"typical pattern"`—flagging invented emails instead of real published contacts.

---

## Combine Verification With Setu's Built-In Crawler

Instead of letting an LLM guess addresses from memory, pair [`find_company_emails`](/docs/tools) or [`find_multiple_company_emails`](/docs/tools) with `verify_hr_emails` so every email in your batch cites the exact careers or team page where it was published.

Read more deliverability habits in our [How to Prevent Cold Emails Going to Spam](/blog/how-to-prevent-cold-emails-going-to-spam-gmail) guide.
