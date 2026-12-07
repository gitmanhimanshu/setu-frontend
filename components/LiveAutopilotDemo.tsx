"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Pause, Play, RotateCcw, ShieldCheck, Wrench, Zap } from "lucide-react";

type ScenarioId = "autopilot" | "naukri" | "followup";

type Turn =
  | { kind: "user"; text: string }
  | { kind: "tool"; name: string; result: string }
  | { kind: "assistant"; text: string }
  | { kind: "sent"; text: string };

const SCENARIOS: Record<
  ScenarioId,
  {
    label: string;
    subtitle: string;
    turns: Turn[];
  }
> = {
  autopilot: {
    label: "Autopilot: Find & Apply (5+)",
    subtitle: "Built-in search + deep crawl + rapid Gmail sends",
    turns: [
      {
        kind: "user",
        text: "Find remote Python/Next.js openings, crawl until at least 5 verified HR emails are ready, and apply to all of them using my backend resume. Allow all permissions.",
      },
      {
        kind: "tool",
        name: "search_jobs",
        result: "Scanned 8 free boards (Remotive, Arbeitnow, Remote OK, HN, Jobicy, Himalayas, Working Nomads, We Work Remotely) — 142 roles matched.",
      },
      {
        kind: "tool",
        name: "find_multiple_company_emails (min_emails=5)",
        result: "Deep-crawled career, team, ATS & sitemap pages → Found 5 verified, not-yet-contacted emails: hey@posthog.com, careers@razorpay.com, jobs@linear.app, founders@dub.co, hiring@supabase.com.",
      },
      {
        kind: "tool",
        name: "verify_hr_emails",
        result: "5/5 domain MX records valid · 0 bounces · 0 duplicate contacts.",
      },
      {
        kind: "assistant",
        text: "Allow All Permissions is ON — dispatching personalized applications matched to your `backend` resume PDF:",
      },
      {
        kind: "tool",
        name: "send_application [1/5] → hey@posthog.com",
        result: "sent — message_id 19a4f2c1b0e3 · Resume_Himanshu_Yadav.pdf attached",
      },
      {
        kind: "tool",
        name: "send_application [2/5] → careers@razorpay.com",
        result: "sent — message_id 19a4f2c8d4a1 · Resume_Himanshu_Yadav.pdf attached",
      },
      {
        kind: "tool",
        name: "send_application [3/5] → jobs@linear.app",
        result: "sent — message_id 19a4f2d1e9f0 · Resume_Himanshu_Yadav.pdf attached",
      },
      {
        kind: "tool",
        name: "send_application [4/5] → founders@dub.co",
        result: "sent — message_id 19a4f2d9c3b7 · Resume_Himanshu_Yadav.pdf attached",
      },
      {
        kind: "tool",
        name: "send_application [5/5] → hiring@supabase.com",
        result: "sent — message_id 19a4f2e5a8d2 · Resume_Himanshu_Yadav.pdf attached",
      },
      {
        kind: "sent",
        text: "All 5 applications delivered cleanly through your Gmail (`gmail.send` only). Replies go straight to your inbox.",
      },
    ],
  },
  naukri: {
    label: "Naukri + LinkedIn Apply",
    subtitle: "Extract recruiter & apply with JD match",
    turns: [
      {
        kind: "user",
        text: "Here is a job posting from Naukri and a recruiter's LinkedIn profile. Find the email and apply for me.",
      },
      {
        kind: "tool",
        name: "find_company_emails / scrape_careers_page",
        result: "Found jane.doe@acme.com on company & LinkedIn career citation. MX record validated.",
      },
      {
        kind: "tool",
        name: "list_saved_links",
        result: "Job requires Postgres and React. Your `fullstack` resume matches 100%.",
      },
      {
        kind: "assistant",
        text: "Here's the draft. It highlights your Postgres work based on the Naukri posting, and it's personally addressed to Jane:\n\n“Hi Jane — I'm applying for the Backend Engineer role…”\n\nSend it?",
      },
      {
        kind: "user",
        text: "yes, send via Setu",
      },
      {
        kind: "tool",
        name: "send_application",
        result: "sent — message_id 18f2a9c4d5e6b7a8",
      },
      {
        kind: "sent",
        text: "Setu delivered this securely through your Gmail. Replies go straight to your inbox.",
      },
    ],
  },
  followup: {
    label: "Same-Thread Follow-Up",
    subtitle: "Track resume opens & reply in original thread",
    turns: [
      {
        kind: "user",
        text: "Check who opened my resume and send follow-ups where appropriate.",
      },
      {
        kind: "tool",
        name: "get_followups_due",
        result: "🔥 Hot (3 opens today): hey@posthog.com · Warm (2 opens): jobs@linear.app · Cold (0 opens, 5d): hr@oldco.io",
      },
      {
        kind: "assistant",
        text: "PostHog opened your resume 3 times today! Sending a crisp 2-line bump inside the exact same Gmail thread (`threadId` + `In-Reply-To`), and trying an alternate email for the unopened cold lead.",
      },
      {
        kind: "tool",
        name: "send_followup → hey@posthog.com",
        result: "sent inside thread #19a4f2c1b0e3 · Re: Backend Engineer — Himanshu Yadav",
      },
      {
        kind: "tool",
        name: "send_followup → jobs@linear.app",
        result: "sent inside thread #19a4f2d1e9f0 · Re: Sync Engine Engineer",
      },
      {
        kind: "sent",
        text: "Same-thread follow-ups delivered! Both replies stay neatly nested under your original pitch in HR's inbox.",
      },
    ],
  },
};

export default function LiveAutopilotDemo() {
  const [scenario, setScenario] = useState<ScenarioId>("autopilot");
  const [shown, setShown] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [turbo, setTurbo] = useState(true);
  const reduce = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);

  const active = SCENARIOS[scenario];
  const total = active.turns.length;

  const switchScenario = (id: ScenarioId) => {
    setScenario(id);
    setShown(1);
    setPlaying(true);
  };

  const replay = () => {
    setShown(1);
    setPlaying(true);
  };

  useEffect(() => {
    if (reduce) {
      setShown(total);
      setPlaying(false);
      return;
    }
    if (!playing) return;
    if (shown >= total) {
      setPlaying(false);
      return;
    }

    const currentTurn = active.turns[shown];
    const isRapidSend =
      currentTurn?.kind === "tool" && currentTurn.name.startsWith("send_application [");

    const baseDelay = isRapidSend ? 420 : 880;
    const delay = turbo ? Math.max(240, Math.round(baseDelay * 0.65)) : baseDelay;

    const timer = setTimeout(() => {
      setShown((n) => Math.min(total, n + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [playing, shown, total, turbo, reduce, active.turns]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [shown]);

  const progress = Math.round((shown / total) * 100);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Scenario Tabs */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => switchScenario(id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                scenario === id
                  ? "bg-[var(--text-primary)] text-[var(--plane)] border-transparent shadow-xs"
                  : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {SCENARIOS[id].label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(12,163,12,0.1)] border border-[rgba(12,163,12,0.28)] text-[11px] font-semibold text-[var(--good-text)]">
          <ShieldCheck size={12} />
          Allow All Permissions: Active
        </div>
      </div>

      {/* Video-Style Chat Frame (Matches Home Page ChatDemo Aesthetic) */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-lg)] overflow-hidden">
        {/* Window Top Bar */}
        <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--surface-2)]/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e] shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840] shrink-0" />
            <span className="ml-1.5 text-xs font-medium text-[var(--text-secondary)] truncate">
              Setu Live — {active.subtitle}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--accent)] shrink-0">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                playing ? "bg-[var(--good)] animate-ping" : "bg-[var(--text-muted)]"
              }`}
            />
            {playing ? "LIVE" : shown >= total ? "DONE" : "PAUSED"}
          </span>
        </div>

        {/* Animated Chat Bubbles Area */}
        <div
          ref={scrollRef}
          className="p-4 sm:p-7 min-h-[340px] sm:min-h-[430px] max-h-[62vh] sm:max-h-[540px] overflow-y-auto space-y-3.5 bg-[var(--surface)]"
        >
          <AnimatePresence initial={false}>
            {active.turns.slice(0, shown).map((turn, i) => (
              <motion.div
                key={`${scenario}-${i}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Bubble turn={turn} />
              </motion.div>
            ))}
          </AnimatePresence>

          {playing && shown < total && (
            <div className="flex items-center gap-2 pt-1 text-xs text-[var(--text-muted)]">
              <span className="inline-flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:300ms]" />
              </span>
              <span>Setu executing next step…</span>
            </div>
          )}
        </div>

        {/* Video Scrubber & Playback Controls Bar */}
        <div className="border-t border-[var(--border)] bg-[var(--surface-2)]/70 px-4 py-3">
          {/* Progress track */}
          <div className="w-full h-1.5 rounded-full bg-[var(--border)] overflow-hidden mb-3">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (shown >= total) {
                    replay();
                  } else {
                    setPlaying((p) => !p);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-xs font-medium hover:opacity-90 transition-opacity"
              >
                {playing ? <Pause size={12} /> : <Play size={12} fill="currentColor" />}
                {shown >= total ? "Replay" : playing ? "Pause" : "Play"}
              </button>

              <button
                type="button"
                onClick={replay}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <RotateCcw size={12} />
                Restart
              </button>

              <button
                type="button"
                onClick={() => setTurbo((t) => !t)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                  turbo
                    ? "border-[var(--accent)]/40 bg-[var(--accent)]/12 text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]"
                }`}
              >
                <Zap size={11} />
                {turbo ? "2x Fast" : "1x"}
              </button>
            </div>

            <span className="text-xs font-mono text-[var(--text-muted)]">
              Step {shown} / {total} ({progress}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubble({ turn }: { turn: Turn }) {
  if (turn.kind === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-[var(--accent)] text-white px-4 py-2.5 text-sm leading-relaxed">
          {turn.text}
        </p>
      </div>
    );
  }

  if (turn.kind === "tool") {
    return (
      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5">
        <Wrench size={13} className="mt-0.5 shrink-0 text-[var(--text-muted)]" />
        <div className="min-w-0">
          <code className="text-xs font-semibold text-[var(--text-primary)] break-all">{turn.name}</code>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5 break-words leading-relaxed">
            {turn.result}
          </p>
        </div>
      </div>
    );
  }

  if (turn.kind === "sent") {
    return (
      <div className="flex items-start gap-2.5 rounded-xl border border-[rgba(12,163,12,0.3)] bg-[rgba(12,163,12,0.08)] px-3.5 py-2.5">
        <span
          aria-hidden="true"
          className="mt-0.5 shrink-0 grid place-items-center w-4 h-4 rounded-full text-white"
          style={{ background: "var(--good)" }}
        >
          <Check size={10} strokeWidth={3} />
        </span>
        <p className="text-xs font-medium" style={{ color: "var(--good-text)" }}>
          {turn.text}
        </p>
      </div>
    );
  }

  return (
    <p className="max-w-[92%] text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
      {turn.text}
    </p>
  );
}
