import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CodeBlock } from "@/components/CodeWindow";
import { breadcrumbJsonLd, buildPageMetadata, faqJsonLd } from "@/lib/seo";
import { AUTHOR, CLIENTS, LIMITS, MCP_URL } from "@/lib/site";

const cover = {
  url: "/blog-covers/email-mcp-server.jpg",
  width: 1200,
  height: 675,
  alt: "Setu, an email MCP server for Gmail that works with Claude, ChatGPT and Cursor",
};

export const metadata: Metadata = buildPageMetadata({
  title: "Email MCP Server for Gmail: Claude, ChatGPT, Cursor",
  description:
    "Setu is a free hosted email MCP server. Add one URL to Claude, ChatGPT or Cursor and send email from your own Gmail. Send-only access, no install.",
  path: "/email-mcp-server",
  keywords: ["email MCP server", "Gmail MCP server", "MCP server to send email", "Claude email MCP", "ChatGPT email MCP"],
  image: cover,
});

const faqs = [
  {
    q: "What is an email MCP server?",
    a: "It is a server that gives an AI assistant email tools through the Model Context Protocol (MCP), an open standard. The assistant calls a tool such as send_application, and the server delivers the message through your email account. Setu is an email MCP server for Gmail.",
  },
  {
    q: "Is Setu free?",
    a: `Yes. You can send up to ${LIMITS.freePerDay} emails per day for free, and no payment details are needed.`,
  },
  {
    q: "Can this MCP server read my Gmail inbox?",
    a: "No. Setu asks Google for one Gmail permission, gmail.send. Reading mail needs a different permission that Setu does not request. If you need an assistant that searches or summarises your inbox, Setu is not the right tool.",
  },
  {
    q: "Do I need my own Google Cloud project or an app password?",
    a: "No, not for the hosted server. You add the connector URL and sign in on Google's own page. Setu never sees your password.",
  },
  {
    q: "Does it work with Outlook or other email providers?",
    a: "Not today. Setu sends through Gmail and Google sign-in only. Recipients can be on any email provider.",
  },
  {
    q: "Who built Setu?",
    a: `Setu is built and maintained by ${AUTHOR.name}, a full-stack and GenAI engineer.`,
  },
];

const comparison = [
  ["Send email from your Gmail", "Yes", "Yes"],
  ["Read, search or label your inbox", "No", "Yes"],
  ["Gmail permission needed", "gmail.send only", "Read or modify access"],
  ["Best for", "Applications, outreach, follow-ups", "Inbox triage and summaries"],
];

const hosting = [
  ["Where it runs", "On Setu's server, nothing to install", "On your computer"],
  ["What you set up", "One URL and a Google sign-in", "Usually a config file, plus an app password or your own Google Cloud project"],
  ["Works in web and mobile assistants", "Yes, where custom connectors are supported", "No, only in apps on that computer"],
  ["Email providers", "Gmail", "Often any provider with IMAP and SMTP"],
];

const examples = [
  [
    "Apply to a job",
    "Read this job post, draft an application from my resume, and show it to me before sending.",
    "The assistant writes the email. After you approve it, Setu sends it from your Gmail and attaches your saved resume.",
  ],
  [
    "Email several companies",
    "Find published hiring addresses for these five companies and draft a different email for each.",
    "Setu reads their careers and contact pages, and says so when it finds no address. You review the drafts, then approve the batch.",
  ],
  [
    "Follow up",
    "Who have I not heard back from? Tell me what I sent them, then draft follow-ups.",
    "Setu knows what it sent, but it cannot see replies. Tell the assistant who has answered, and it follows up with the rest in the same thread.",
  ],
];

const capabilities = [
  ["Send one email or a batch", `Up to ${LIMITS.perBatch} recipients per batch within your daily limit, with a gap between sends.`],
  ["Follow up in the same thread", "Follow-ups are sent as replies inside the original Gmail conversation."],
  ["Search jobs", "Eight public job sources, searched from inside your assistant."],
  ["Find published hiring addresses", "Setu reads a company's careers and contact pages and checks that the domain accepts mail."],
  ["Avoid duplicates", "Send history is recorded, so a list can be checked before anything goes out."],
  ["See link opens", "Know when the resume or portfolio link in an email was opened."],
];

export default function EmailMcpServerPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Email MCP Server", path: "/email-mcp-server" },
    ]),
    faqJsonLd(faqs),
  ];

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
        Email MCP server for Gmail
      </h1>
      <p className="mt-5 text-lg text-[var(--text-secondary)] leading-relaxed">
        Setu is a free, hosted email MCP server. Add one URL to Claude, ChatGPT, Cursor or another
        MCP client, sign in with Google, and your assistant can send email from your own Gmail
        account. It cannot read your inbox.
      </p>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        Built by <TextLink href={AUTHOR.path}>{AUTHOR.name}</TextLink>, {AUTHOR.jobTitle}.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] font-medium hover:opacity-90 transition-opacity"
        >
          Connect your assistant <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link
          href="/docs/tools"
          className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] font-medium hover:border-[var(--border-strong)] transition-colors"
        >
          See all tools
        </Link>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cover.url}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        className="mt-12 h-auto w-full rounded-xl border border-[var(--border)]"
      />

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Set up the email MCP server</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-[var(--text-secondary)] leading-relaxed">
          <li>Copy the connector URL below into your assistant&apos;s MCP or connector settings.</li>
          <li>Sign in on Google&apos;s page and allow Setu to send email.</li>
          <li>Ask your assistant to draft an email, review it, then approve the send.</li>
        </ol>
        <div className="mt-5">
          <CodeBlock lang="text" filename="Connector URL" code={MCP_URL} />
        </div>
        <p className="mt-5 text-sm text-[var(--text-secondary)]">With Claude Code, one command is enough:</p>
        <div className="mt-3">
          <CodeBlock lang="bash" code={`claude mcp add --transport http setu ${MCP_URL}`} />
        </div>
        <p className="mt-5 text-sm text-[var(--text-secondary)] leading-relaxed">
          Step-by-step guides:{" "}
          <TextLink href="/blog/how-to-connect-claude-to-gmail-mcp">Claude</TextLink>,{" "}
          <TextLink href="/blog/how-to-connect-chatgpt-to-gmail-mcp">ChatGPT</TextLink>,{" "}
          <TextLink href="/blog/cursor-and-vscode-mcp-gmail-outreach">Cursor and VS Code</TextLink>,{" "}
          <TextLink href="/blog/connect-opencode-to-gmail-mcp-setu">OpenCode</TextLink>.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">What your assistant can do with it</h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          {capabilities.map(([name, body]) => (
            <div key={name} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Examples: what to ask</h2>
        <div className="mt-5 space-y-6">
          {examples.map(([name, prompt, result]) => (
            <div key={name}>
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 border-l-2 border-[var(--accent)] pl-4">&ldquo;{prompt}&rdquo;</p>
              <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">{result}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[var(--text-secondary)] leading-relaxed">
          See it working in the <TextLink href="/tutorials">video tutorials</TextLink>, or read{" "}
          <TextLink href="/blog/job-search-results-with-my-own-email-mcp-server">
            how my own job search went using Setu
          </TextLink>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Send-only or full-inbox: which Gmail MCP server do you need?</h2>
        <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
          Gmail MCP servers fall into two groups. Some can read your whole mailbox. Setu can only send,
          so a mistake or a malicious instruction cannot expose your messages.{" "}
          <TextLink href="/blog/why-send-only-gmail-scope-matters-privacy">Why send-only access matters</TextLink>.
        </p>
        <ComparisonTable head={["Feature", "Setu (send-only)", "Full-inbox servers"]} rows={comparison} />
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Hosted or local email MCP server?</h2>
        <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
          Many open-source email MCP servers run on your own computer. That suits you if you want full
          control or do not use Gmail. A hosted server is quicker to start with.{" "}
          <TextLink href="/blog/remote-vs-local-mcp-server">Remote and local MCP servers compared</TextLink>, or{" "}
          <TextLink href="/blog/how-to-choose-an-email-mcp-server">how to choose an email MCP server</TextLink>.
        </p>
        <ComparisonTable head={["Feature", "Setu (hosted)", "Local servers"]} rows={hosting} />
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Supported MCP clients</h2>
        <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
          Tested with {CLIENTS.filter((c) => c.tested).map((c) => c.name).join(", ")}. Other clients that
          support remote MCP with OAuth, such as{" "}
          {CLIENTS.filter((c) => !c.tested).slice(0, 5).map((c) => c.name).join(", ")}, should work but have
          not each been verified. <TextLink href="/docs">Setup for every client</TextLink>.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Questions about the email MCP server</h2>
        <div className="mt-5 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-1.5 text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--text-secondary)]">
          New to MCP? Read{" "}
          <TextLink href="/blog/what-is-mcp-model-context-protocol-email">what MCP is and how it works for email</TextLink>
          , or more about <TextLink href={AUTHOR.path}>{AUTHOR.name}</TextLink>, who built Setu.
        </p>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Setu is also listed in the official MCP Registry and on{" "}
          <a
            href="https://glama.ai/mcp/connectors/io.github.gitmanhimanshu/setu-email-mcp"
            className="text-[var(--accent)] underline underline-offset-4"
          >
            Glama, as an email MCP connector
          </a>
          .
        </p>
      </section>
    </main>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[var(--accent)] underline underline-offset-4">
      {children}
    </Link>
  );
}

function ComparisonTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-[var(--surface-2)]">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="p-3 font-semibold">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([feature, setu, other]) => (
            <tr key={feature} className="border-t border-[var(--border)]">
              <th scope="row" className="p-3 font-medium">{feature}</th>
              <td className="p-3 text-[var(--text-secondary)]">{setu}</td>
              <td className="p-3 text-[var(--text-secondary)]">{other}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
