import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  FolderCheck,
  Globe,
  MailCheck,
  Play,
  Reply,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { CopyButton } from "@/components/CodeWindow";
import LiveJobSearch from "@/components/LiveJobSearch";
import PromptBuilder from "@/components/PromptBuilder";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { LIMITS, MCP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "How to Use Setu Efficiently — Complete AI Job Outreach Playbook",
  description:
    "Clear step-by-step guide to using Setu MCP efficiently: connect once in 60 seconds, save role-specific resumes, search 8 free job boards, deep-crawl 5+ verified HR emails, send paced Gmail applications, and follow up in the same thread.",
  path: "/how-to-use",
  keywords: [
    "How to use Setu MCP",
    "Setu AI outreach workflow",
    "Claude Gmail job application prompts",
    "Automated HR email finder and sender",
    "Same-thread Gmail follow up workflow",
  ],
});

const JOURNEY_OVERVIEW = [
  {
    num: "1",
    label: "Connect Once",
    href: "#step-1-connect",
    summary: "Paste 1 MCP URL & sign in with Gmail (send-only)",
  },
  {
    num: "2",
    label: "Save Resume",
    href: "#step-2-resume",
    summary: "Store public Google Drive links per role once",
  },
  {
    num: "3",
    label: "Search & Crawl",
    href: "#step-3-pipeline",
    summary: "Find 8-board jobs & 5+ verified HR emails automatically",
  },
  {
    num: "4",
    label: "Prompt & Send",
    href: "#prompts",
    summary: "Use the Prompt Builder, approve drafts & follow up",
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    tool: "search_jobs",
    title: "Search open roles across 8 free job boards",
    badge: "Zero External Plugins",
    description:
      "In a single prompt, Setu scans Remotive, Arbeitnow, Remote OK, Hacker News (Who is Hiring), Jobicy, Himalayas, Working Nomads, and We Work Remotely — returning structured jobs with direct HR/founder emails whenever published.",
    tip: "Ask for `has_email_only=True` if you want postings where hiring managers already listed their direct email.",
  },
  {
    step: "02",
    tool: "find_multiple_company_emails / find_company_emails",
    title: "Deep-crawl multiple companies until 5+ HR emails are ready",
    badge: "Min 5 Verified Target",
    description:
      "When jobs only list a company name or website, Setu deep-crawls `/careers`, `/team`, `/contact`, subdomains, JavaScript bundles, sitemaps, GitHub Orgs, and 7 ATS platforms (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, BreezyHR) — looping automatically until at least 5 verified new emails are found.",
    tip: "Pass `auto_discover_query='Python backend'` so Setu never stops at 1–2 emails.",
  },
  {
    step: "03",
    tool: "verify_hr_emails",
    title: "Verify mail servers & block duplicate emails",
    badge: "Bounce Protection",
    description:
      "Every address is checked against live DNS MX records (catching dead domains or AI guesses) and filtered against your send history (`already_contacted`) so you never email the same recruiter twice.",
    tip: "Never send to unverified addresses — bounces hurt your Gmail inbox placement.",
  },
  {
    step: "04",
    tool: "send_application / send_applications",
    title: "Approve tailored drafts & send from your Gmail",
    badge: `Max ${LIMITS.perBatch}/batch • ${LIMITS.freePerDay}/day Free • ${LIMITS.proPerDay}/day Pro`,
    description:
      "Your AI drafts personalized ~100-word emails using the matching resume slot (`backend`, `frontend`, `general`). You preview and approve first (or enable autopilot), then Setu sends directly from your Gmail with paced delays.",
    tip: "Attach role-tuned resumes in Step 2 so every job gets the closest matching PDF.",
  },
  {
    step: "05",
    tool: "get_followups_due → send_followup",
    title: "Follow up inside the exact same Gmail thread",
    badge: "Higher Reply Rate",
    description:
      "Setu tracks resume-link opens (`hot`, `warm`, `cold`) without spy pixels and replies inside the original Gmail thread (`threadId` + `In-Reply-To`), keeping your initial pitch directly below your follow-up.",
    tip: "Check Dashboard opens: 2+ opens today = follow up right away in the same thread.",
  },
];

const MASTER_PROMPTS = [
  {
    step: "Prompt A",
    title: "One-Time Profile & Resume Setup",
    tag: "Run Once",
    summary: "Saves your links and details so you never have to re-paste them in future chats.",
    prompt: `Call get_my_profile, set my role to job_seeker, and save my profile info:
City: [Your City], Experience: [X years], Notice Period: [30 days], Skills: [Python, TypeScript, Next.js]
LinkedIn: [https://linkedin.com/in/...]
GitHub: [https://github.com/...]

Save these named resumes:
- backend: [Public Google Drive PDF link] — "Python, FastAPI, PostgreSQL, Redis"
- frontend: [Public Google Drive PDF link] — "React, Next.js, TypeScript, Tailwind"
- general: [Public Google Drive PDF link] — "Full-stack software engineering"`,
  },
  {
    step: "Prompt B",
    title: "Auto Job Hunt + Crawl 5+ HR Emails",
    tag: "Daily Outreach",
    summary: "Finds live openings across 8 boards, deep-crawls missing HR emails, verifies MX, and drafts pitches.",
    prompt: `Call get_my_profile and list_saved_links.
Search remote Python/TypeScript openings using search_jobs, then run find_multiple_company_emails(auto_discover_query="Python TypeScript", min_emails=5) until we have at least 5 MX-verified, uncontacted HR emails.
Match my closest resume per role, write crisp 100-word emails citing 1 stack detail from their posting, and show drafts with company & source_url before sending.`,
  },
  {
    step: "Prompt C",
    title: "Quick Apply from Screenshot or Job Link",
    tag: "Single Role",
    summary: "Drop a LinkedIn/X/Naukri screenshot or company URL and apply cleanly in 30 seconds.",
    prompt: `Here is the job post: [paste URL or attach screenshot].
Extract company name, role, and recruiter email (or crawl their domain with find_company_emails).
Run verify_hr_emails, select my best matching saved resume, draft a ~110-word tailored email, and wait for my approval before send_application.`,
  },
  {
    step: "Prompt D",
    title: "Google Sheets Batch + Same-Thread Follow-Ups",
    tag: "Sheets & Follow-up",
    summary: "Load clean leads from a public Google Sheet or send smart thread replies for pending apps.",
    prompt: `First check get_followups_due and draft ~70-word same-thread follow-ups (send_followup) for hot/warm applications opened 2+ times.
Next, import leads from my Google Sheet [Public Sheet URL] via load_recipients_from_sheet(verify_mx=true), filter out already_contacted emails, and show me up to 8 drafts for review before send_applications.`,
  },
];

const EFFICIENCY_RULES = [
  {
    icon: FileCheck2,
    title: "1. Set Google Drive Resumes to 'Anyone with link'",
    body: "Locked Drive PDFs get rejected automatically so recruiters never hit a permission wall. Make sure link sharing is public Viewer, or upload PDFs directly in Dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "2. Always Verify Before Sending Batches",
    body: "Never let an AI guess addresses like hr@company.com from memory. Always run find_company_emails + verify_hr_emails so dead domains don't bounce and hurt Gmail deliverability.",
  },
  {
    icon: Sparkles,
    title: "3. Keep Pitches Short (90–120 Words)",
    body: "Recruiters scan on phones. Reference 1 concrete tech match from their job post + 1 measurable project win + your resume link. Skip long generic paragraphs.",
  },
  {
    icon: Reply,
    title: "4. Follow Up Using Real Open Signals",
    body: "Check your Dashboard: 2+ opens means someone is reviewing or forwarding your resume — send a short same-thread bump immediately. 0 opens after 4–5 days means try another contact.",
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
      "Connect Setu MCP to Claude, ChatGPT, Cursor, or Antigravity, save role-specific resumes, discover jobs across 8 free boards, deep-crawl 5+ verified HR emails, send paced Gmail applications, and follow up in the same thread.",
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
            Step-by-Step Playbook
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
            How to use Setu{" "}
            <span className="text-[var(--accent)]">from start to finish.</span>
          </h1>

          <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
            Follow these <strong>4 clear steps in order</strong>. Setu connects directly inside
            Claude, ChatGPT, Cursor, VS Code, or Antigravity — using your own Gmail (send-only)
            with built-in job search and deep HR email crawling.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Zap size={14} />
              Watch live autopilot demo
            </Link>
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              <Play size={13} fill="currentColor" />
              Video tutorials
            </Link>
            <Link
              href="/?tour=1"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Replay home arrow tour →
            </Link>
          </div>
        </section>

        {/* 4-Step Visual Journey Map (Everything neatly aligned!) */}
        <section className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {JOURNEY_OVERVIEW.map((item) => (
            <a
              key={item.num}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[var(--accent)] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] text-xs font-bold font-mono">
                  0{item.num}
                </span>
                <ArrowRight
                  size={13}
                  className="text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all"
                />
              </div>
              <div className="mt-3">
                <p className="font-semibold text-sm text-[var(--text-primary)]">{item.label}</p>
                <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </a>
          ))}
        </section>

        {/* STEP 1: Connect Once */}
        <section
          id="step-1-connect"
          className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Zap size={13} />
            Step 1 of 4 — Connect Once (60 seconds)
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            Paste one MCP URL into your AI assistant &amp; sign in with Google
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            There is nothing to install locally. Copy the connector URL below, add it in your
            AI app, and authorize <code className="px-1.5 py-0.5 rounded bg-[var(--code-bg)] text-xs font-mono">gmail.send</code> (send-only access — Setu can never read your inbox).
          </p>

          {/* Connector URL Box */}
          <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                Setu Hosted MCP Connector URL
              </span>
              <CopyButton value={MCP_URL} label="Copy URL" />
            </div>
            <code className="block font-mono text-sm text-[var(--text-primary)] break-all bg-[var(--surface-2)] rounded-xl px-3.5 py-2.5 border border-[var(--border)]">
              {MCP_URL}
            </code>

            {/* Aligned 2x2 Client Grid */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2 items-stretch">
              <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--plane)] p-4">
                <div>
                  <p className="font-semibold text-sm">Claude (Web &amp; Desktop)</p>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Open <strong>Settings → Connectors → Add custom connector</strong>, paste the URL above, click <strong>Connect</strong>, and sign in with Google.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--plane)] p-4">
                <div>
                  <p className="font-semibold text-sm">ChatGPT (Plus / Pro)</p>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Enable <strong>Settings → Connectors → Advanced → Developer mode</strong>, click <strong>Create</strong>, paste the URL, set auth to <strong>OAuth</strong>, and sign in.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--plane)] p-4">
                <div>
                  <p className="font-semibold text-sm">Google Antigravity IDE / Cursor / VS Code</p>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Add remote HTTP MCP endpoint <code className="font-mono text-[11px] break-all">{MCP_URL}</code> in your MCP config and complete the OAuth popup.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--plane)] p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm">Claude Code (CLI)</p>
                    <CopyButton
                      value={`claude mcp add --transport http setu ${MCP_URL}`}
                      label="Copy"
                    />
                  </div>
                  <code className="mt-2 block font-mono text-[11px] text-[var(--text-secondary)] break-all bg-[var(--surface-2)] rounded-lg p-2 border border-[var(--border)]">
                    claude mcp add --transport http setu {MCP_URL}
                  </code>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--plane)] p-4">
                <div>
                  <p className="font-semibold text-sm">OpenCode / Codex CLI / Gemini CLI</p>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Add <code className="font-mono text-[11px] break-all">{MCP_URL}</code> as a remote MCP server and sign in with Google. Exact commands for each CLI are in the{" "}
                    <Link href="/docs#install" className="underline underline-offset-2">docs</Link>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STEP 2: Save Resume & Profile Once */}
        <section
          id="step-2-resume"
          className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <FolderCheck size={13} />
            Step 2 of 4 — Save Your Resume &amp; Profile (Run Once)
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            Why saving your resume links first saves huge time
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Before applying anywhere, tell Setu your role and Google Drive resume link(s) once.
            Setu verifies the link is publicly downloadable so recruiters never hit an access denied screen, and remembers your details across every future chat.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3 items-stretch">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">01 / PREPARE</span>
              <h3 className="mt-2 font-semibold text-sm">Make Drive PDF Public</h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                On Google Drive, set sharing to <strong>&ldquo;Anyone with the link → Viewer&rdquo;</strong> — or upload PDFs directly inside your <Link href="/dashboard" className="text-[var(--accent)] underline underline-offset-2">Dashboard</Link>.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">02 / MULTI-RESUME</span>
              <h3 className="mt-2 font-semibold text-sm">Save One Per Role Type</h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                Save named slots like <code className="font-mono">backend</code>, <code className="font-mono">frontend</code>, or <code className="font-mono">general</code> with a 1-line description so AI picks the best PDF per job.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">03 / PROFILE CONTEXT</span>
              <h3 className="mt-2 font-semibold text-sm">Add GitHub &amp; Experience</h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                Store city, notice period, portfolio, and GitHub once (`set_profile_info` + `update_profile`) so every draft automatically feels personal.
              </p>
            </div>
          </div>
        </section>

        {/* STEP 3: How the 5-Stage Pipeline Works */}
        <section
          id="step-3-pipeline"
          className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Briefcase size={13} />
            Step 3 of 4 — How Setu Finds &amp; Applies Automatically
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            The 5-stage outreach flow (Built-In, Zero Extra Plugins)
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            When you ask your assistant to apply, Setu runs these 5 stages behind the scenes —
            and pairs cleanly with Firecrawl, Exa AI, LinkedIn, or Naukri whenever you want extra reach.
          </p>

          <div className="mt-8 space-y-4">
            {PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--border-strong)] transition-colors"
              >
                {/* Clean non-overlapping header row */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] font-mono text-xs font-bold shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight leading-snug">
                        {item.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] text-[var(--text-muted)]">MCP Tool:</span>
                        <code className="px-2 py-0.5 rounded-md bg-[var(--code-bg)] text-[11px] font-mono text-[var(--text-primary)] break-all">
                          {item.tool}
                        </code>
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[11px] font-medium text-[var(--accent)]">
                    {item.badge}
                  </span>
                </div>

                <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-3.5 text-xs text-[var(--text-primary)] bg-[var(--surface-2)] rounded-xl px-3.5 py-2.5 border border-[var(--border)]">
                  <span className="font-semibold text-[var(--accent)]">Why it matters: </span>
                  {item.tip}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STEP 4: Interactive Prompt Builder + Copy-Paste Master Prompts */}
        <section
          id="prompts"
          className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Terminal size={13} />
            Step 4 of 4 — How to Write High-Reply Prompts
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            Build your custom prompt or copy a proven template
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Specific prompts give 3x better results than vague requests. Use the interactive
            builder below to generate a custom prompt, or copy one of the 4 templates right below it.
          </p>

          <div className="mt-8">
            <PromptBuilder />
          </div>

          <h3 className="mt-12 text-lg font-semibold tracking-tight">
            4 Ready-to-Copy Prompt Templates
          </h3>
          <div className="mt-4 grid gap-6 md:grid-cols-2 items-stretch">
            {MASTER_PROMPTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[var(--shadow-sm)]"
              >
                <div className="p-5 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border)] text-[10px] font-mono font-semibold text-[var(--text-muted)]">
                        {item.step}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-[11px] font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <CopyButton value={item.prompt} label="Copy" />
                  </div>
                  <h4 className="mt-3 font-semibold text-base tracking-tight">{item.title}</h4>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-auto px-5 pb-5">
                  <pre className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-xs font-mono leading-relaxed whitespace-pre-wrap break-words text-[var(--text-primary)]">
                    {item.prompt}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BONUS: Live Job Search Directly on Frontend */}
        <section
          id="live-search"
          className="mt-16 pt-12 border-t border-[var(--border)] scroll-mt-24"
        >
          <div className="mb-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Search size={13} />
              Bonus — Try Live Search Right Here
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
              Browse live jobs &amp; grab 1-click apply prompts
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-2xl">
              Normally your AI searches inside chat via <code className="font-mono text-xs">search_jobs</code>, or you can search live openings right here first and copy an instant apply prompt.
            </p>
          </div>
          <LiveJobSearch />
        </section>

        {/* Habits for High Reply Rates */}
        <section className="mt-16 pt-12 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <MailCheck size={13} />
            Best Practices — Maximize Replies &amp; Avoid Spam
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            4 rules every top applicant follows
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 items-stretch">
            {EFFICIENCY_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.title}
                  className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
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

        {/* Bottom Next Steps */}
        <section className="mt-16 rounded-2xl border border-[var(--accent)]/25 bg-gradient-to-br from-[var(--accent-glow)] via-[var(--surface)] to-[var(--surface)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
              <CheckCircle2 size={14} />
              Everything makes sense now?
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Watch the live autopilot demo or explore all 21 tools
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-xl">
              See emails fire live on our interactive How It Works cockpit, watch screen-recorded video tutorials, or check resume opens on your Dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Zap size={13} />
              How it Works (Live)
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
          Public attribution: Job search powered by Remotive, Arbeitnow, Remote OK, Hacker News, Jobicy, Himalayas, Working Nomads &amp; We Work Remotely.{" "}
          <Link href="/" className="underline underline-offset-4 hover:text-[var(--text-secondary)]">
            {SITE_URL}
          </Link>
        </p>
      </main>
    </div>
  );
}
