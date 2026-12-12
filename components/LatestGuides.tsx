import Link from "next/link";
import { getSortedBlogsData } from "@/lib/markdown";
import Reveal from "@/components/Reveal";

// Hand-picked, evergreen guides. Linking them from the home page gives crawlers
// and visitors a direct path into the blog.
const FEATURED = [
  "job-application-email-examples-2026",
  "how-to-connect-claude-to-gmail-mcp",
  "cold-email-templates-that-actually-get-replies",
  "how-to-prevent-cold-emails-going-to-spam-gmail",
  "job-application-email-for-freshers-samples",
  "what-is-mcp-model-context-protocol-email",
];

export default function LatestGuides() {
  const all = getSortedBlogsData();
  const posts = FEATURED.map((slug) => all.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  if (posts.length === 0) return null;

  return (
    <section
      id="guides"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-[var(--border)] scroll-mt-20"
    >
      <Reveal>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Guides for job seekers
          </h2>
          <Link
            href="/blog"
            className="text-sm font-medium text-[var(--accent)] hover:underline"
          >
            All {all.length} guides →
          </Link>
        </div>
      </Reveal>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--border-strong)] transition-colors"
          >
            <h3 className="text-base font-semibold leading-snug">{post.title}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
              {post.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
