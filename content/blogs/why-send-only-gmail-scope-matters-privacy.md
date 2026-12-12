---
title: "Why Send-Only Gmail Access (gmail.send) Matters for AI Email Security"
seoTitle: "Why gmail.send (Send-Only) Access Matters"
date: "2026-12-03"
description: "Most AI email extensions ask to read your entire Gmail inbox. Learn the security difference between gmail.send and gmail.readonly, and why Setu enforces send-only access by design."
author: "Setu Team"
tags: ["Security", "Privacy", "Gmail", "OAuth"]
---

If you look closely at the Google OAuth consent screen for most AI email tools, you will notice a scary permission: **"Read, compose, send, and permanently delete all your email from Gmail."**

Giving any third-party AI app full read access (`gmail.readonly` or `gmail.modify`) means your bank OTPs, salary slips, personal conversations, password reset links, and private recruiter offers are all technically accessible to that server.

When we designed **Setu**, we made a strict architectural rule: **Setu must never be able to read your inbox.**

---

## Policy Promise vs. Permission Boundary

There is a massive difference between a privacy policy saying *"we promise not to read your emails"* and Google's OAuth layer **physically blocking** the server from reading anything.

Setu requests exactly three OAuth scopes:

- `openid` — standard sign-in identifier
- `userinfo.email` — identifies which Gmail account is sending
- `https://www.googleapis.com/auth/gmail.send` — send-only permission

We **never** request `gmail.readonly`, `gmail.compose`, or `gmail.modify`. Even if someone had a valid Setu token, Google's API refuses any `messages.list` or `messages.get` request with an immediate permission error.

---

## What Happens to Your Passwords and Tokens?

- **No passwords:** Login happens exclusively on Google's official OAuth screen.
- **No stored refresh tokens:** Setu's OAuth proxy issues a short-lived access token per request—nothing sits waiting in a database to be leaked.
- **No stored email bodies:** Setu records only metadata needed for duplicate prevention, open signals, and thread follow-ups (recipient, company, subject, timestamp, and thread ID)—never the body text of what you wrote.

---

## Where Do Replies Go?

Because Setu sends directly through your own Gmail account:

1. Every outgoing email appears in your normal **Gmail Sent** folder.
2. Every recruiter or client reply lands directly in **your Gmail Inbox**.
3. You stay 100% in control—and can revoke Setu's access anytime in one click at `myaccount.google.com/permissions`.

Read our full [Privacy Policy](/privacy) or inspect the open-source code on [GitHub](https://github.com/gitmanhimanshu/Email_automation) to verify every line yourself.
