import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import DocsLayout from "@/components/DocsLayout";
import { CodeBlock, CopyButton } from "@/components/CodeWindow";
import { buildPageMetadata } from "@/lib/seo";
import { LIMITS, MCP_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Documentation — Connect Claude, ChatGPT, Cursor & VS Code",
  description:
    "Connect Setu MCP to Claude, ChatGPT, Claude Code, OpenCode, Cursor, Codex CLI, Antigravity, VS Code, Windsurf, Cline, Zed, Goose, or Le Chat. One URL, one Google sign-in — zero local install.",
  path: "/docs",
  keywords: [
    "Setu MCP documentation",
    "Claude MCP connector",
    "ChatGPT MCP developer mode",
    "Gmail MCP setup",
  ],
});

export default function Docs() {
  return (
    <DocsLayout>
      <article className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight">Documentation</h1>
        <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
          Setu is a hosted MCP server. There is nothing to install and no config
          file to edit — you add one URL to your assistant and sign in with
          Google.
        </p>

        {/* Install */}
        <section id="install" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Install</h2>
          <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
            Everything starts from one URL. The <Code>/mcp</Code> on the end
            matters — without it the client won&apos;t find the server.
          </p>

          <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Connector URL
              </span>
              <CopyButton value={MCP_URL} />
            </div>
            <code className="block text-sm scroll-x whitespace-nowrap">{MCP_URL}</code>
          </div>

          <H3>Claude</H3>
          <Steps
            items={[
              <>Settings → <B>Connectors</B> → <B>Add custom connector</B></>,
              <>Paste the URL, click <B>Connect</B></>,
              <>Sign in with Google when the popup opens</>,
            ]}
          />

          <H3>ChatGPT</H3>
          <Note>
            Custom connectors require <B>Developer mode</B> and a paid plan
            (Plus, Pro, Team, or Enterprise). They aren&apos;t available on the
            free tier.
          </Note>
          <Steps
            items={[
              <>Settings → Connectors → <B>Advanced</B> → enable <B>Developer mode</B></>,
              <>Settings → Connectors → <B>Create</B></>,
              <>Name it <Code>Setu</Code>, paste the URL, set auth to <B>OAuth</B></>,
              <>Click <B>Create</B> → sign in with Google</>,
            ]}
          />

          <H3>Claude Code</H3>
          <div className="mt-3">
            <CodeBlock
              lang="bash"
              code={`claude mcp add --transport http setu ${MCP_URL}`}
            />
          </div>

          <H3>OpenCode</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Add Setu as a remote server in <Code>opencode.json</Code>. OpenCode
            handles OAuth on its own.
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="opencode.json"
              code={`{
  "mcp": {
    "setu": {
      "type": "remote",
      "url": "${MCP_URL}",
      "enabled": true
    }
  }
}`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            Then run <Code>opencode mcp auth setu</Code> to sign in with Google.
            If your OpenCode version nests servers under{" "}
            <Code>mcp.servers</Code>, put the same entry there.
          </p>

          <H3>Codex CLI</H3>
          <div className="mt-3">
            <CodeBlock
              lang="bash"
              code={`codex mcp add setu --url ${MCP_URL}
codex mcp login setu`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            Or add it by hand to <Code>~/.codex/config.toml</Code>:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="toml"
              filename="config.toml"
              code={`[mcp_servers.setu]
url = "${MCP_URL}"`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            On older Codex versions, OAuth login may also need{" "}
            <Code>experimental_use_rmcp_client = true</Code> at the top of that
            file.
          </p>

          <H3>Gemini CLI</H3>
          <div className="mt-3">
            <CodeBlock
              lang="bash"
              code={`gemini mcp add --transport http setu ${MCP_URL}`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            Start <Code>gemini</Code>, run <Code>/mcp auth setu</Code>, and
            finish the Google sign-in in your browser. Check the connection
            with <Code>/mcp</Code>. To edit by hand, use an{" "}
            <Code>httpUrl</Code> entry under <Code>mcpServers</Code> in{" "}
            <Code>~/.gemini/settings.json</Code>.
          </p>
          <Note>
            Since June 2026, Gemini CLI no longer signs in individual Google
            accounts; it needs a paid Gemini API key. Free users should use
            Antigravity CLI (below) or another client.
          </Note>

          <H3>VS Code</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            VS Code (Copilot agent mode) supports remote MCP servers with OAuth
            natively. Add this to <Code>.vscode/mcp.json</Code> in your
            project, or to your user-level <Code>mcp.json</Code>:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename=".vscode/mcp.json"
              code={`{
  "servers": {
    "setu": { "type": "http", "url": "${MCP_URL}" }
  }
}`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            On first use, a browser opens for Google sign-in — the same flow as
            Claude.
          </p>

          <H3>Windsurf</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Windsurf supports remote MCP servers with OAuth. Add this to{" "}
            <Code>~/.codeium/windsurf/mcp_config.json</Code> (Windows:{" "}
            <Code>%USERPROFILE%\.codeium\windsurf\mcp_config.json</Code>):
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="mcp_config.json"
              code={`{
  "mcpServers": {
    "setu": { "serverUrl": "${MCP_URL}" }
  }
}`}
            />
          </div>

          <H3>Antigravity</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Antigravity&apos;s native OAuth for remote MCP servers is currently
            broken (it sends the initialize request without the bearer token).
            Until that&apos;s fixed, connect through the{" "}
            <Code>mcp-remote</Code> bridge, which handles the Google sign-in
            locally. Settings → Customizations → <B>Open MCP Config</B>:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="mcp_config.json"
              code={`{
  "mcpServers": {
    "setu": {
      "command": "npx",
      "args": ["mcp-remote", "${MCP_URL}"]
    }
  }
}`}
            />
          </div>
          <Note>
            The <Code>mcp-remote</Code> bridge works in any MCP client whose
            built-in OAuth misbehaves — Cursor and Cline included. Requires
            Node.js installed.
          </Note>

          <H3>Cursor</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Add Setu to <Code>~/.cursor/mcp.json</Code> (or the project&apos;s{" "}
            <Code>.cursor/mcp.json</Code>), then approve the Google sign-in when
            Cursor asks.
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="mcp.json"
              code={`{
  "mcpServers": {
    "setu": { "url": "${MCP_URL}" }
  }
}`}
            />
          </div>
          <Note>
            Cursor&apos;s OAuth for remote servers has had bugs in some versions.
            If the sign-in never starts, use the <Code>mcp-remote</Code> bridge
            from the Antigravity section above.
          </Note>

          <H3>Cline, Continue.dev, Roo Code</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Each tool takes the same URL in its own config file.
          </p>
          <p className="mt-4 text-sm font-medium">Cline</p>
          <p className="mt-1 text-sm text-ink-2 leading-relaxed">
            MCP Servers icon → Configure → Configure MCP Servers, then add:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="cline_mcp_settings.json"
              code={`{
  "mcpServers": {
    "setu": {
      "type": "streamableHttp",
      "url": "${MCP_URL}",
      "disabled": false
    }
  }
}`}
            />
          </div>
          <p className="mt-5 text-sm font-medium">Continue.dev</p>
          <p className="mt-1 text-sm text-ink-2 leading-relaxed">
            In <Code>~/.continue/config.yaml</Code> (<Code>mcpServers</Code> is a
            list, and the type is spelled with a hyphen):
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="yaml"
              filename="config.yaml"
              code={`mcpServers:
  - name: Setu
    type: streamable-http
    url: ${MCP_URL}`}
            />
          </div>
          <p className="mt-5 text-sm font-medium">Roo Code</p>
          <p className="mt-1 text-sm text-ink-2 leading-relaxed">
            MCP settings → Edit Global MCP. Roo Code needs the transport type
            written out:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="mcp_settings.json"
              code={`{
  "mcpServers": {
    "setu": { "type": "streamable-http", "url": "${MCP_URL}" }
  }
}`}
            />
          </div>
          <Note>
            We have not run these three against Setu. Whether they start the
            Google sign-in on their own differs by version. If yours does not,
            use the <Code>mcp-remote</Code> bridge from the Antigravity section.
          </Note>

          <H3>Zed</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Open the settings file (<Code>zed: open settings file</Code>) and add
            a remote context server. With no <Code>Authorization</Code> header,
            Zed starts the standard MCP sign-in on its own.
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="json"
              filename="settings.json"
              code={`{
  "context_servers": {
    "setu": { "url": "${MCP_URL}" }
  }
}`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            Check Settings → AI → MCP Servers: a green dot beside{" "}
            <Code>setu</Code> means it is connected.
          </p>

          <H3>Goose</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Run <Code>goose configure</Code>, choose <B>Add Extension</B> →{" "}
            <B>Remote Extension (Streamable HTTP)</B>, name it <Code>Setu</Code>{" "}
            and paste the URL. Or edit <Code>~/.config/goose/config.yaml</Code>:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="yaml"
              filename="config.yaml"
              code={`extensions:
  setu:
    type: streamable_http
    name: Setu
    enabled: true
    uri: ${MCP_URL}
    timeout: 300`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            Goose does not take SSE-only servers; Setu uses Streamable HTTP, so
            it fits. In the desktop app: Extensions → Add custom extension.
          </p>

          <H3>Antigravity CLI (agy)</H3>
          <p className="mt-3 text-ink-2 leading-relaxed">
            Google replaced Gemini CLI with Antigravity CLI. Add Setu as a remote
            HTTP server, then open <Code>/mcp</Code> inside it to check the
            connection:
          </p>
          <div className="mt-3">
            <CodeBlock
              lang="bash"
              code={`agy mcp add --type http setu ${MCP_URL}`}
            />
          </div>
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            By hand, the entry goes in <Code>~/.gemini/config/mcp_config.json</Code>{" "}
            and the address key is <Code>serverUrl</Code> — plain{" "}
            <Code>url</Code> is not read there.
          </p>
          <Note>
            Untested by us. The Antigravity IDE&apos;s own sign-in for remote
            servers is broken (see above), and the CLI may behave the same way.
            If it does, use the <Code>mcp-remote</Code> bridge.
          </Note>

          <H3>Mistral Le Chat</H3>
          <Steps
            items={[
              <>Le Chat → Intelligence → <B>Connectors</B> → <B>Add Connector</B></>,
              <>Open the <B>Custom MCP Connector</B> tab</>,
              <>Name it <Code>Setu</Code> (no spaces or special characters) and paste the URL</>,
              <>Sign in with Google when asked</>,
            ]}
          />
          <p className="mt-3 text-sm text-ink-2 leading-relaxed">
            Adding a connector needs an admin of the Le Chat workspace; on a
            personal account that is you. Mistral has not reviewed Setu.
          </p>
        </section>

        {/* The warning */}
        <section className="mt-14">
          <div className="rounded-xl border border-[var(--border)] border-l-2 border-l-[var(--warning)] bg-[var(--surface)] p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle size={17} className="mt-0.5 shrink-0" style={{ color: "var(--warning)" }} />
              <div>
                <h2 className="font-semibold">
                  Google will call this app unverified
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  You&apos;ll see <em>“Google hasn&apos;t verified this app”</em>.
                  Click <B>Advanced</B> → <B>Go to Setu (unsafe)</B>.
                </p>
                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  “Unsafe” is Google&apos;s wording for “hasn&apos;t finished our
                  review”, not a finding about Setu. The screen after it is the
                  one that actually matters — it lists exactly one permission:{" "}
                  <B>Send email on your behalf</B>. That is the whole of what
                  Setu can do to your account.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Save your resume
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
            Setu appends your resume link to every application, so save it once
            before sending. Ask your assistant:
          </p>
          <div className="mt-4">
            <CodeBlock
              lang="prompt"
              code={`Save my resume link: https://drive.google.com/file/d/…/view`}
            />
          </div>
          <Note>
            Share the file as <B>“Anyone with the link”</B> first. Setu fetches
            the URL to check, and rejects a private link — otherwise HR clicks it,
            sees “Request access”, and you never learn the application went
            nowhere.
          </Note>
        </section>

        {/* Profile & Personalization */}
        <section id="profile" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Personalize your outreach profile
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
            Your assistant writes far more convincing, high-response pitches when it knows who you are, your reason for switching jobs, and your public profiles (LinkedIn and GitHub).
          </p>
          <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
            You can configure your LinkedIn, GitHub, reason for job change, and custom background metadata in the{" "}
            <Link href="/dashboard" className="text-[var(--accent)] hover:underline">
              Dashboard
            </Link>{" "}
            or by asking your assistant directly in chat:
          </p>
          <div className="mt-4">
            <CodeBlock
              lang="prompt"
              code={`Update my profile details:
- LinkedIn: https://linkedin.com/in/username
- GitHub: https://github.com/username
- Reason for job change: Looking for senior backend engineering roles with high agency in fast-moving teams.
- Skills: Go, Python, PostgreSQL, Distributed Systems`}
            />
          </div>
          <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
            These details are returned by <Code>get_my_profile</Code> on every run so the assistant automatically incorporates your background and intent without you having to re-explain it.
          </p>
        </section>

        {/* Usage */}
        <section id="usage" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Using it</h2>
          <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
            Setu doesn&apos;t write anything — your assistant does. Give it the
            context a good application needs and it will do the research itself.
          </p>
          <div className="mt-4">
            <CodeBlock
              lang="prompt"
              code={`Find fintech startups in Bangalore hiring backend engineers.
For each one, find their careers email and draft an
application using my resume. Show me the list and one full
draft before you send anything.`}
            />
          </div>
          <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
            Asking to see a draft first is worth the extra turn. The assistant is
            writing as you, to someone who may decide whether to interview you.
          </p>
        </section>

        {/* Limits */}
        <section id="limits" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Limits</h2>
          <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
            These are enforced by the server, not suggested to the model.
          </p>
          <div className="mt-5 scroll-x rounded-xl border border-[var(--border)]">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--surface-2)]">
                  <Th>Limit</Th>
                  <Th>Value</Th>
                  <Th>Why</Th>
                </tr>
              </thead>
              <tbody>
                <Row
                  cells={[
                    "Per day",
                    `${LIMITS.freePerDay} Free / ${LIMITS.proPerDay} Pro`,
                    "Resets at UTC midnight; staying under Gmail's ~500 ceiling protects your sending reputation",
                  ]}
                />
                <Row
                  cells={[
                    "Per batch",
                    `${LIMITS.perBatch}`,
                    "Small enough that you review as you go",
                  ]}
                />
                <Row
                  cells={[
                    "Delay",
                    `${LIMITS.defaultDelaySeconds}s`,
                    "A burst is a pattern Gmail reads as automation",
                  ]}
                />
                <Row
                  cells={[
                    "Resume",
                    "required",
                    "An application with no resume wastes the contact",
                  ]}
                />
                <Row
                  cells={["Duplicates", "blocked", "Every send is recorded, across sessions"]}
                />
              </tbody>
            </table>
          </div>
        </section>

        {/* Trouble */}
        <section id="trouble" className="mt-14 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Troubleshooting
          </h2>
          <dl className="mt-5 space-y-5">
            <Trouble q="The client can't connect">
              Check the URL ends in <Code>/mcp</Code>. That&apos;s the usual one.
            </Trouble>
            <Trouble q="“Google hasn't verified this app”">
              Expected. Advanced → Go to Setu. See the note above.
            </Trouble>
            <Trouble q="My resume link was rejected">
              It isn&apos;t public. Drive → Share → “Anyone with the link” →
              Viewer.
            </Trouble>
            <Trouble q="It refuses to send">
              Either no resume link is saved, or today&apos;s daily cap ({LIMITS.freePerDay} Free / {LIMITS.proPerDay} Pro) is spent. Ask your assistant to check your profile.
            </Trouble>
            <Trouble q="I want to revoke access">
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noreferrer noopener"
                className="text-[var(--accent)] hover:underline"
              >
                myaccount.google.com/permissions
              </a>{" "}
              → find Setu → remove. Immediate, and you don&apos;t need to ask us.
            </Trouble>
          </dl>
        </section>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link
            href="/docs/tools"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            Tool reference
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/docs/api"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            HTTP API
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </article>
    </DocsLayout>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-8 font-semibold">{children}</h3>;
}

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-3 space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-sm">
          <span className="shrink-0 grid place-items-center w-5 h-5 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-xs font-semibold tabular text-[var(--text-secondary)]">
            {i + 1}
          </span>
          <span className="text-[var(--text-secondary)] pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-secondary)] leading-relaxed">
      {children}
    </p>
  );
}

function Trouble({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-medium text-sm">{q}</dt>
      <dd className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">
        {children}
      </dd>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left font-semibold px-4 py-2.5 border-b border-[var(--border)] whitespace-nowrap">
      {children}
    </th>
  );
}

function Row({ cells }: { cells: string[] }) {
  return (
    <tr className="border-b border-[var(--border)] last:border-0">
      {cells.map((cell, i) => (
        <td
          key={i}
          className={`px-4 py-2.5 align-top ${
            i === 0 ? "font-medium whitespace-nowrap" : "text-[var(--text-secondary)]"
          } ${i === 1 ? "tabular" : ""}`}
        >
          {cell}
        </td>
      ))}
    </tr>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>;
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-[var(--surface-2)] border border-[var(--border)] px-1.5 py-0.5 text-[0.85em] [overflow-wrap:anywhere]">
      {children}
    </code>
  );
}
