---
title: "How OAuth Works for Remote MCP Servers (and Why Sign-In Sometimes Fails)"
seoTitle: "Remote MCP Server OAuth Explained"
date: "2026-12-21"
description: "What actually happens when an AI client signs in to a remote MCP server: the 401 challenge, discovery documents, client registration, and fixes for common errors."
author: "Himanshu Yadav"
tags: ["MCP", "OAuth", "Engineering", "Troubleshooting"]
---

You paste a URL into an AI client, a browser opens, you sign in with Google, and the tools appear. Behind that single click is a short conversation between the client and the server. Knowing the steps makes failures much easier to diagnose.

This is how it works for **Setu**, a remote [MCP server that sends email through your Gmail](/email-mcp-server).

---

## The sequence

**1. The client tries the server without a token.** It sends a normal MCP request to `https://api.mimanasa.online/mcp`.

**2. The server answers `401 Unauthorized`.** The response carries a `WWW-Authenticate: Bearer` header. Among other things it names the scopes needed and points to a **resource metadata** URL. A client that sees this knows the server wants OAuth, and where to learn how.

**3. The client reads the discovery documents.** Two well-known JSON documents describe the setup: one for the protected resource (the MCP endpoint) and one for the authorization server (where to register and sign in). They live under `/.well-known/`.

**4. The client registers itself.** Most clients register automatically. They have no pre-agreed client ID with your server, so they ask for one using dynamic client registration.

**5. You sign in.** The client opens a browser to the authorization URL, using a one-time code and a code challenge (PKCE) so a stolen redirect cannot be replayed. You pick your Google account and approve the permissions.

**6. The client exchanges the code for a token.** From then on, every MCP request carries `Authorization: Bearer ...` and the server accepts it.

Setu's sign-in asks for three things: your identity and email address (so it knows which account is yours), and one Gmail permission, **send email on your behalf**. It does not ask to read your mail. See [why send-only scope matters](/blog/why-send-only-gmail-scope-matters-privacy).

## Why a click in the UI sometimes does nothing

In some clients, a server marked `needs_auth` just means "sign-in has not happened yet". Clicking the entry in a menu does not start it. You usually need an explicit command or button, for example `opencode mcp auth setu` in OpenCode, or `/mcp auth setu` in some command-line clients.

## Common errors

**"Invalid or expired authorization transaction."**
The server remembers each sign-in attempt for a short time, about 15 minutes. The error appears when the page you are returning from belongs to an attempt that has expired, was already used, or was replaced by a newer one. Typical causes: an old browser tab, pressing the sign-in command twice, or leaving the Google screen open too long. Close old tabs, start one fresh attempt, and finish it in one go.

**Sign-in hangs on "Starting authorization".**
The client cannot reach the server's discovery documents. The server may be waking up from sleep or briefly down. Wait a minute, check the health URL in your browser, and try again.

**The tools never appear after a successful sign-in.**
Check that the client's server entry uses the right transport name. Some use `streamable-http`, some `streamableHttp`, some just `url`. The [Cline, Roo Code and Continue guide](/blog/connect-cline-roo-code-continue-to-gmail-mcp) lists the spellings.

**The client's built-in OAuth is broken.**
Some clients have had bugs in remote OAuth, for example sending the first request without a token. A bridge sidesteps this.

## The bridge fallback

`mcp-remote` is a small Node.js program that runs the whole sign-in on your machine and presents your client with a plain local server. If your client's own OAuth misbehaves, point it at the bridge instead:

```json
{
  "mcpServers": {
    "setu": {
      "command": "npx",
      "args": ["mcp-remote", "https://api.mimanasa.online/mcp"]
    }
  }
}
```

It needs Node.js, and it works with any client that can start a local command.

## What you can verify yourself

You do not have to trust any of this. Request the MCP URL without a token and you should get a `401` that names the scopes. Request the well-known documents and you can read exactly what the server says it supports. For the design choices behind a server that holds no session state, see [stateless HTTP MCP servers: production lessons](/blog/stateless-http-mcp-servers-production-lessons), and for the basics start with [what MCP is](/blog/what-is-mcp-model-context-protocol-email).
