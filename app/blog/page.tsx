import Link from "next/link";
import type { Metadata } from "next";
import { getSortedBlogsData } from "@/lib/markdown";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog — AI Email Automation & Job Search Guides",
  description:
    "Guides, cold email templates, and strategies for automating job applications, recruiter outreach, and follow-ups with AI and MCP.",
  path: "/blog",
  keywords: [
    "AI email automation blog",
    "cold email templates",
    "MCP email server",
    "automate job applications",
    "recruiter outreach guide",
  ],
});

export default function BlogList() {
  const allBlogsData = getSortedBlogsData();
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Setu Blog",
    url: `${SITE_URL}/blog`,
    description:
      "Guides and strategies for AI-powered Gmail outreach, job search automation, and Model Context Protocol (MCP).",
    blogPost: allBlogsData.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
      author: { "@type": "Person", name: post.author || "Setu Team" },
    })),
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, blogSchema]) }}
      />

      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--text-muted)] flex items-center gap-2">
        <Link href="/" className="hover:text-[var(--text-primary)]">Home</Link>
        <span>/</span>
        <span className="text-[var(--text-secondary)]">Blog</span>
      </nav>

      <div className="text-center mb-14">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Setu Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)] mx-auto">
          Insights, templates, and strategies for mastering AI-powered email outreach and MCP workflows.
        </p>
      </div>

      <div className="space-y-6">
        {allBlogsData.length === 0 ? (
          <p className="text-center text-[var(--text-muted)]">No blog posts found.</p>
        ) : (
          allBlogsData.map(({ slug, date, title, description, author, tags }) => (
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
