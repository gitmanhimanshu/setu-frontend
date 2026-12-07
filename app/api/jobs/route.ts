import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

interface NormalizedJob {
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
  postedAt: string | null;
  emails: string[];
  summary: string;
}

const EMAIL_RE = /\b([A-Za-z0-9][A-Za-z0-9._%+-]{0,63}@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,24})\b/g;
const NOISE_LOCAL = new Set([
  "noreply",
  "no-reply",
  "donotreply",
  "mailer-daemon",
  "postmaster",
  "example",
  "email",
]);
const AGGREGATOR_HOSTS = new Set([
  "remotive.com",
  "arbeitnow.com",
  "remoteok.com",
  "jobicy.com",
  "himalayas.app",
  "workingnomads.com",
  "news.ycombinator.com",
]);

function stripHtml(raw: string): string {
  return (raw || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractEmails(raw: string): string[] {
  const seen = new Set<string>();
  const text = raw || "";
  for (const match of text.matchAll(EMAIL_RE)) {
    const addr = match[1].toLowerCase();
    const local = addr.split("@")[0];
    if (NOISE_LOCAL.has(local) || /\.(png|jpg|svg|webp|css|js)$/i.test(addr)) continue;
    seen.add(addr);
  }
  return Array.from(seen).slice(0, 5);
}

function domainFromUrl(url: string | undefined | null): string | null {
  if (!url || !url.startsWith("http")) return null;
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    if (!host || AGGREGATOR_HOSTS.has(host)) return null;
    return host;
  } catch {
    return null;
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Setu-Frontend/1.0 (+https://setu.mimanasa.online)",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(6500),
    next: { revalidate: 900 },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

async function fetchRemotive(): Promise<NormalizedJob[]> {
  const data = await fetchJson<{ jobs?: Array<Record<string, unknown>> }>(
    "https://remotive.com/api/remote-jobs?limit=40"
  );
  return (data.jobs ?? []).slice(0, 40).map((j) => {
    const desc = String(j.description ?? "");
    const emails = extractEmails(desc);
    const url = String(j.url ?? "https://remotive.com");
    return {
      source: "remotive",
      sourceLabel: "Remotive",
      sourceUrl: url,
      applyUrl: url,
      company: String(j.company_name ?? "").trim(),
      companyDomain: emails[0]?.split("@")[1] ?? null,
      title: String(j.title ?? "").trim(),
      location: String(j.candidate_required_location ?? "Remote").trim(),
      remote: true,
      tags: Array.isArray(j.tags) ? j.tags.slice(0, 5).map(String) : [],
      postedAt: j.publication_date ? String(j.publication_date) : null,
      emails,
      summary: stripHtml(desc).slice(0, 220),
    };
  });
}

async function fetchArbeitnow(): Promise<NormalizedJob[]> {
  const data = await fetchJson<{ data?: Array<Record<string, unknown>> }>(
    "https://www.arbeitnow.com/api/job-board-api"
  );
  return (data.data ?? []).slice(0, 50).map((j) => {
    const desc = String(j.description ?? "");
    const emails = extractEmails(desc);
    const url = String(j.url ?? "https://www.arbeitnow.com");
    const remote = Boolean(j.remote);
    return {
      source: "arbeitnow",
      sourceLabel: "Arbeitnow",
      sourceUrl: url,
      applyUrl: url,
      company: String(j.company_name ?? "").trim(),
      companyDomain: emails[0]?.split("@")[1] ?? null,
      title: String(j.title ?? "").trim(),
      location: String(j.location ?? (remote ? "Remote" : "")).trim(),
      remote,
      tags: Array.isArray(j.tags) ? j.tags.slice(0, 5).map(String) : [],
      postedAt:
        typeof j.created_at === "number"
          ? new Date(j.created_at * 1000).toISOString()
          : null,
      emails,
      summary: stripHtml(desc).slice(0, 220),
    };
  });
}

async function fetchJobicy(): Promise<NormalizedJob[]> {
  const data = await fetchJson<{ jobs?: Array<Record<string, unknown>> }>(
    "https://jobicy.com/api/v2/remote-jobs?count=40"
  );
  return (data.jobs ?? []).map((j) => {
    const desc = String(j.jobDescription ?? j.jobExcerpt ?? "");
    const emails = extractEmails(desc);
    const url = String(j.url ?? "https://jobicy.com");
    return {
      source: "jobicy",
      sourceLabel: "Jobicy",
      sourceUrl: url,
      applyUrl: url,
      company: String(j.companyName ?? "").trim(),
      companyDomain: emails[0]?.split("@")[1] ?? null,
      title: String(j.jobTitle ?? "").trim(),
      location: String(j.jobGeo ?? "Remote").trim(),
      remote: true,
      tags: [j.jobIndustry, j.jobType].flat().filter(Boolean).slice(0, 5).map(String),
      postedAt: j.pubDate ? String(j.pubDate) : null,
      emails,
      summary: stripHtml(desc).slice(0, 220),
    };
  });
}

async function fetchHimalayas(): Promise<NormalizedJob[]> {
  const data = await fetchJson<{ jobs?: Array<Record<string, unknown>> }>(
    "https://himalayas.app/jobs/api?limit=30"
  );
  return (data.jobs ?? []).map((j) => {
    const desc = String(j.description ?? j.excerpt ?? "");
    const emails = extractEmails(desc);
    const sourceUrl = String(j.guid ?? "https://himalayas.app");
    const applyUrl = String(j.applicationLink ?? sourceUrl);
    const locs = Array.isArray(j.locationRestrictions)
      ? j.locationRestrictions.slice(0, 2).map(String)
      : [];
    return {
      source: "himalayas",
      sourceLabel: "Himalayas",
      sourceUrl,
      applyUrl,
      company: String(j.companyName ?? "").trim(),
      companyDomain: emails[0]?.split("@")[1] ?? domainFromUrl(applyUrl),
      title: String(j.title ?? "").trim(),
      location: locs.length ? locs.join(", ") : "Remote",
      remote: true,
      tags: Array.isArray(j.categories) ? j.categories.slice(0, 5).map(String) : [],
      postedAt:
        typeof j.pubDate === "number" ? new Date(j.pubDate * 1000).toISOString() : null,
      emails,
      summary: stripHtml(desc).slice(0, 220),
    };
  });
}

async function fetchHN(): Promise<NormalizedJob[]> {
  const search = await fetchJson<{ hits?: Array<{ objectID?: string; title?: string }> }>(
    "https://hn.algolia.com/api/v1/search_by_date?tags=story&query=Ask%20HN%20Who%20is%20hiring&hitsPerPage=3"
  );
  const chosen =
    (search.hits ?? []).find((h) => (h.title ?? "").toLowerCase().includes("who is hiring")) ??
    search.hits?.[0];
  if (!chosen?.objectID) return [];

  const item = await fetchJson<{
    children?: Array<{ id?: number; created_at?: string; text?: string }>;
  }>(`https://hn.algolia.com/api/v1/items/${chosen.objectID}`);

  const results: NormalizedJob[] = [];
  for (const c of (item.children ?? []).slice(0, 80)) {
    const rawHtml = c.text ?? "";
    if (!rawHtml) continue;
    const text = stripHtml(rawHtml);
    if (!text) continue;
    const firstPart = text.split("|");
    const company = (firstPart[0] ?? "HN Company").slice(0, 60).trim();
    const role = (firstPart[1] ?? text).slice(0, 90).trim();
    const emails = extractEmails(rawHtml + " " + text);
    const sourceUrl = c.id
      ? `https://news.ycombinator.com/item?id=${c.id}`
      : "https://news.ycombinator.com";
    results.push({
      source: "hn",
      sourceLabel: "Hacker News",
      sourceUrl,
      applyUrl: sourceUrl,
      company,
      companyDomain: emails[0]?.split("@")[1] ?? null,
      title: role,
      location: text.toLowerCase().includes("remote") ? "Remote" : "See post",
      remote: text.toLowerCase().includes("remote"),
      tags: emails.length ? ["hacker-news", "direct-email"] : ["hacker-news"],
      postedAt: c.created_at ?? null,
      emails,
      summary: text.slice(0, 220),
    });
  }
  return results;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const remoteOnly = searchParams.get("remote") === "1";
  const hasEmailOnly = searchParams.get("hasEmail") === "1";
  const limit = Math.min(30, Math.max(1, Number(searchParams.get("limit") ?? 18) || 18));

  const settled = await Promise.allSettled([
    fetchHN(),
    fetchRemotive(),
    fetchJobicy(),
    fetchHimalayas(),
    fetchArbeitnow(),
  ]);

  const all: NormalizedJob[] = [];
  for (const res of settled) {
    if (res.status === "fulfilled") all.push(...res.value);
  }

  const tokens = query.split(/[\s,]+/).filter(Boolean);
  const seen = new Set<string>();
  const ranked: Array<{ score: number; job: NormalizedJob }> = [];

  for (const job of all) {
    if (!job.title || !job.company) continue;
    if (remoteOnly && !job.remote) continue;
    if (hasEmailOnly && job.emails.length === 0) continue;

    const hay = `${job.title} ${job.company} ${job.tags.join(" ")} ${job.summary} ${job.location}`.toLowerCase();
    if (tokens.length && !tokens.every((t) => hay.includes(t))) continue;

    const dedupeKey = `${job.company.toLowerCase()}::${job.title.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    let score = job.emails.length ? 10 : 0;
    for (const tok of tokens) {
      if (job.title.toLowerCase().includes(tok)) score += 8;
      if (job.tags.join(" ").toLowerCase().includes(tok)) score += 4;
    }
    ranked.push({ score, job });
  }

  ranked.sort((a, b) => b.score - a.score);

  return NextResponse.json(
    {
      success: true,
      totalMatches: ranked.length,
      jobs: ranked.slice(0, limit).map((x) => x.job),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    }
  );
}
