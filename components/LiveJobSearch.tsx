"use client";

import { useState, useEffect, useCallback } from "react";
import { Check, Copy, ExternalLink, Loader2, Mail, Search, Sparkles } from "lucide-react";

interface JobItem {
  source: string;
  sourceLabel: string;
  sourceUrl: string;
  applyUrl: string;
  company: string;
  companyDomain: string | null;
  title: string;
  location: string;
  remote: boolean;
  tags: string[];
  emails: string[];
  summary: string;
}

const PRESETS = ["Python", "TypeScript", "React", "AI Engineer", "Fullstack", "Go"];

export default function LiveJobSearch() {
  const [query, setQuery] = useState("engineer");
  const [remoteOnly, setRemoteOnly] = useState(true);
  const [hasEmailOnly, setHasEmailOnly] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const runSearch = useCallback(
    async (qOverride?: string) => {
      const activeQ = (qOverride ?? query).trim();
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (activeQ) params.set("q", activeQ);
        if (remoteOnly) params.set("remote", "1");
        if (hasEmailOnly) params.set("hasEmail", "1");
        params.set("limit", "12");

        const res = await fetch(`/api/jobs?${params.toString()}`);
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        setJobs(data.jobs ?? []);
        setTotalMatches(data.totalMatches ?? 0);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load live jobs.");
      } finally {
        setLoading(false);
      }
    },
    [query, remoteOnly, hasEmailOnly]
  );

  useEffect(() => {
    const urlQ =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("q")?.trim()
        : undefined;
    const initialQ = urlQ || "engineer";
    if (urlQ) setQuery(urlQ);
    runSearch(initialQ);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyApplyPrompt = async (job: JobItem, idx: number) => {
    const contactLine = job.emails.length
      ? `Target email(s): ${job.emails.join(", ")}`
      : job.companyDomain
      ? `Find verified HR contacts using find_company_emails("${job.companyDomain}")`
      : `Find verified HR contacts for "${job.company}" using find_company_emails or scrape_careers_page("${job.applyUrl}")`;

    const prompt = `Check get_my_profile and list_saved_links.
Apply to ${job.company} for the "${job.title}" role (${job.location}).
Source URL: ${job.sourceUrl}
${contactLine}
Run verify_hr_emails first, select my best matching saved resume, write a crisp 100-word tailored email referencing this role, and show me the draft for approval before calling send_application.`;

    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(`${idx}-${job.company}`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
            <Sparkles size={13} />
            Live Frontend Job Search
          </span>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            Search real openings directly right here
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Queries Remotive, Arbeitnow, Jobicy, Himalayas &amp; Hacker News Who is Hiring live — then click &ldquo;Copy Setu Prompt&rdquo; to apply in 1 click.
          </p>
        </div>
        {totalMatches > 0 && (
          <span className="text-xs px-3 py-1 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text-secondary)]">
            {totalMatches} matching openings
          </span>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runSearch();
        }}
        className="mt-5 flex flex-col sm:flex-row gap-2.5"
      >
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or skill (e.g. Python, React, AI, Intern)..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-opacity shrink-0"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
          Search Jobs
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setQuery(p);
                runSearch(p);
              }}
              className="px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/70 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => setRemoteOnly(e.target.checked)}
              className="rounded accent-[var(--accent)]"
            />
            Remote only
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasEmailOnly}
              onChange={(e) => setHasEmailOnly(e.target.checked)}
              className="rounded accent-[var(--accent)]"
            />
            Direct email published
          </label>
        </div>
      </div>

      {error && (
        <p className="mt-4 text-xs text-[var(--critical)] bg-[var(--surface-2)] rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {loading && jobs.length === 0 ? (
          <div className="sm:col-span-2 py-8 text-center text-xs text-[var(--text-muted)]">
            Fetching live openings across public job boards…
          </div>
        ) : jobs.length === 0 ? (
          <div className="sm:col-span-2 py-8 text-center text-xs text-[var(--text-muted)]">
            No matching openings right now — try a broader keyword like &ldquo;engineer&rdquo; or uncheck &ldquo;Direct email published&rdquo;.
          </div>
        ) : (
          jobs.map((job, idx) => {
            const key = `${idx}-${job.company}`;
            const isCopied = copiedId === key;
            return (
              <div
                key={`${job.source}-${job.sourceUrl}-${idx}`}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--plane)] p-4 hover:border-[var(--border-strong)] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-semibold">
                      {job.sourceLabel}
                    </span>
                    <span className="text-[var(--text-muted)] truncate max-w-[150px]">
                      {job.location}
                    </span>
                  </div>
                  <h4 className="mt-2 font-semibold text-sm leading-snug text-[var(--text-primary)]">
                    {job.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                    {job.company}
                    {job.companyDomain ? ` · ${job.companyDomain}` : ""}
                  </p>
                  {job.emails.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {job.emails.map((em) => (
                        <span
                          key={em}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border)] font-mono text-[11px] text-[var(--good-text)]"
                        >
                          <Mail size={10} />
                          {em}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <a
                    href={job.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    View post <ExternalLink size={11} />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyApplyPrompt(job, idx)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--accent)]/12 text-xs font-medium text-[var(--text-primary)] transition-colors"
                  >
                    {isCopied ? <Check size={12} className="text-[var(--good)]" /> : <Copy size={12} />}
                    {isCopied ? "Prompt Copied!" : "Copy Setu Prompt"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
