---
title: "Free Hosting for an MCP Server: Render vs Oracle Always Free"
seoTitle: "Free MCP Server Hosting: Render vs Oracle"
date: "2026-12-28"
description: "Where to host an MCP server for free. Compare Render's free web service with Oracle Always Free on sleep time, memory, setup work and what each is good for."
author: "Himanshu Yadav"
tags: ["MCP", "Hosting", "MCP Development", "Comparison"]
---

A remote MCP server needs a public HTTPS address and a process that stays up. You can get both without paying, with limits. I use both of the options below for my own projects, so this covers what the pricing pages do not stress.

Limits change. The figures here come from each provider's documentation in December 2026, so check them before you decide.

## Side by side

| | Render free web service | Oracle Always Free |
| --- | --- | --- |
| Type | Managed app hosting | A virtual machine you run |
| Sleeps when idle | Yes, after 15 minutes | No |
| Wake-up time | About a minute | None |
| Monthly limit | 750 instance hours per workspace | Always Free resource limits |
| Memory | Small, fixed | 1 GB on the micro; up to 12 GB in total on ARM |
| HTTPS | Included | You set it up |
| Deploy | Push to GitHub | You script it |
| Getting it | Immediate | ARM is often out of capacity |

## Render: easiest to start

Connect a GitHub repository, set the start command, add environment variables, and you have an HTTPS URL.

The catch is sleep. After 15 minutes without traffic the service stops, and the next request waits about a minute. For an MCP server that matters more than for a website. An AI app may give up on the first connection, and the user sees "could not connect" although nothing is broken. Trying again a minute later usually works.

The disk is also temporary. Files are lost on every restart, deploy or sleep. If you keep sign-in data in a local file, everyone is signed out each time. Use an external database instead, as described in [stateless HTTP and persistent tokens](/blog/stateless-http-mcp-servers-production-lessons).

## Oracle: more power, more work

Oracle's Always Free tier gives you real virtual machines:

- **Micro (AMD):** up to two machines, each with 1 GB of memory and a small share of a CPU.
- **ARM (A1):** the equivalent of 2 CPUs and 12 GB in total, on one machine or split across two.

It does not sleep, but you do everything else: the web server, HTTPS certificates, the firewall, updates and restarts.

Two things to know first:

1. **ARM capacity is often full.** Creating one can fail with "Out of host capacity" for a long time. Mine has been retrying for days, so do not plan a launch around it.
2. **Idle machines can be reclaimed.** Oracle may take back a machine that stays under 20% CPU and network use for seven days, measured by its own rules. Keep backups, and keep your setup in a script.

## Is 1 GB enough?

For a Python server that mostly calls other APIs, usually yes. It gets tight when a tool loads large files or opens a browser. Limit how much runs at the same time, and keep the database elsewhere.

## Which should you pick?

- **Trying an idea or showing a demo:** Render.
- **A small server people use daily, and you know basic Linux:** Oracle micro.
- **People depend on it for work:** pay for a small server. A few dollars a month buys no sleep and no surprises.

## Before you share the URL

Open it from a different network, check that sign-in works from a clean account, and restart the server once to see whether people stay signed in. The [testing guide](/blog/test-and-debug-mcp-server-inspector-curl) has the exact commands. Then you can [publish it to the MCP registry](/blog/publish-mcp-server-to-official-registry).
