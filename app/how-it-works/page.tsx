import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Play, Zap } from "lucide-react";
import LiveAutopilotDemo from "@/components/LiveAutopilotDemo";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How Setu Works — Interactive Live Video Demo",
  description:
    "Watch Setu in action: see how an AI assistant searches 8 free job boards, deep-crawls verified HR emails, validates MX records, and sends applications directly from your Gmail.",
  path: "/how-it-works",
  keywords: [
    "How Setu works",
    "Setu live demo",
    "Gmail MCP chat demo",
    "Autopilot job application demo",
  ],
});

const FLOW_STAGES = [
  {
    step: "1",
    title: "Ask in plain English",
    desc: "Tell Claude, ChatGPT, or Antigravity your target role — or paste a LinkedIn / Naukri link.",
  },
  {
    step: "2",
    title: "Search & Deep Crawl",
    desc: "Setu searches 8 free boards and crawls domains + 7 ATS platforms until 5+ verified emails are ready.",
  },
  {
    step: "3",
    title: "Verify & Match Resume",
    desc: "MX checks prevent bounces, duplicate guard skips contacted HRs, and your closest PDF attaches automatically.",
  },
  {
    step: "4",
    title: "Send & Follow Up in Thread",
    desc: "Emails leave via your own Gmail (send-only scope), and follow-ups reply inside the original thread.",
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

      <main className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        {/* Clean Centered Header */}
        <section className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--text-secondary)]">
            <Zap size={13} className="text-[var(--accent)]" />
            Interactive Walkthrough
          </div>

          <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
            See Setu work{" "}
            <span className="text-[var(--accent)]">live in chat.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Switch between Autopilot bulk outreach, LinkedIn + Naukri quick apply, and same-thread follow-ups below — just like watching a screen recording.
          </p>
        </section>

        {/* Video-style ChatDemo Player */}
        <section className="mt-10">
          <LiveAutopilotDemo />
        </section>

        {/* Concise 4-Stage Visual Summary */}
        <section className="mt-16 pt-12 border-t border-[var(--border)]">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-center">
            What happens behind those chat bubbles
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {FLOW_STAGES.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] font-mono text-xs font-bold">
                  0{item.step}
                </span>
                <h3 className="mt-3 font-semibold text-sm">{item.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Clean CTA */}
        <section className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Connect Setu in 60s
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/how-to-use"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            <Compass size={14} className="text-[var(--accent)]" />
            Prompt builder &amp; playbook
          </Link>
          <Link
            href="/tutorials"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            <Play size={13} fill="currentColor" />
            Real video tutorials
          </Link>
        </section>
      </main>
    </div>
  );
}
