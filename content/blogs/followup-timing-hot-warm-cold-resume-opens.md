---
title: "How Many Days Before Following Up on a Job Application? (Data-Backed Cadence)"
seoTitle: "When to Follow Up on a Job Application (Timing)"
date: "2026-12-05"
description: "Stop guessing when to follow up with recruiters. Use resume link-open signals and Setu's 3-to-5 day cadence to turn silence into interviews."
author: "Himanshu Yadav"
tags: ["Follow-ups", "Cadence", "Job Search", "Dashboard"]
---

Follow up too early (after 12 hours), and you seem impatient. Wait three weeks, and the role is already filled. Knowing **exactly when** to bump an application depends on whether anyone actually opened your resume yet.

---

## The Signal-Driven Follow-Up Schedule

Setu's `get_followups_due` and [Dashboard](/dashboard) combine send timestamps with tracked resume-link opens (`hot`, `warm`, `opened`, `cold`):

- **Hot (3+ opens or opened today):** **Follow up the same day** inside the same Gmail thread (`send_followup`). Multiple opens usually mean a recruiter revisited your CV or forwarded it to an engineering manager.
- **Warm (1–2 opens in the last 48 hours):** Wait **2–3 days** after the original email, then send a concise 2-line same-thread bump mentioning one relevant win.
- **Cold (0 opens after 4–5 days):** Don't bump the exact same invisible subject infinitely. Check if the email address was secondary/filtered, verify an alternative contact with `find_company_emails`, or try a cleaner subject line (`new_thread=True`).
- **Cooldown rule:** Never send more than **1 follow-up every 3 days** per thread, and cap follow-ups at 2–3 max so you stay respectful and maintain strong Gmail deliverability.

Read more on [why same-thread replies outperform new emails](/blog/same-thread-email-follow-ups-why-they-work).
