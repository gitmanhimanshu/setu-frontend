---
title: "Gmail Sending Limits and Safe Outreach Volume: How Many Cold Emails Per Day?"
seoTitle: "Gmail Sending Limits: Safe Cold Email Volume"
date: "2026-12-21"
description: "Gmail's daily sending limits are a ceiling, not a target. How many outreach emails are safe per day, how to ramp up, and what protects your sender reputation."
author: "Himanshu Yadav"
tags: ["Gmail", "Deliverability", "Cold Email", "Limits"]
---

Everyone asks the same question: "How many emails can I send from Gmail per day?" The honest answer has two parts. There is the number Google allows, and there is the number your sender reputation can survive. They are not close.

---

## Google's limit is a ceiling

Google publishes daily sending limits for personal Gmail accounts and for Google Workspace accounts. As a rough guide, personal accounts are limited to a few hundred emails a day, and Workspace accounts to a few thousand. Google changes these numbers and counts them differently for different actions, so check Google's own help page for the current figures rather than trusting a blog post, including this one.

What matters more: **being allowed to send is not the same as being safe to send.** An account can stay under the limit and still be flagged, throttled or sent to spam folders if its mail looks like bulk outreach.

## What actually drives deliverability

Mailbox providers judge a sender on behavior over time:

- **Bounce rate.** Emails to addresses that do not exist are the loudest negative signal. Keep bounces very low by checking that a domain can receive mail before you send. See [MX verification](/blog/mx-record-email-verification-prevent-bounces).
- **Spam complaints.** Even a small share of recipients marking you as spam hurts quickly.
- **Replies.** Real replies are a strong positive signal. Short, relevant, personal emails get them.
- **Sudden changes.** An account that sends three emails a day and then 300 looks like a compromised or abusive account.
- **Repeated content.** Identical text sent to many people is easy to detect.
- **Authentication.** A custom domain should have SPF, DKIM and DMARC set up correctly.

## A sensible ramp-up

If you are starting from low volume, do not jump to your ceiling. A cautious schedule looks like this:

| Week | Emails per day | Focus |
|---|---|---|
| 1 | 3 to 5 | Hand-checked, highly relevant targets |
| 2 | 5 to 10 | Watch bounces and replies |
| 3 | 10 to 20 | Only if bounces are near zero |
| 4+ | Steady, based on results | Stop increasing when replies drop |

Treat these as starting points, not rules. If replies fall or bounces rise, slow down.

## Quality beats quantity

Ten emails to the right people, each with a real reason to read, usually beat a hundred generic ones. Research one specific detail per company. Keep each email short. Use the person's actual context, not a mail-merge field. For structure ideas, see [templates that actually get replies](/blog/cold-email-templates-that-actually-get-replies) and [the top mistakes in cold emailing](/blog/top-mistakes-to-avoid-in-cold-emailing).

## How Setu's limits fit in

Setu adds its own limits on top of Gmail's, to keep your account's reputation healthy:

- **A cap per batch** of emails.
- **A pause between sends** inside a batch.
- **A daily cap:** 10 on the Free plan, 100 on Pro.
- **No second email to the same address.**

Only emails that Gmail actually accepted count toward the daily cap. A failed send does not use up the allowance. The daily cap resets at midnight UTC.

These limits are deliberately far below Google's ceiling. They are there because a reputation takes weeks to build and one bad week to damage.

## Practical habits

- **Verify first.** Send only to addresses that were published on a real page, with the source noted.
- **Stagger across the day** instead of sending a burst.
- **Follow up once, in the same thread,** instead of sending a fresh cold email. See [same-thread follow-ups](/blog/same-thread-email-follow-ups-why-they-work).
- **Honour every opt-out** immediately and permanently.
- **Watch your inbox for bounce notices** and remove those addresses.
- **Review each draft** before it goes, as discussed in [why your assistant should ask before it sends](/blog/ai-assistant-should-ask-before-sending-email).

## The short answer

For a new or low-volume account, start with a handful a day and grow slowly. For a mature account with good replies, the number you can sustain is whatever keeps bounces and complaints near zero. It is almost never the number Google lists as the limit.
