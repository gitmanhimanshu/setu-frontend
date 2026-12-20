---
title: "Why Your AI Assistant Should Ask Before It Sends an Email"
seoTitle: "AI Email Assistant Approval: Ask Before Sending"
date: "2026-12-21"
description: "Giving an AI assistant a send button is risky. What approval gates protect you, which limits are enforced by code, and how to test safely before real sends."
author: "Himanshu Yadav"
tags: ["Safety", "MCP", "Gmail", "AI Email"]
---

An assistant that can only draft text can embarrass you in a chat window. An assistant that can **send** email can embarrass you in someone else's inbox, and a sent email cannot be recalled. That is why every sensible setup puts a human approval step between the draft and the send.

This post explains where that protection comes from, what is only a request to the model, and what is actually enforced.

---

## Two kinds of protection

Setu uses both, and it is honest about which is which.

**1. Guidance to the model.** Setu's tools tell the assistant to show you every recipient and the full text of each draft, and to get your approval before calling a send tool. This works well in practice. But it is an instruction to a language model, not a lock. A model can misread a prompt, skip a step, or be steered by text inside a web page it just read.

**2. Limits enforced in code.** These hold no matter what the model decides:

- A **cap per batch** of emails.
- A **daily cap** per account: 10 emails on the Free plan and 100 on Pro.
- A **pause between sends** inside a batch.
- **No duplicates:** the same address is never emailed twice.
- **No sending at all** without a resume or portfolio link saved on your profile.

Only emails that Gmail actually accepted count toward the daily cap. A failed send does not use up your allowance.

The first kind makes mistakes unlikely. The second kind makes the worst case small. You want both.

## A narrow permission helps too

Setu asks Google for one permission: **send email on your behalf**. It does not ask to read your inbox, so a confused or manipulated assistant cannot go through your mail. The reasoning is covered in [why send-only Gmail scope matters](/blog/why-send-only-gmail-scope-matters-privacy).

## Add your own rule

You can strengthen the guidance with a standing instruction in your assistant's settings or in the first message of a session:

> Never send an email until I have seen the recipient address and the full text and replied "send". If you are unsure about an address, ask me.

Say it once per session, and repeat it when you switch to a smaller or free model, which tend to follow long instructions less reliably.

## A safe way to test

1. **Send to yourself first.** Use a second address you own as the recipient and read exactly what arrives.
2. **Run a single email, not a batch.** Confirm the subject, the greeting, the signature and the attachment link.
3. **Look at the source of every address.** A good assistant tells you which page published the address. If it cannot, do not send.
4. **Scale slowly.** Go from one, to five, to a batch, over days. Gradual ramp-up also protects your sender reputation, covered in [how to keep cold emails out of spam](/blog/how-to-prevent-cold-emails-going-to-spam-gmail).

## A review checklist before each send

- Is the recipient a real person or role that should receive this?
- Is the company name spelled right, and is it the right company?
- Does the draft say anything that is not true about you?
- Is there a clear way for the recipient to say "no thanks"?
- Is the link to your resume or portfolio the one you intended?

## Where the limits matter most

Approval prompts protect against honest mistakes. Code-level limits protect against everything else: a model looping, a prompt injected by a hostile page, or a tired afternoon of clicking "yes" without reading. If you are comparing tools, ask of each one which of its safeguards are enforced, and which are merely requested.

Follow-ups deserve the same care. See [why same-thread follow-ups work](/blog/same-thread-email-follow-ups-why-they-work) for how to send them without looking automated.
