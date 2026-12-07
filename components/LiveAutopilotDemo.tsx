"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Eye,
  FileText,
  Flame,
  Globe,
  Loader2,
  Mail,
  Pause,
  Play,
  Reply,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

type TrackPreset = "backend" | "fullstack" | "ai";

interface DispatchTarget {
  company: string;
  domain: string;
  email: string;
  role: string;
  source: string;
  resumeSlot: string;
  subject: string;
  snippet: string;
  threadId: string;
  opens: number;
}

const PRESETS: Record<
  TrackPreset,
  {
    label: string;
    prompt: string;
    targets: DispatchTarget[];
  }
> = {
  backend: {
    label: "Python / Go Backend",
    prompt:
      "Autopilot ON: Find remote Python/Go backend roles, crawl until 5+ verified HR emails are ready, match my backend resume, and send applications immediately.",
    targets: [
      {
        company: "PostHog",
        domain: "posthog.com",
        email: "hey@posthog.com",
        role: "Backend Engineer (Python/ClickHouse)",
        source: "HN Who is Hiring + GitHub Org",
        resumeSlot: "backend",
        subject: "Backend Engineer (Python/ClickHouse) — Himanshu Yadav",
        snippet:
          "Cut API p95 latency by 45% using Python asyncio workers & PostgreSQL; excited about PostHog's event pipeline...",
        threadId: "th_90a41f",
        opens: 4,
      },
      {
        company: "Razorpay",
        domain: "razorpay.com",
        email: "careers@razorpay.com",
        role: "Senior Backend Engineer (Payments)",
        source: "Deep Crawl (/careers + Greenhouse)",
        resumeSlot: "backend",
        subject: "Application: Senior Backend Engineer — Distributed Payments",
        snippet:
          "Built idempotent webhook processors handling 10k req/min with Redis & Postgres...",
        threadId: "th_90a42b",
        opens: 2,
      },
      {
        company: "Linear",
        domain: "linear.app",
        email: "jobs@linear.app",
        role: "Sync Engine Engineer",
        source: "Remotive + Deep Crawl",
        resumeSlot: "backend",
        subject: "Sync Engine Engineer — Real-time GraphQL & Workers",
        snippet:
          "Built low-latency sync engines and PostgreSQL indexing pipelines; huge fan of Linear's speed...",
        threadId: "th_90a43c",
        opens: 3,
      },
      {
        company: "Dub.co",
        domain: "dub.co",
        email: "founders@dub.co",
        role: "Founding Infrastructure Engineer",
        source: "Working Nomads + Cloudflare Decode",
        resumeSlot: "backend",
        subject: "Founding Infra Engineer — Analytics & Edge Routing",
        snippet:
          "Shipped edge redirect telemetry tracking with ClickHouse & TypeScript/Python backends...",
        threadId: "th_90a44d",
        opens: 5,
      },
      {
        company: "Supabase",
        domain: "supabase.com",
        email: "hiring@supabase.com",
        role: "Postgres Platform Engineer",
        source: "Ashby Board + /team Crawl",
        resumeSlot: "backend",
        subject: "Postgres Platform Engineer — Connection Pooling & Auth",
        snippet:
          "Maintained high-throughput Postgres clusters and multi-tenant OAuth token stores...",
        threadId: "th_90a45e",
        opens: 1,
      },
    ],
  },
  fullstack: {
    label: "Next.js / TypeScript",
    prompt:
      "Autopilot ON: Search Next.js & TypeScript openings across 8 boards, deep-crawl 5+ verified contacts, attach fullstack PDF resume, and fire paced applications.",
    targets: [
      {
        company: "Vercel",
        domain: "vercel.com",
        email: "talent@vercel.com",
        role: "Product Engineer (Next.js App Router)",
        source: "Remote OK + SPA JS Bundle",
        resumeSlot: "fullstack",
        subject: "Product Engineer (Next.js) — Shipped Streaming SSR Platforms",
        snippet:
          "Built Next.js 15 App Router apps with edge caching, Tailwind, and TypeScript...",
        threadId: "th_71c21a",
        opens: 3,
      },
      {
        company: "Cal.com",
        domain: "cal.com",
        email: "jobs@cal.com",
        role: "Full-Stack TypeScript Engineer",
        source: "HN Who is Hiring (Direct Email)",
        resumeSlot: "fullstack",
        subject: "Full-Stack TypeScript Engineer — Cal.com Scheduling Core",
        snippet:
          "Contributed to open-source TypeScript monorepos and Next.js + Prisma scheduling workflows...",
        threadId: "th_71c22b",
        opens: 4,
      },
      {
        company: "Resend",
        domain: "resend.com",
        email: "careers@resend.com",
        role: "Developer Experience Engineer",
        source: "Himalayas + Lever Board",
        resumeSlot: "fullstack",
        subject: "DX Engineer — Email SDKs, React Email & Webhooks",
        snippet:
          "Built developer-first Gmail MCP tools and clean React documentation workflows...",
        threadId: "th_71c23c",
        opens: 2,
      },
      {
        company: "Raycast",
        domain: "raycast.com",
        email: "team@raycast.com",
        role: "TypeScript / React Desktop Engineer",
        source: "Arbeitnow + /about Crawl",
        resumeSlot: "fullstack",
        subject: "TypeScript Engineer — Fast Keyboard-First Command Palettes",
        snippet:
          "Crafted Cmd+K search interfaces and React state architectures with sub-16ms interactions...",
        threadId: "th_71c24d",
        opens: 1,
      },
      {
        company: "Peerlist",
        domain: "peerlist.io",
        email: "hr@peerlist.io",
        role: "Frontend / Next.js Engineer",
        source: "We Work Remotely + /contact",
        resumeSlot: "fullstack",
        subject: "Frontend Engineer (Next.js / Tailwind) — Himanshu Yadav",
        snippet:
          "Designed interactive career portfolios, SEO blogs, and TypeScript dashboards...",
        threadId: "th_71c25e",
        opens: 3,
      },
    ],
  },
  ai: {
    label: "AI / Agents Engineer",
    prompt:
      "Autopilot ON: Find AI & MCP engineering openings, gather 5+ verified founder/HR contacts, pick my AI resume, and send personalized pitches automatically.",
    targets: [
      {
        company: "Anthropic Partner",
        domain: "agentops.ai",
        email: "founders@agentops.ai",
        role: "MCP & Agents Infrastructure Engineer",
        source: "HN Who is Hiring",
        resumeSlot: "ai",
        subject: "MCP & Agents Infra Engineer — Built Production FastMCP Servers",
        snippet:
          "Shipped stateless Streamable HTTP MCP servers with OAuth 2.1, crawling, and observability...",
        threadId: "th_88f10a",
        opens: 5,
      },
      {
        company: "Langfuse",
        domain: "langfuse.com",
        email: "jobs@langfuse.com",
        role: "Founding AI Product Engineer",
        source: "Jobicy + GitHub Org",
        resumeSlot: "ai",
        subject: "Founding AI Engineer — LLM Tracing & Tool-Use Evaluations",
        snippet:
          "Built deterministic schemas and telemetry pipelines for multi-step AI agent workflows...",
        threadId: "th_88f11b",
        opens: 3,
      },
      {
        company: "Browserbase",
        domain: "browserbase.com",
        email: "talent@browserbase.com",
        role: "AI Automation Systems Engineer",
        source: "Remotive + Ashby ATS",
        resumeSlot: "ai",
        subject: "AI Systems Engineer — Resilient Web Extraction & Agent Loops",
        snippet:
          "Engineered 2-hop SSRF-safe crawlers decoding SPAs, JSON-LD, and ATS feeds cleanly...",
        threadId: "th_88f12c",
        opens: 2,
      },
      {
        company: "Composio",
        domain: "composio.dev",
        email: "careers@composio.dev",
        role: "AI Tool Integrations Engineer",
        source: "Clearbit Lookup + /careers",
        resumeSlot: "ai",
        subject: "Tool Integrations Engineer — Gmail OAuth & Multi-Client MCP",
        snippet:
          "Built OAuth-backed MCP tools compatible with Claude, ChatGPT, Cursor & Gemini...",
        threadId: "th_88f13d",
        opens: 4,
      },
      {
        company: "Fireworks AI",
        domain: "fireworks.ai",
        email: "recruiting@fireworks.ai",
        role: "Applied AI Systems Engineer",
        source: "Greenhouse + /contact",
        resumeSlot: "ai",
        subject: "Applied AI Systems Engineer — High-Throughput Inference Pipelines",
        snippet:
          "Optimized concurrent async pipelines with TTL caching and sub-second function calling...",
        threadId: "th_88f14e",
        opens: 2,
      },
    ],
  },
};

const BOARDS = [
  "Remotive",
  "Arbeitnow",
  "Remote OK",
  "HN Who is Hiring",
  "Jobicy",
  "Himalayas",
  "Working Nomads",
  "We Work Remotely",
];

type LogEntry = {
  id: string;
  time: string;
  tool: string;
  message: string;
  status: "done" | "active";
};

export default function LiveAutopilotDemo() {
  const [preset, setPreset] = useState<TrackPreset>("backend");
  const [allowAll, setAllowAll] = useState(true);
  const [turbo, setTurbo] = useState(true);
  const [running, setRunning] = useState(true);
  // Step machine:
  // 0: start / auth
  // 1..8: board scan count
  // 9..13: deep crawl & MX verify count (1..5)
  // 14..18: rapid email dispatch (1..5)
  // 19..21: live resume opens & same-thread follow-up!
  const [tick, setTick] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeData = PRESETS[preset];
  const targets = activeData.targets;

  const restart = (nextPreset?: TrackPreset) => {
    if (nextPreset) setPreset(nextPreset);
    setTick(0);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;
    if (tick >= 21) {
      setRunning(false);
      return;
    }

    // Pause cleanly at step 13 if Allow All Permissions is OFF (awaiting manual approve!)
    if (!allowAll && tick === 13) {
      setRunning(false);
      return;
    }

    const baseDelay =
      tick < 1
        ? 450
        : tick <= 8
        ? 140 // boards lighting up fast!
        : tick <= 13
        ? 260 // companies crawling & verifying
        : tick <= 18
        ? 380 // dhakadhak rapid Gmail send!
        : 520; // live open signals + follow-up!

    const delay = turbo ? Math.max(85, Math.round(baseDelay * 0.65)) : baseDelay;

    timerRef.current = setTimeout(() => {
      setTick((t) => Math.min(21, t + 1));
    }, delay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [running, tick, turbo, allowAll]);

  const boardsScanned = Math.min(8, Math.max(0, tick));
  const crawledCount = Math.min(5, Math.max(0, tick - 8));
  const sentCount = Math.min(5, Math.max(0, tick - 13));
  const openEvents = Math.min(3, Math.max(0, tick - 18));
  const waitingApproval = !allowAll && tick === 13 && !running;
  const progressPct = Math.round((tick / 21) * 100);

  const logs = useMemo<LogEntry[]>(() => {
    const items: LogEntry[] = [];
    if (tick >= 0) {
      items.push({
        id: "auth",
        time: "00:00.2",
        tool: "get_my_profile + list_saved_links",
        message: "OAuth verified (gmail.send only) · 3 role-matched resumes loaded",
        status: "done",
      });
    }
    if (tick >= 1) {
      items.push({
        id: "boards",
        time: "00:00.9",
        tool: "search_jobs",
        message:
          boardsScanned < 8
            ? `Scanning 8 free job boards (${boardsScanned}/8): ${BOARDS[boardsScanned - 1]}...`
            : "Scanned all 8 job boards (142 matching openings cached)",
        status: boardsScanned < 8 ? "active" : "done",
      });
    }
    if (tick >= 9) {
      for (let i = 0; i < crawledCount; i++) {
        const tgt = targets[i];
        items.push({
          id: `crawl-${i}`,
          time: `00:0${1 + i}.${(i * 3) % 9}`,
          tool: "find_multiple_company_emails + verify_hr_emails",
          message: `${tgt.domain} → ${tgt.email} (${tgt.source}) · MX OK · Not contacted`,
          status: "done",
        });
      }
    }
    if (tick >= 14) {
      for (let i = 0; i < sentCount; i++) {
        const tgt = targets[i];
        items.push({
          id: `send-${i}`,
          time: `00:0${4 + i}.${(i * 4) % 9}`,
          tool: "send_applications [AUTO]",
          message: `[${i + 1}/5] Sent from your Gmail → ${tgt.email} (${tgt.resumeSlot}.pdf attached · thread ${tgt.threadId})`,
          status: "done",
        });
      }
    }
    if (tick >= 19) {
      const top = targets[0];
      items.push({
        id: "signals",
        time: "Later",
        tool: "get_followups_due + send_followup",
        message: `🔥 ${top.company} opened resume ${top.opens}x → Same-thread reply sent inside ${top.threadId}!`,
        status: tick >= 21 ? "done" : "active",
      });
    }
    return items;
  }, [tick, boardsScanned, crawledCount, sentCount, targets]);

  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-lg)] overflow-hidden">
      {/* Top Cockpit Control Bar */}
      <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--surface-2)]/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] text-xs font-semibold">
            <Zap size={12} />
            Live Autopilot Simulation
          </span>

          <div className="flex flex-wrap gap-1.5 ml-1">
            {(Object.keys(PRESETS) as TrackPreset[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => restart(key)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  preset === key
                    ? "bg-[var(--text-primary)] text-[var(--plane)] border-transparent"
                    : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {PRESETS[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Permission & Speed Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              const next = !allowAll;
              setAllowAll(next);
              if (next && tick === 13) setRunning(true);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              allowAll
                ? "bg-[rgba(12,163,12,0.12)] border-[rgba(12,163,12,0.35)] text-[var(--good-text)]"
                : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)]"
            }`}
            title="Toggle Allow All Permissions (Auto-Approve Sends)"
          >
            <ShieldCheck size={13} />
            {allowAll ? "Allow All Permissions: ON" : "Manual Draft Approval"}
          </button>

          <button
            type="button"
            onClick={() => setTurbo((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              turbo
                ? "bg-[var(--accent)]/12 border-[var(--accent)]/40 text-[var(--accent)]"
                : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)]"
            }`}
          >
            <Flame size={12} />
            {turbo ? "Turbo 2x" : "1x Speed"}
          </button>

          <button
            type="button"
            onClick={() => {
              if (tick >= 21) {
                restart();
              } else {
                if (waitingApproval) setAllowAll(true);
                setRunning((r) => !r);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-xs font-medium hover:opacity-90 transition-opacity"
          >
            {running ? <Pause size={12} /> : <Play size={12} fill="currentColor" />}
            {tick >= 21 ? "Replay" : running ? "Pause" : waitingApproval ? "Approve & Send ⚡" : "Resume"}
          </button>

          <button
            type="button"
            onClick={() => restart()}
            className="p-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Reset simulation"
            title="Restart simulation"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="px-5 py-2.5 border-b border-[var(--border)] bg-[var(--plane)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] min-w-0">
          {running ? (
            <Loader2 size={13} className="animate-spin text-[var(--accent)] shrink-0" />
          ) : tick >= 21 ? (
            <CheckCircle2 size={13} className="text-[var(--good)] shrink-0" />
          ) : (
            <Sparkles size={13} className="text-[var(--warning)] shrink-0" />
          )}
          <span className="truncate font-medium">
            {tick <= 8
              ? `Scanning 8 free public job boards (${boardsScanned}/8)...`
              : tick <= 13
              ? `Deep-crawling domains & verifying MX records (${crawledCount}/5)...`
              : waitingApproval
              ? "Paused at approval gate — click 'Approve & Send' or turn Allow All Permissions ON!"
              : tick <= 18
              ? `Autopilot sending personalized emails with PDF + tracked link (${sentCount}/5)...`
              : tick < 21
              ? "Tracking real-time resume opens & firing same-thread follow-ups..."
              : "Complete! 5/5 applications delivered from your Gmail + hot follow-up triggered."}
          </span>
        </div>
        <span className="text-xs font-mono font-semibold text-[var(--accent)] shrink-0">
          {progressPct}%
        </span>
      </div>
      <div className="h-1 w-full bg-[var(--surface-2)]">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Split Cockpit Body */}
      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
        {/* Left: AI Chat Prompt + Live 8-Board Grid + Execution Stream */}
        <div className="lg:col-span-7 p-5 sm:p-6 space-y-5 bg-[var(--plane)]">
          {/* User Prompt Bubble */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1">
              <span className="font-semibold text-[var(--text-primary)]">You (in Claude / ChatGPT / Antigravity)</span>
              <span className="px-2 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent)] font-mono">
                {allowAll ? "allow_all=true" : "review_first=true"}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              &ldquo;{activeData.prompt}&rdquo;
            </p>
          </div>

          {/* 8 Job Boards Live Matrix */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
              <Search size={11} className="text-[var(--accent)]" />
              Stage 1 — 8 Built-in Job Boards ({boardsScanned}/8)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {BOARDS.map((b, i) => {
                const active = i < boardsScanned;
                return (
                  <span
                    key={b}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                      active
                        ? "border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--text-primary)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] opacity-60"
                    }`}
                  >
                    {active ? (
                      <CheckCircle2 size={10} className="text-[var(--good)]" />
                    ) : (
                      <Globe size={10} />
                    )}
                    {b}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Live Execution Log Stream */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
              <Zap size={11} className="text-[var(--accent)]" />
              Stage 2 — Live MCP Tool Execution Stream
            </p>
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {logs.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                        {entry.tool}
                      </code>
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">
                        {entry.time}
                      </span>
                    </div>
                    <p className="mt-1 text-[var(--text-secondary)] leading-snug">
                      {entry.message}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: Live Telemetry + Rapid Gmail Sent Feed */}
        <div className="lg:col-span-5 p-5 sm:p-6 space-y-5 bg-[var(--surface)]">
          {/* 4 Live Counters */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--plane)] p-3">
              <span className="text-[11px] text-[var(--text-muted)]">Jobs Discovered</span>
              <p className="mt-0.5 text-xl font-bold tabular text-[var(--text-primary)]">
                {boardsScanned * 17 + (boardsScanned === 8 ? 6 : 0)}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--plane)] p-3">
              <span className="text-[11px] text-[var(--text-muted)]">MX Verified New</span>
              <p className="mt-0.5 text-xl font-bold tabular text-[var(--accent)]">
                {crawledCount} / 5
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--plane)] p-3">
              <span className="text-[11px] text-[var(--text-muted)]">Gmail Sent Live</span>
              <p className="mt-0.5 text-xl font-bold tabular text-[var(--good-text)]">
                {sentCount} / 5
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--plane)] p-3">
              <span className="text-[11px] text-[var(--text-muted)]">Resume Opens</span>
              <p className="mt-0.5 text-xl font-bold tabular text-[var(--text-primary)]">
                {openEvents > 0 ? targets.slice(0, openEvents).reduce((s, t) => s + t.opens, 0) : 0}
              </p>
            </div>
          </div>

          {/* Live Gmail Sent Cards */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <Send size={11} className="text-[var(--good-text)]" />
                Live Gmail Sent Feed
              </p>
              <span className="text-[10px] font-mono text-[var(--text-muted)]">
                gmail.send scope
              </span>
            </div>

            {sentCount === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-muted)]">
                {waitingApproval
                  ? "Waiting for your approval before dispatching emails…"
                  : "Discovering & verifying HR contacts before dispatching…"}
              </div>
            ) : (
              <div className="space-y-2.5">
                <AnimatePresence initial={false}>
                  {targets.slice(0, sentCount).map((tgt, idx) => {
                    const hasOpens = openEvents > idx;
                    return (
                      <motion.div
                        key={tgt.email}
                        initial={{ opacity: 0, x: 14, scale: 0.98 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="rounded-xl border border-[var(--border)] bg-[var(--plane)] p-3.5 shadow-[var(--shadow-sm)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <Mail size={12} className="text-[var(--good-text)] shrink-0" />
                            <span className="text-xs font-semibold truncate text-[var(--text-primary)]">
                              {tgt.company}
                            </span>
                            <span className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                              &lt;{tgt.email}&gt;
                            </span>
                          </div>
                          <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[rgba(12,163,12,0.12)] text-[var(--good-text)]">
                            Sent ✓
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs font-medium text-[var(--text-primary)] truncate">
                          {tgt.subject}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)] line-clamp-1">
                          {tgt.snippet}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <FileText size={10} />
                            {tgt.resumeSlot}_resume.pdf
                          </span>
                          {hasOpens ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)]">
                              <Eye size={10} />
                              Opened {tgt.opens}x ·{" "}
                              <span className="inline-flex items-center gap-0.5 text-[var(--good-text)]">
                                <Reply size={10} /> Follow-up sent
                              </span>
                            </span>
                          ) : (
                            <span className="font-mono">{tgt.threadId}</span>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
