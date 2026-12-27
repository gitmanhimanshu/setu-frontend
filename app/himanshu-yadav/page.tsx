import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getSortedBlogsData } from "@/lib/markdown";
import { breadcrumbJsonLd, buildPageMetadata, personJsonLd } from "@/lib/seo";
import { AUTHOR, CONTACT_EMAIL, MIMANASA, SITE_URL } from "@/lib/site";

const description =
  "Himanshu Yadav is the developer who built Setu, an email MCP server that lets Claude, ChatGPT and Cursor send email from your own Gmail. GitHub, LinkedIn, projects.";

export const metadata: Metadata = buildPageMetadata({
  title: "Himanshu Yadav — Developer and Creator",
  description,
  path: AUTHOR.path,
  keywords: ["Himanshu Yadav", "Himanshu Yadav Setu", "Himanshu Yadav developer", "gitmanhimanshu"],
  authors: [AUTHOR.name],
});

const profiles = [
  { label: "LinkedIn", handle: "himanshu-yadav-5ba28921b", href: AUTHOR.linkedin },
  { label: "GitHub", handle: "@gitmanhimanshu", href: AUTHOR.github },
  { label: "LeetCode", handle: "himanshuyadav45", href: AUTHOR.leetcode },
];

const projects = [
  {
    name: "Setu",
    href: "/email-mcp-server",
    body: "A hosted email MCP server. It gives AI assistants tools to find jobs, look up published hiring addresses, and send applications and follow-ups from the user's own Gmail, with send-only access.",
  },
  {
    name: MIMANASA.name,
    href: MIMANASA.site,
    body: "A digital library on the web.",
  },
  {
    name: "Context Firewall",
    href: "https://context-firewall.vercel.app/",
    body: "An upcoming developer tool about context overload in AI coding agents.",
  },
];

export default function HimanshuYadavPage() {
  const guides = getSortedBlogsData()
    .filter((post) => post.author === AUTHOR.name)
    .slice(0, 6);

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: AUTHOR.name, path: AUTHOR.path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${SITE_URL}${AUTHOR.path}`,
      name: `${AUTHOR.name}, creator of Setu`,
      mainEntity: { ...personJsonLd(), description },
    },
  ];

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <p className="text-sm font-medium text-[var(--accent)]">Creator of Setu</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight">{AUTHOR.name}</h1>
      <p className="mt-5 text-lg text-[var(--text-secondary)] leading-relaxed">
        Himanshu Yadav is a software developer who built and maintains{" "}
        <Link href="/" className="text-[var(--accent)] underline underline-offset-4">Setu</Link>, an{" "}
        <Link href="/email-mcp-server" className="text-[var(--accent)] underline underline-offset-4">
          email MCP server
        </Link>{" "}
        that lets AI assistants such as Claude, ChatGPT and Cursor send email from your own Gmail
        account, without access to read your inbox.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Profiles</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {profiles.map((profile) => (
            <li key={profile.label}>
              <a
                href={profile.href}
                target="_blank"
                rel="me noopener"
                className="block h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[var(--border-strong)] transition-colors"
              >
                <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                  {profile.label}
                  <ExternalLink size={14} aria-hidden="true" className="text-[var(--text-muted)]" />
                </span>
                <span className="mt-1 block text-xs text-[var(--text-secondary)] break-all">
                  {profile.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Email:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-[var(--accent)] underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Projects by Himanshu Yadav</h2>
        <ul className="mt-4 space-y-3">
          {projects.map((project) => (
            <li key={project.name} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-semibold">
                {project.href.startsWith("/") ? (
                  <Link href={project.href} className="hover:text-[var(--accent)]">{project.name}</Link>
                ) : (
                  <a href={project.href} target="_blank" rel="noopener" className="hover:text-[var(--accent)]">
                    {project.name}
                  </a>
                )}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">{project.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Recent guides by Himanshu Yadav</h2>
        <ul className="mt-4 divide-y divide-[var(--border)]">
          {guides.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block py-3 text-sm hover:text-[var(--accent)]">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)]">
          All guides <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
