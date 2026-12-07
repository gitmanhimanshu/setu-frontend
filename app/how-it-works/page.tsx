import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Cpu,
  Eye,
  Globe,
  KeyRound,
  Layers,
  MailCheck,
  Play,
  Reply,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";
import LiveAutopilotDemo from "@/components/LiveAutopilotDemo";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { LIMITS, MCP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "How Setu Works — Live Autopilot Demo & Deep Architecture",
  description:
    "Watch Setu discover jobs across 8 free boards, deep-crawl verified HR emails, send personalized Gmail applications with PDF resumes, and follow up in the exact same thread—in real time.",
  path: "/how-it-works",
  keywords: [
    "How Setu works",
    "Live AI job application demo",
    "Gmail MCP architecture",
    "Autopilot cold email outreach",
    "Same-thread Gmail follow up engine",
  ],
});

const ARCHITECTURE_LAYERS = [
  {
    n: "01",
    icon: KeyRound,
    title: "OAuth 2.1 Bridge & Send-Only Gmail Access",
    subtitle: "Stateless MCP + PostgreSQL OAuth KV + gmail.send only",
    points: [
      "You add one hosted Streamable HTTP connector URL (`" + MCP_URL + "`) to Claude, ChatGPT, Cursor, VS Code, or Google Antigravity.",
      "Google signs you in with `openid`, `userinfo.email`, and `gmail.send` — never `gmail.readonly` or `gmail.modify`. Setu physically cannot read your inbox.",
      "FastMCP persists OAuth client registrations and encrypted tokens in PostgreSQL with stateless HTTP (`stateless_http=True`) so reconnects and container restarts never drop your session.",
    ],
  },
  {
    n: "02",
    icon: Search,
    title: "8-Board Built-In Job Discovery (`search_jobs`)",
    subtitle: "TTL-cached free public feeds + stampede protection",
    points: [
      "Queries Remotive, Arbeitnow, Remote OK, Hacker News (Who is Hiring), Jobicy, Himalayas, Working Nomads, and We Work Remotely in parallel.",
      "Protected by per-source `asyncio.Lock` + TTL caching (20–45 mins) and stale-cache fallback so rate limits never block concurrent searches.",
      "Extracts direct published HR/founder emails right out of postings and flags addresses you already emailed (`contacted_emails` vs `new_emails`).",
    ],
  },
  {
    n: "03",
    icon: Globe,
    title: "2-Hop Deep Crawler & Min-5 Loop (`find_multiple_company_emails`)",
    subtitle: "BeautifulSoup + lxml + tldextract + 7 ATS platforms",
    points: [
      "Accepts raw domains, full URLs, or bare company names (auto-resolved via Clearbit Suggest, GitHub Public Orgs API, and DuckDuckGo).",
      "Performs SSRF-safe 2-hop crawling across `/careers`, `/jobs`, `/contact`, `/about`, `/team`, `careers.`/`jobs.` subdomains, `/robots.txt` nested sitemaps, Next.js RSC payloads, SPA JS bundles, and GitHub Org profiles.",
      "Decodes Cloudflare `data-cfemail` XOR obfuscation, `data-user`/`data-domain`, Base64 `atob()`, and JSON-LD, plus reads structured jobs & emails from Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, and BreezyHR.",
      "Keeps looping in 4-company waves until at least 5 MX-verified, uncontacted emails are ready in one turn.",
    ],
  },
  {
    n: "04",
    icon: ShieldCheck,
    title: "MX Guard, Duplicate Guard & Paced Gmail Delivery",
    subtitle: `${LIMITS.perBatch}/batch • ${LIMITS.perDay}/day free • Async non-blocking send`,
    points: [
      "`verify_hr_emails` validates domain DNS MX records and rejects guessed `source_url` citations before any email leaves your account.",
      "Matches your saved role-specific Google Drive / uploaded PDF resumes (`list_saved_links`), checks reachability, attaches the formatted PDF (`Resume_Your_Name.pdf`), and appends a tracked link.",
      "Unless you enable autopilot ('automate it' / allow all), Setu displays every draft first for your approval, then sends through your own Gmail with paced delays.",
    ],
  },
  {
    n: "05",
    icon: Reply,
    title: "No-Pixel Link Signals & Same-Thread Follow-Ups",
    subtitle: "RFC 5322 Message-ID + threadId chaining",
    points: [
      "Every tracked resume link (`/r/{id}`) filters bot/security prefetchers (`SafeLinks`, `Proofpoint`) and counts genuine recruiter opens (`hot`, `warm`, `opened`, `cold`) without spy pixels.",
      "`get_followups_due` groups pending applications per conversation thread and recommends same-day bumps when someone opens your resume 3+ times.",
      "`send_followup` attaches Gmail `threadId`, `In-Reply-To`, and `References` headers so follow-ups land cleanly inside the original email thread.",
    ],
  },
];

export default function HowItWorksPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "How it Works", path: "/how-it-works" },
  ]);

  return (
    <div className="min-h-screen bg-[var(--plane)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <main className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        {/* Hero */}
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--text-secondary)]">
            <Zap size={13} className="text-[var(--accent)]" />
            Interactive Live Autopilot &amp; Architecture
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
            Watch how Setu applies{" "}
            <span className="text-[var(--accent)]">live on autopilot.</span>
          </h1>

          <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
            Toggle <strong className="text-[var(--text-primary)]">Allow All Permissions</strong> below to see
            Setu scan 8 job boards, deep-crawl verified HR emails, attach role-tuned PDFs, and
            dispatch applications directly through your Gmail — plus a complete breakdown of every
            layer underneath.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Read technical breakdown
              <ArrowRight size={14} />
            </a>
            <Link
              href="/how-to-use"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              <Compass size={14} className="text-[var(--accent)]" />
              Prompt builder &amp; playbook
            </Link>
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              <Play size={13} fill="currentColor" />
              Watch video tutorials
            </Link>
          </div>
        </section>

        {/* Interactive Live Autopilot Cockpit */}
        <section className="mt-12">
          <LiveAutopilotDemo />
        </section>

        {/* Detailed Architecture Breakdown */}
        <section
          id="architecture"
          className="mt-20 pt-14 border-t border-[var(--border)] scroll-mt-24"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Layers size={13} />
            Under the Hood
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
            How every stage works end to end
          </h2>
          <p className="mt-3 text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Built with strict security boundaries (`gmail.send` only), SSRF-hardened crawlers,
            and zero required external scraping plugins — while seamlessly teaming up with
            Firecrawl, Exa AI, LinkedIn, and Naukri whenever you want extra reach.
          </p>

          <div className="mt-10 space-y-6">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <article
                  key={layer.n}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/12 text-[var(--accent)] grid place-items-center shrink-0">
                        <Icon size={19} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-semibold text-[var(--accent)]">
                          LAYER {layer.n}
                        </span>
                        <h3 className="text-xl font-semibold tracking-tight">{layer.title}</h3>
                        <p className="mt-0.5 text-xs font-mono text-[var(--text-muted)]">
                          {layer.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {layer.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <MailCheck
                          size={15}
                          className="text-[var(--good-text)] shrink-0 mt-1"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-16 rounded-2xl border border-[var(--accent)]/25 bg-gradient-to-br from-[var(--accent-glow)] via-[var(--surface)] to-[var(--surface)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
              <Cpu size={14} />
              Ready to try it in your own chat?
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Connect Setu in 60 seconds
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-xl">
              Grab the connector URL, search live jobs right from our Playbook, and send your first verified outreach batch today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Get started
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/how-to-use#live-search"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              <Eye size={14} />
              Try live job search
            </Link>
          </div>
        </section>

        <p className="mt-8 text-xs text-[var(--text-muted)] text-center">
          Open-source MCP server by{" "}
          <Link href="/" className="underline underline-offset-4 hover:text-[var(--text-secondary)]">
            {SITE_URL}
          </Link>
        </p>
      </main>
    </div>
  );
}
