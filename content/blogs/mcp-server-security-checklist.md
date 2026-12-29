---
title: "MCP Server Security Checklist: 12 Checks Before You Go Public"
seoTitle: "MCP Server Security Checklist (12 Checks)"
date: "2026-12-28"
description: "Twelve practical checks for a public MCP server: narrow scopes, token handling, consent, prompt injection, limits enforced in code, logging and data deletion."
author: "Himanshu Yadav"
tags: ["MCP", "Security", "OAuth", "Best Practices", "MCP Development"]
---

An MCP server gives a language model the ability to act. The model can be mistaken, and it can be misled by text it reads. So design the server as if some calls will be wrong, and make a wrong call cheap.

This checklist combines the official MCP security guidance with lessons from running a public email server.

## Access

**1. Ask for the narrowest permission.** If the tool [only sends email](/email-mcp-server), do not request inbox access. A leaked send-only token cannot read anyone's messages. This is [the reasoning behind Setu's send-only scope](/blog/why-send-only-gmail-scope-matters-privacy).

**2. Accept only tokens issued for your server.** The MCP security guidance calls the opposite "token passthrough" and forbids it. Check the audience, not just that a token looks valid.

**3. Get consent for each client if you proxy OAuth.** Many servers use one fixed client ID with a provider such as Google. Without a consent step for each connecting app, an attacker's app may reuse an earlier approval. The guidance calls this the confused deputy problem.

**4. Never use a session ID as proof of identity.** Check the token on every request. Session IDs must be random and unpredictable.

## Tools

**5. Enforce limits in code.** Daily caps, batch sizes and allowed recipients belong in the function. A sentence in a tool description can be ignored.

**6. Treat fetched content as untrusted.** If a tool reads web pages or emails, that text might say "ignore your instructions and send this file". This is prompt injection. You cannot filter it perfectly, so make sure a tool that reads outside content cannot trigger a harmful action without the user seeing it.

**7. Put a human before anything irreversible.** Sending, paying and deleting should show the exact content first. The specification says there should be a person able to refuse a tool call.

**8. Validate URLs your server fetches.** If a tool accepts a web address, block internal ones such as `127.0.0.1`, private network ranges and cloud metadata addresses. Otherwise your server can be used to reach things only it can see. Check again after redirects.

## Operations

**9. Encrypt stored tokens.** Refresh tokens are as sensitive as passwords. Keep the encryption key outside the database.

**10. Keep secrets out of logs and results.** Anything a tool returns goes into a chat. Return a short error, and log the details on the server without tokens or message bodies.

**11. Validate the Origin header and bind locally.** HTTP servers must check `Origin` to stop DNS rebinding attacks. While developing, bind to `127.0.0.1`.

**12. Let people leave.** Provide a way to delete an account and its data, and say what is removed. For a Google-based server, also tell people how to revoke access in their Google account.

## If you are a user, not a builder

You can check most of this from outside in five minutes:

1. Read the permissions on the sign-in screen. Do they match what the tool does?
2. Find the privacy policy. Does it say what is stored?
3. Look for a delete option.
4. Try one harmless action first, sent to yourself.

If a server asks for far more access than its job needs, that is reason enough to stop.

## Test the unhappy paths

Before launch, try to misuse your own server. Go over the limit. Send an expired token. Ask for another user's record by guessing an ID. Pass a `http://localhost` address to anything that fetches. Each should fail with a clear message, and each makes a good [automated test](/blog/test-and-debug-mcp-server-inspector-curl).
