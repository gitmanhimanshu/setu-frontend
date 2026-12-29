---
title: "How to Publish an MCP Server to the Official MCP Registry"
seoTitle: "Publish an MCP Server to the Official Registry"
date: "2026-12-28"
description: "Publish a hosted MCP server to the official registry: server.json, naming rules, GitHub login, checking the listing and logging out."
author: "Himanshu Yadav"
tags: ["MCP", "MCP Registry", "Tutorial", "MCP Development"]
---

The official MCP Registry is a public list of MCP servers that apps and directories can read from. It stores information about your server, not the code. I published [Setu, my email MCP server](/email-mcp-server), there as `io.github.gitmanhimanshu/setu-email-mcp`, and these are the steps, for a server that is already hosted at a public URL.

The registry is still in preview, and its docs warn that breaking changes or data resets can happen. Keep your `server.json` in your own repository so publishing again is easy.

## 1. Choose the name first

The name proves who owns the listing, so it depends on how you log in.

- **GitHub login:** the name must start with `io.github.your-username/`.
- **Your own domain:** a name such as `com.example/weather` needs proof that you control `example.com`.

GitHub login is quicker because there is nothing to add to a domain.

## 2. Write server.json

This is the shape for a hosted server:

```json
{
  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  "name": "io.github.your-username/your-server",
  "title": "Your Server: What It Does",
  "description": "One clear sentence, 100 characters at most.",
  "version": "1.0.0",
  "websiteUrl": "https://example.com",
  "remotes": [
    {
      "type": "streamable-http",
      "url": "https://api.example.com/mcp"
    }
  ]
}
```

Notes on the fields:

- **`description` is limited to 100 characters.** Longer text fails validation. Spend it on what the server does, not on adjectives.
- **`remotes` is for hosted servers.** If people install yours from npm or PyPI, use `packages` instead. A server can have both.
- **The remote URL must be publicly reachable.** Localhost will not work.
- **`repository` is optional for a hosted server.** Add it if your code is public.

## 3. Log in and publish

Download the `mcp-publisher` tool from the registry's GitHub releases, open a terminal in the folder that holds `server.json`, and run:

```bash
mcp-publisher login github
mcp-publisher publish
```

The login prints a code. Open `github.com/login/device`, enter it and approve. There is also a `validate` command that checks the file without publishing. Run `mcp-publisher --help` to see every command your version has.

## 4. Check the listing

The registry has a public search API, so you can confirm it in a browser:

```
https://registry.modelcontextprotocol.io/v0/servers?search=your-server
```

If your name comes back with the right URL, you are listed.

## 5. Log out

The login leaves a credential on your computer. Once you are done, remove it:

```bash
mcp-publisher logout
```

## What a listing does and does not do

A listing makes your server findable by apps and directories that read the registry. It is not a review, a security badge or a ranking boost. People still decide using your website, your docs and whether the first connection works.

So before you publish, connect to your own server from a clean account. If sign-in fails there, [this OAuth guide](/blog/how-oauth-works-for-remote-mcp-servers) covers the usual causes, and [testing with Inspector and curl](/blog/test-and-debug-mcp-server-inspector-curl) shows how to find the failing step.
