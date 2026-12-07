import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe,
  MailCheck,
  Play,
  Reply,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { CopyButton, CodeBlock } from "@/components/CodeWindow";
import LiveJobSearch from "@/components/LiveJobSearch";
import PromptBuilder from "@/components/PromptBuilder";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { LIMITS, MCP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "How to Use Setu Efficiently — Complete AI Job Outreach Playbook",
  description:
    "Step-by-step guide to using Setu MCP efficiently: save role-specific resumes once, discover live jobs across 4 free boards, extract verified HR emails automatically, send paced Gmail applications, and follow up on resume opens.",
  path: "/how-to-use",
  keywords: [
    "How to use Setu MCP",
    "Setu AI outreach workflow",
    "Claude Gmail job application prompts",
    "Automated HR email finder and sender",
    "Same-thread Gmail follow up workflow",
  ],
});

const PIPELINE_STEPS = [
  {
    step: "01",
    tool: "search_jobs",
    title: "Find live openings across 4 free boards",
    badge: "Zero External Plugins",
    description:
      "Query Remotive, Arbeitnow, Remote OK, and Hacker News (Who is Hiring) in a single call. Filter by role, location, remote status, or direct contact emails (has_email_only=True).",
    tip: "Start with has_email_only=True to get listings where founders or hiring managers posted a direct email address.",
  },
  {
    step: "02",
    tool: "find_multiple_company_emails / find_company_emails",
    title: "Deep-crawl multiple companies until 5+ HR emails are found",
    badge: "Min 5 Verified Target",
    description:
      "Crawl multiple company domains concurrently with 2-hop discovery (careers, team, contact, Cloudflare-protected emails, JSON-LD, Greenhouse/Lever/Ashby boards, sitemap.xml) and auto-loop until at least 5 MX-verified, uncontacted emails are collected.",
    tip: "Pass `auto_discover_query='Python backend'` to `find_multiple_company_emails` so Setu keeps crawling active hiring companies in waves until it collects 5+ verified contacts in one turn.",
  },
  {
    step: "03",
    tool: "verify_hr_emails",
    title: "Verify MX records & prevent duplicates",
    badge: "Deliverability Guard",
    description:
      "Checks domain MX records to catch hallucinated addresses before sending, and cross-checks every address against your send history (already_contacted) so you never double-email a recruiter.",
    tip: "Never skip verification on guessed addresses — one bounce hurts your Gmail sender reputation.",
  },
  {
    step: "04",
    tool: "send_application / send_applications",
    title: "Review tailored drafts & send with pacing",
    badge: `${LIMITS.perBatch}/batch • ${LIMITS.perDay}/day`,
    description:
      "Setu generates a job-specific email draft matched to your saved resume slot, waits for your explicit approval, then dispatches through your own Gmail with a natural 10s delay between sends.",
    tip: "Attach role-specific resumes (Backend, Frontend, General) via save_resumes so Setu picks the closest resume per JD.",
  },
  {
    step: "05",
    tool: "get_followups_due → send_followup",
    title: "Send smart same-thread follow-ups",
    badge: "3–5x Higher Replies",
    description:
      "Check who is due for a follow-up and reply inside the original Gmail thread (using threadId, In-Reply-To, and References headers) instead of starting a cold new email.",
    tip: "Pair this with the Dashboard resume-open signal: 2+ opens means follow up today while you're top of mind.",
  },
];

const MASTER_PROMPTS = [
  {
    title: "1. One-Time Setup (Run once per account)",
    tag: "Setup",
    summary: "Save your contact details and role-tuned resume links so every future application reuses them automatically.",
    prompt: `Save my sender profile:
Name: [Your Full Name]
Phone: [+91-XXXXXXXXXX]
Portfolio: [https://yourportfolio.com]
GitHub: [https://github.com/yourusername]

And save these resumes:
- backend: [Public Google Drive PDF link] — "Node.js, Python, distributed systems, PostgreSQL"
- frontend: [Public Google Drive PDF link] — "React, Next.js, TypeScript, Tailwind CSS"
- general: [Public Google Drive PDF link] — "Full-stack software engineering"`,
  },
  {
    title: "2. Zero-Plugin Job Hunt & Outreach",
    tag: "Daily Workflow",
    summary: "Search live openings, auto-crawl missing HR emails, verify them, and prepare drafts for approval.",
    prompt: `Use search_jobs to find up to 15 remote backend or full-stack roles matching "TypeScript" or "Python".
For jobs without a direct email, use find_company_emails on their company URL to discover HR/careers contacts.
Run verify_hr_emails on all new contacts, skip anyone already contacted, pick my matching resume, and show me tailored drafts before sending anything.`,
  },
  {
    title: "3. Fast Apply from Screenshot or Job Link",
    tag: "1-Click Apply",
    summary: "Found a hiring post on LinkedIn, X, or Naukri? Paste the link or drop a screenshot.",
    prompt: `Here is a job post [paste URL or attach screenshot].
Extract the company name, role, requirements, and recruiter email (or crawl their careers page if only the site is visible).
Match my best saved resume, show me a crisp 120-word personalized draft first, and send via Setu once I approve.`,
  },
  {
    title: "4. Google Sheets Bulk Batch + Same-Thread Follow-ups",
    tag: "Scale & Follow-up",
    summary: "Load clean leads from a public Google Sheet, or follow up on pending applications in the exact same Gmail thread.",
    prompt: `Check get_followups_due for applications sent 4+ days ago without a reply, and draft short same-thread follow-ups (send_followup).
Also load contacts from my Google Sheet [Public Sheet URL], filter out already_contacted emails, and prepare a batch of 8 verified drafts for my review.`,
  },
];

const EFFICIENCY_RULES = [
  {
    icon: FileCheck2,
    title: "Set Google Drive resumes to Public Viewer",
    body: 'Before saving a resume link, set Drive sharing to "Anyone with the link → Viewer". Setu checks reachability first and rejects locked PDFs so recruiters never hit an access request.',
  },
  {
    icon: ShieldCheck,
    title: "Always verify before dispatching batches",
    body: "Use verify_hr_emails after crawling or pasting HR emails. MX checks + duplicate history filtering keep bounce rates near zero and protect your Gmail deliverability.",
  },
  {
    icon: Sparkles,
    title: "Keep emails short, specific & JD-matched",
    body: "Ask your AI for 90–140 words referencing 1–2 exact stack items from the job description. Short, relevant messages outperform 400-word generic cover letters.",
  },
  {
    icon: Reply,
    title: "Follow up on resume-open signals",
    body: `Check your Dashboard daily. If a recruiter opened your tracked resume link 2+ times, reply right away via send_followup. If unopened after 5 days, try another verified team contact.`,
  },
];

export default function HowToUsePage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "How to Use", path: "/how-to-use" },
  ]);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Use Setu MCP Efficiently for Automated Job Outreach",
    description:
      "Connect Setu MCP to Claude, ChatGPT, or Cursor, save role-specific resumes, discover jobs across free boards, verify HR emails, send paced Gmail applications, and follow up in the same thread.",
    step: PIPELINE_STEPS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.description,
    })),
  };

  return (
    <div className="min-h-screen bg-[var(--plane)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, howToSchema]) }}
      />

      <main className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        {/* Hero Header */}
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--text-secondary)]">
            <Compass size={13} className="text-[var(--accent)]" />
            Complete Efficiency Playbook
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
            How to use Setu{" "}
            <span className="text-[var(--accent)]">efficiently.</span>
          </h1>

          <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
            Go from zero to automated, high-reply job outreach in under 5 minutes.
            Search live openings, extract verified HR emails with zero external plugins,
            send personalized applications directly from your Gmail, and follow up inside
            the exact same thread.
          </p>

          {/* Quick Jump / Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#live-search"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Search live jobs
              <ArrowRight size={14} />
            </a>
            <a
              href="#prompts"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] transition-colors"
            >
              <Terminal size={14} className="text-[var(--accent)]" />
              Prompt builder &amp; guide
            </a>
            <a
              href="#pipeline"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] transition-colors"
            >
              5-step flow
            </a>
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] transition-colors"
            >
              <Play size={13} fill="currentColor" />
              Watch video tutorials
            </Link>
            <Link
              href="/?tour=1"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Replay home arrow tour →
            </Link>
          </div>
        </section>

        {/* Live Job Search Widget */}
        <section id="live-search" className="mt-14 pt-12 border-t border-[var(--border)] scroll-mt-24">
          <LiveJobSearch />
        </section>

        {/* Step 0: Connect Once */}
        <section className="mt-14 pt-12 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Zap size={13} />
            Phase 1 — Connect Once (60 seconds)
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            Add Setu&apos;s hosted MCP URL &amp; grant send-only Gmail access
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            No local Python install or API keys needed. Paste the connector URL below into
            your AI client and complete the Google OAuth popup (uses <code className="px-1.5 py-0.5 rounded bg-[var(--code-bg)] text-xs font-mono">gmail.send</code> only — Setu can never read your inbox).
          </p>

          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Hosted Setu MCP Connector URL
              </span>
              <CopyButton value={MCP_URL} label="Copy URL" />
            </div>
            <code className="block font-mono text-sm text-[var(--text-primary)] break-all">
              {MCP_URL}
            </code>

            <div className="mt-5 grid gap-4 sm:grid-cols-3 text-sm">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-4">
                <p className="font-semibold">Claude (Web / Desktop)</p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Settings → Connectors → Add custom connector → paste URL → Connect &amp; sign in with Google.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-4">
                <p className="font-semibold">ChatGPT (Developer Mode)</p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Settings → Connectors → Advanced → Developer mode → Create → Auth: OAuth → Google login.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-4">
                <p className="font-semibold">Claude Code / Cursor / VS Code</p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Run <code className="font-mono text-[11px]">claude mcp add --transport http setu {MCP_URL}</code> or add to <code className="font-mono text-[11px]">mcp.json</code>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 2: 5-Step End-to-End Free Pipeline */}
        <section id="pipeline" className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Briefcase size={13} />
            Phase 2 — End-to-End Free Pipeline
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            The 5-step workflow (Zero External Plugins Needed)
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            You don&apos;t need Firecrawl or paid job-scraping subscriptions. Setu bundles
            live job discovery, careers-page crawling, MX verification, Gmail delivery, and
            same-thread follow-ups in one place.
          </p>

          <div className="mt-8 space-y-4">
            {PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] font-mono text-xs font-bold">
                      {item.step}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="px-2.5 py-1 rounded-md bg-[var(--code-bg)] text-xs font-mono text-[var(--text-primary)]">
                      {item.tool}
                    </code>
                    <span className="px-2.5 py-1 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[11px] font-medium text-[var(--accent)]">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
                <p className="mt-3 text-xs text-[var(--text-primary)] bg-[var(--surface-2)] rounded-lg px-3 py-2 border border-[var(--border)]">
                  <span className="font-semibold text-[var(--accent)]">Pro tip: </span>
                  {item.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Phase 3: Interactive Prompt Builder + How to Write Good Prompts + Copy-Paste Master Prompts */}
        <section id="prompts" className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Terminal size={13} />
            Phase 3 — How to Write Effective Prompts
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            Write prompts that find 5+ verified contacts &amp; earn replies
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Clear prompts trigger Setu&apos;s discovery, MX verification, and resume-matching
            pipeline automatically — and keep drafts concise (~100 words) before sending.
          </p>

          <div className="mt-8">
            <PromptBuilder />
          </div>

          <h3 className="mt-12 text-lg font-semibold tracking-tight">
            Quick-Copy Prompt Recipes
          </h3>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {MASTER_PROMPTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[var(--shadow-sm)]"
              >
                <div className="p-5 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-[11px] font-semibold">
                      {item.tag}
                    </span>
                    <CopyButton value={item.prompt} label="Copy prompt" />
                  </div>
                  <h3 className="mt-3 font-semibold text-base tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-auto px-5 pb-5">
                  <pre className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-xs font-mono leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]">
                    {item.prompt}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Phase 4: Best Practices for High Reply Rates */}
        <section className="mt-16 pt-12 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <MailCheck size={13} />
            Phase 4 — Deliverability &amp; Reply Rate Habits
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            4 habits that maximize replies &amp; avoid spam
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {EFFICIENCY_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] grid place-items-center">
                    <Icon size={17} />
                  </div>
                  <h3 className="mt-3.5 font-semibold text-base tracking-tight">{rule.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {rule.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Reference Command Card */}
        <section className="mt-14">
          <CodeBlock
            filename="Claude Code quick add"
            lang="bash"
            code={`claude mcp add --transport http setu ${MCP_URL}`}
          />
        </section>

        {/* Bottom Next Steps */}
        <section className="mt-16 rounded-2xl border border-[var(--accent)]/25 bg-gradient-to-br from-[var(--accent-glow)] via-[var(--surface)] to-[var(--surface)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
              <CheckCircle2 size={14} />
              Ready to run your first batch?
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Watch it in action or check all 19 tools
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-xl">
              Watch step-by-step video walkthroughs in Tutorials, inspect every tool parameter in Tool Docs, or monitor resume opens live on your Dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Play size={13} fill="currentColor" />
              Tutorials
            </Link>
            <Link
              href="/docs/tools"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              <BookOpen size={14} />
              All Tools
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              <Globe size={14} />
              Dashboard
            </Link>
          </div>
        </section>

        <p className="mt-8 text-xs text-[var(--text-muted)] text-center">
          Public attribution: Job search powered by Remotive, Arbeitnow, Remote OK, and Hacker News. Published at{" "}
          <Link href="/" className="underline underline-offset-4 hover:text-[var(--text-secondary)]">
            {SITE_URL}
          </Link>
        </p>
      </main>
    </div>
  );
}
