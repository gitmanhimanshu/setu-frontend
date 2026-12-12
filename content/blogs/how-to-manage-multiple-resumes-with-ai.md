---
title: "How to Manage Multiple Tailored Resumes with AI (Without Sending the Wrong PDF)"
seoTitle: "Manage Multiple Tailored Resumes With AI"
date: "2026-11-25"
description: "Stop sending one generic resume to every job. Learn how to store role-specific resumes (backend, frontend, fullstack) in Setu so Claude and ChatGPT automatically match and attach the right PDF."
author: "Himanshu Yadav"
tags: ["Resume", "Job Search", "AI", "Automation"]
---

If you apply to **Backend**, **Full-Stack**, and **AI/ML** roles with the exact same generic resume, you lose out to candidates whose top three bullets match the job description immediately.

At the same time, managing five different PDFs on your laptop creates a risky problem: it is way too easy to attach `Resume_Frontend.pdf` to a Backend Systems application by mistake.

**Setu** solves this with **named, described resume links and automated PDF attachment**.

---

## Step 1: Save Each Resume Version with a Clear Description

You can save multiple named resumes either through the [Setu Dashboard](/dashboard) (including uploading local `.pdf` / `.docx` files directly) or by asking Claude/ChatGPT to call `save_link`:

- **`backend`** — *"Backend engineering: Python, FastAPI, PostgreSQL, Redis, distributed queues"*
- **`fullstack`** — *"Full-stack product engineering: Next.js, TypeScript, Node.js, Postgres"*
- **`ai_eng`** — *"AI/LLM engineering: RAG pipelines, FastMCP, evals, Python agents"*

Always give each link a clear `description`. Setu stores that description so your AI assistant never has to guess from vague filenames like `resume_v4_final.pdf`.

---

## Step 2: Let AI Match the Best Resume to the Job Description

When you paste a job posting or ask your assistant to apply to a role, Setu's `list_saved_links` tool returns every resume name along with its description.

- If the job clearly asks for FastAPI and Postgres, the assistant passes `link_name="backend"` to `send_application`.
- If two resumes look equally close, Setu explicitly instructs the assistant to **ask you before sending** rather than guessing silently.

---

## Step 3: Choose Link, PDF Attachment, or Both

Depending on what the recruiter prefers, Setu supports three delivery modes on `send_application` and `send_applications`:

- **`resume_format="both"` (default):** Appends your tracked link in the email body **and** automatically downloads and attaches the clean PDF (`Resume_Your_Name.pdf`) to the Gmail message.
- **`resume_format="pdf_only"`:** Attaches the PDF file without appending a link in the body (with automatic link fallback if a PDF download ever fails).
- **`resume_format="link_only"`:** Includes only the tracked link in the body.

---

## Step 4: Know Which Resume Version Gets More Opens

Because every tracked send records `link_name` alongside `open_count`, you can look at your [Dashboard](/dashboard) or ask your assistant (`get_my_stats`) to see which resume version gets more recruiter engagement—and refine your outreach based on real data.

Get started in minutes with the [Setup Guide](/docs) or read [How to Automate LinkedIn and Naukri Job Applications](/blog/automate-linkedin-naukri-job-applications).
