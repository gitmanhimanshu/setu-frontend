---
title: "MCP Server Connected but Tools Not Showing? 8 Fixes to Try"
seoTitle: "MCP Tools Not Showing? 8 Fixes to Try"
date: "2026-12-28"
description: "Your MCP server says connected but the AI cannot see or use its tools. Work through eight fixes for Claude, ChatGPT, Cursor and other MCP apps, easiest first."
author: "Himanshu Yadav"
tags: ["MCP", "Troubleshooting", "Claude", "ChatGPT", "Cursor"]
---

You added an MCP server, it looks connected, and the assistant still says it cannot do the thing. The cause is usually small. Try these in order. The first three solve most cases.

## 1. Start a new chat

Many apps load the tool list when a conversation begins. A chat that was open before you added the server may never see it. Start a new one and ask: "Which tools do you have from Setu?" Use your server's name.

## 2. Check that the tools are switched on

Being connected and being enabled are often separate settings. Look for a tools or connectors menu near the message box, and check that the server and its individual tools are on for this chat. In work accounts, an administrator may control this.

## 3. Name the server in your request

If several servers are connected, the model may pick another or answer from memory. Be direct: "Use Setu to show my profile." If that works, the connection is fine and only the choice of tool was wrong.

## 4. Wait a minute and try again

Servers on free hosting go to sleep. The first request can take about a minute, and the app may give up before then. Wait, then reconnect once. Connecting repeatedly within a few seconds does not help.

## 5. Check the URL and the transport

- The address usually ends in `/mcp`. The domain alone often fails.
- Use `https://` for hosted servers.
- If the app asks for a type, choose HTTP or Streamable HTTP. SSE is the older one.

## 6. Check the config file

For apps that use a JSON file:

- Look for a missing comma or an extra one. One mistake can disable every server in the file.
- Confirm that it is the right file. Many editors have one for the project and one for the user.
- Restart the app fully after saving. Closing the window may not be enough.

The key names also differ between apps, so a block copied from a guide for another editor may be ignored without any message. There are separate guides for [Cursor and VS Code](/blog/cursor-and-vscode-mcp-gmail-outreach), [Zed](/blog/connect-zed-to-gmail-mcp-server), [OpenCode](/blog/connect-opencode-to-gmail-mcp-setu) and [Cline, Roo Code and Continue](/blog/connect-cline-roo-code-continue-to-gmail-mcp).

## 7. Sign in again

An expired sign-in can look like missing tools. Disconnect the server, connect it again and complete the sign-in in the browser. Approve every permission the tool needs. If you untick one on the Google screen, the connection may succeed and the tool will still fail later.

If sign-in itself keeps failing, see [how OAuth works for remote MCP servers](/blog/how-oauth-works-for-remote-mcp-servers).

## 8. Reduce the number of tools

Some apps limit how many tools they load, and models choose less accurately from a very long list. Turn off servers you are not using and test again.

## Still stuck? Find out whose problem it is

Try the same server in a second app.

- **Works there:** the problem is in the first app's settings.
- **Fails in both:** the problem is the server or your account. If you run the server, [test each layer with Inspector and curl](/blog/test-and-debug-mcp-server-inspector-curl).

When you ask for help, include the app name and version, the exact error text and what you had already tried. Remove tokens and email addresses from screenshots first.
