"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

interface BlogSummary {
  slug: string;
  title: string;
  date: string;
  description: string;
  author?: string;
  tags?: string[];
}

export default function BlogSearchList({ blogs }: { blogs: BlogSummary[] }) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of blogs) {
      for (const t of b.tags ?? []) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag]) => tag);
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    return blogs.filter((b) => {
      if (selectedTag && !(b.tags ?? []).includes(selectedTag)) return false;
      if (!tokens.length) return true;
      const hay = `${b.title} ${b.description} ${(b.tags ?? []).join(" ")}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [blogs, query, selectedTag]);

  return (
    <div>
      {/* Search + Tag filter bar */}
      <div className="mb-8 space-y-3">
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${blogs.length} guides (e.g. cold email, crawler, antigravity, follow-up)...`}
            className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              aria-label="Clear blog search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1 rounded-full text-xs border transition-colors ${
              selectedTag === null
                ? "bg-[var(--text-primary)] text-[var(--plane)] border-transparent font-medium"
                : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All ({blogs.length})
          </button>
          {topTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag((cur) => (cur === tag ? null : tag))}
              className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                selectedTag === tag
                  ? "bg-[var(--accent)] text-white border-transparent font-medium"
                  : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {filtered.length === 0 ? (
          <p className="text-center py-10 text-sm text-[var(--text-muted)]">
            No matching articles found. Try clearing filters.
          </p>
        ) : (
          filtered.map(({ slug, date, title, description, author, tags }) => (
            <article
              key={slug}
              className="group relative flex flex-col items-start justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8 hover:border-[var(--border-strong)] transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <time dateTime={date} className="text-[var(--text-muted)]">
                  {new Date(date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-medium text-[var(--accent)]">
                  {author}
                </span>
                {(tags ?? []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-3">
                <h2 className="text-xl sm:text-2xl font-semibold leading-snug group-hover:text-[var(--accent)] transition-colors">
                  <Link href={`/blog/${slug}`}>
                    <span className="absolute inset-0" />
                    {title}
                  </Link>
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {description}
                </p>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
