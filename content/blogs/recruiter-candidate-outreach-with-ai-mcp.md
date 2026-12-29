---
title: "AI Recruiter Outreach: How Technical Recruiters Source & Email Candidates via Gmail MCP"
seoTitle: "AI Recruiter Outreach via Gmail MCP"
date: "2026-12-01"
description: "See how technical recruiters and startup founders use Setu's recruiter role with Claude or ChatGPT to personalize candidate outreach from GitHub and LinkedIn and send straight from Gmail."
author: "Setu Team"
tags: ["Recruiting", "AI", "Email Outreach", "MCP"]
---

Candidates ignore generic InMails and automated `noreply@` recruiting blasts. A short, thoughtful email sent directly from a founder's or recruiter's real Gmail—referencing a candidate's actual GitHub repo, open-source contribution, or past system work—gets dramatically higher reply rates.

The bottleneck has always been time. Researching 15 engineers, tailoring each note, attaching the job description, and tracking follow-ups takes hours. With **Setu**, an [email MCP server](/email-mcp-server), recruiters and hiring managers can run that entire workflow right inside Claude or ChatGPT.

---

## Setting Up Setu as a Recruiter

Setu supports three built-in roles (`job_seeker`, `recruiter`, and `professional`), and switching to `recruiter` adjusts how Setu labels links and guides the AI:

1. Connect `https://api.mimanasa.online/mcp` in [Claude or ChatGPT](/docs).
2. Ask your assistant to call `set_role("recruiter")`.
3. Optionally save one or more **Job Description (JD)** links using `save_link` (for example `senior_backend` and `ml_engineer`), each with a clear description so the AI always picks the right JD for the candidate.

Unlike job seekers, recruiters are **not** forced to attach a link on every email—you can pass `include_link=false` for casual intro pings.

---

## The High-Reply Candidate Outreach Workflow

1. **Research the candidate:** Share a candidate's GitHub profile, portfolio, or public bio with your AI assistant.
2. **Draft a specific note:** Ask the AI to mention *why* you are reaching out to them specifically (e.g., their work on distributed queues or React performance), keep it under 120 words, and include the JD link.
3. **Review and send:** Approve the drafts and Setu delivers them from your own Gmail with paced delays.
4. **Follow up smartly:** Use `get_followups_due` to see which candidates clicked the JD link multiple times (`hot` signal) vs. who hasn't opened yet (`cold`), then reply inside the same Gmail thread with `send_followup`.

---

## Why Candidates Trust Direct Gmail Over Recruiter Blasts

- Emails arrive from your actual name and Gmail address—no marketing footer or tracking pixel bloat.
- Every reply lands straight in your inbox for fast scheduling.
- Duplicate protection ensures two teammates or two sessions don't accidentally spam the same engineer.

Ready to streamline hiring outreach? Check the [Setup Docs](/docs) or [Pricing](/pricing) to get started free.
