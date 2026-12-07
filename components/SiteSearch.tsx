"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Compass, FileText, Search, Wrench, X } from "lucide-react";
import { TOOLS } from "@/lib/site";

export interface SearchBlogEntry {
  slug: string;
  title: string;
  description: string;
  tags?: string[];
}

interface SearchHit {
  kind: "Page" | "Tool" | "Blog";
  title: string;
  subtitle: string;
  href: string;
}

const CORE_PAGES: SearchHit[] = [
  {
    kind: "Page",
    title: "How it Works (Live Autopilot Demo)",
    subtitle: "Interactive live simulation showing 8-board scan, deep crawl, and rapid Gmail dispatch",
    href: "/how-it-works",
  },
  {
    kind: "Page",
    title: "How to Use & Prompt Builder",
    subtitle: "Interactive live job search, custom prompt builder, and 5-step efficiency playbook",
    href: "/how-to-use",
  },
  {
    kind: "Page",
    title: "Live Job Search on Website",
    subtitle: "Search Remotive, Arbeitnow, Jobicy, Himalayas & HN jobs right here",
    href: "/how-to-use#live-search",
  },
  {
    kind: "Page",
    title: "Prompt Engineering & Builder",
    subtitle: "Learn how to write high-reply Setu prompts and generate custom prompts",
    href: "/how-to-use#prompts",
  },
  {
    kind: "Page",
    title: "Video Tutorials",
    subtitle: "Claude, ChatGPT, Screenshot apply & LinkedIn/Naukri walkthroughs",
    href: "/tutorials",
  },
  {
    kind: "Page",
    title: "Documentation & Setup",
    subtitle: "Connect Setu MCP to Claude, ChatGPT, Cursor, VS Code & Antigravity",
    href: "/docs",
  },
  {
    kind: "Page",
    title: "MCP Tools Reference",
    subtitle: "Complete input/output reference for all Setu MCP tools",
    href: "/docs/tools",
  },
  {
    kind: "Page",
    title: "Dashboard",
    subtitle: "Upload PDF resumes, monitor link-open signals & follow-up status",
    href: "/dashboard",
  },
];

export default function SiteSearch({ blogs = [] }: { blogs?: SearchBlogEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const corpus = useMemo<SearchHit[]>(() => {
    const toolHits: SearchHit[] = TOOLS.map((t) => ({
      kind: "Tool",
      title: t.name,
      subtitle: t.purpose,
      href: `/docs/tools#${t.name}`,
    }));
    const blogHits: SearchHit[] = blogs.map((b) => ({
      kind: "Blog",
      title: b.title,
      subtitle: b.description,
      href: `/blog/${b.slug}`,
    }));
    return [...CORE_PAGES, ...toolHits, ...blogHits];
  }, [blogs]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CORE_PAGES.slice(0, 6);
    const tokens = q.split(/\s+/).filter(Boolean);
    return corpus
      .filter((item) => {
        const hay = `${item.title} ${item.subtitle} ${item.kind}`.toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      })
      .slice(0, 12);
  }, [corpus, query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        aria-label="Search docs, tools, and blogs"
        title="Search Setu (Ctrl+K / Cmd+K)"
      >
        <Search size={13} />
        <span className="hidden lg:inline">Search</span>
        <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[var(--surface-2)] text-[var(--text-muted)]">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-xs flex items-start justify-center px-4 pt-16 sm:pt-24"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Setu"
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_24px_60px_rgba(0,0,0,0.4)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)]">
              <Search size={16} className="text-[var(--text-muted)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools, prompts, blogs (e.g. search_jobs, followup, antigravity)..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] focus:outline-none placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                aria-label="Close search"
              >
                <X size={15} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--text-muted)]">
                  No matches in docs, tools, or blogs. Try searching live job boards on{" "}
                  <Link
                    href="/how-to-use#live-search"
                    onClick={() => setOpen(false)}
                    className="text-[var(--accent)] underline underline-offset-4"
                  >
                    Live Job Search
                  </Link>
                  .
                </div>
              ) : (
                results.map((hit) => {
                  const Icon =
                    hit.kind === "Tool" ? Wrench : hit.kind === "Blog" ? FileText : Compass;
                  return (
                    <Link
                      key={`${hit.kind}-${hit.href}`}
                      href={hit.href}
                      onClick={() => setOpen(false)}
                      className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-[var(--surface-2)] transition-colors group"
                    >
                      <div className="mt-0.5 w-7 h-7 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] grid place-items-center shrink-0">
                        <Icon size={13} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
                            {hit.title}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text-muted)] shrink-0">
                            {hit.kind}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-1 mt-0.5">
                          {hit.subtitle}
                        </p>
                      </div>
                      <ArrowRight
                        size={13}
                        className="mt-1.5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                      />
                    </Link>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--surface-2)]/60 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <BookOpen size={11} />
                Searching {CORE_PAGES.length} guides · {TOOLS.length} tools · {blogs.length} blogs
              </span>
              <Link
                href="/how-to-use#live-search"
                onClick={() => setOpen(false)}
                className="text-[var(--accent)] hover:underline underline-offset-4"
              >
                Search live jobs →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
