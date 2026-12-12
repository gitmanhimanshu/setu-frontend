---
title: "Resume as a PDF Attachment or a Link? What to Send in a Job Application Email"
seoTitle: "Resume: PDF Attachment or Link in an Email?"
date: "2026-12-04"
description: "Should you attach your resume to a job application email, paste a link, or do both? The trade-offs, the failure cases, and a simple rule to follow."
author: "Himanshu Yadav"
tags: ["Resume", "Job Application Email", "Gmail"]
---

You have written a good application email. Now you have to get your resume to the reader. There are three ways to do it, and each has a failure mode that is easy to miss.

## Option 1: Attach a PDF

This is the default, and it is usually the right one.

**Why it works**
- The reader opens it in one click, with no sign-in and no loading.
- The formatting is fixed. Your resume looks the same on every device.
- It is saved with the email, so it can be forwarded to a hiring manager or stored in an applicant tracking system (ATS).

**Where it fails**
- **File size.** Keep it under about 1 MB. Large attachments may be slow or blocked.
- **File type.** Use PDF. A Word file can render differently on someone else's computer.
- **Bad naming.** `Resume_Asha_Verma.pdf` is clear. `Document1 (3).pdf` looks careless.
- **Spam filters.** An email with an attachment from an unknown sender is more likely to be scrutinised, particularly if the message is very short or very long.

## Option 2: Link to a hosted resume

A link to Google Drive, Dropbox, or your own website.

**Why it works**
- You can update the resume after sending, and everyone sees the latest version.
- It keeps the email light and avoids attachment filters.
- If the link goes through a tracker, you can learn whether it was opened.

**Where it fails**
- **Permissions.** This is the biggest problem. If a Google Drive link is set to "Restricted", the recruiter sees a "Request access" page, and most will simply close the tab. Always test the link in a private window.
- **Link rot.** If you rename or delete the file, the link breaks.
- **Extra friction.** Some recruiters will not click a link from someone they do not know.
- **Corporate security.** Some company networks block Drive or Dropbox links.

## Option 3: Both

Attach the PDF **and** include a link in the body, for example to your portfolio or an updated version.

**Why it works**
- The PDF guarantees that the resume is available.
- The link covers the case where the attachment is stripped, and gives you an open signal.

**Where it fails**
- It can look cluttered if the link is not clearly labelled.
- You now have two things that must stay consistent. If the PDF and the linked version differ, you look disorganised.

## A simple rule

| Situation | Send |
|---|---|
| Applying to a specific posted role | PDF attachment |
| The employer's instructions say "link only" or "no attachments" | Link |
| You have a portfolio, GitHub or case studies | PDF attachment **and** a labelled link |
| You want to know when it has been opened | Link, or both |
| Sending to a large company with an ATS | PDF attachment |

When in doubt, attach the PDF and add one clearly labelled link: `Portfolio: yoursite.com`.

## Checklist before you press send

1. Open the PDF yourself and check that it is the current version and not a draft.
2. Check that the file name contains your name.
3. If you include a Drive or Dropbox link, open it in a private window to confirm it works without signing in.
4. Mention the attachment in the text: "I have attached my resume."
5. Send a test to yourself and open it on your phone, because many recruiters read on mobile.

## How Setu handles this

[Setu](/docs/tools) lets you choose per send. With `resume_format="both"`, the default, your resume link is added to the email body and the PDF is attached. With `link_only` it adds only the link, and with `pdf_only` it attaches only the file. It also checks your link before sending: if your saved link redirects to a sign-in page, it is rejected, so a recruiter does not hit a "Request access" wall.

If you keep more than one resume, for example one for backend roles and one for data roles, you can save them as named links and choose the right one for each email. We cover that in [How to Manage Multiple Tailored Resumes](/blog/how-to-manage-multiple-resumes-with-ai).

Whichever route you choose, the goal is the same: make it effortless for the reader to see your resume. Every extra click costs you a few readers.
