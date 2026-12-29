import { blogCover, getBlogData, getSortedBlogsData } from "@/lib/markdown";
import { buildRelatedPosts } from "@/lib/related";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AUTHOR } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const postData = await getBlogData(resolvedParams.slug);
    const cover = blogCover(postData.slug);
    return buildPageMetadata({
      title: postData.seoTitle ?? postData.title,
      description: postData.description,
      path: `/blog/${postData.slug}`,
      keywords: postData.tags,
      type: "article",
      publishedTime: postData.date,
      authors: postData.author ? [postData.author] : undefined,
      image: cover ? { url: cover, width: 1200, height: 675, alt: postData.title } : undefined,
    });
  } catch {
    return {
      title: "Blog Not Found",
      robots: { index: false, follow: false },
    };
  }
}

export async function generateStaticParams() {
  const blogs = getSortedBlogsData();
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export default async function BlogPost({ params }: Props) {
  let postData;
  try {
    const resolvedParams = await params;
    postData = await getBlogData(resolvedParams.slug);
  } catch {
    notFound();
  }

  const related = buildRelatedPosts(getSortedBlogsData()).get(postData.slug) ?? [];
  const wordCount = postData.content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.round(wordCount / 200));

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: postData.title, path: `/blog/${postData.slug}` },
  ]);
  const cover = blogCover(postData.slug);
  const articleSchema = articleJsonLd({ ...postData, cover });

  return (
    <article className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, articleSchema]) }}
      />

      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--text-muted)] flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-[var(--text-primary)]">Home</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-[var(--text-primary)]">Blog</Link>
        <span>/</span>
        <span className="text-[var(--text-secondary)] truncate max-w-[260px]">{postData.title}</span>
      </nav>

      <header className="mb-10 border-b border-[var(--border)] pb-8">
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
          {postData.title}
        </h1>
        <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
          {postData.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-muted)]">
          <time dateTime={postData.date}>
            {new Date(postData.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>•</span>
          {postData.author === AUTHOR.name ? (
            <Link href={AUTHOR.path} rel="author" className="font-medium text-[var(--text-primary)] hover:text-[var(--accent)]">
              {postData.author}
            </Link>
          ) : (
            <span className="font-medium text-[var(--text-primary)]">{postData.author}</span>
          )}
          <span>•</span>
          <span>{readingMinutes} min read</span>
        </div>
        {(postData.tags ?? []).length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {postData.tags!.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {cover && (
        // Plain img: a stable, crawlable URL is what gets the cover into image search.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cover}
          alt={postData.title}
          width={1200}
          height={675}
          className="mb-10 h-auto w-full rounded-xl border border-[var(--border)]"
        />
      )}

      <div
        className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-[var(--accent)] prose-table:block prose-table:overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: postData.content }}
      />

      <section className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h2 className="text-lg font-semibold">Try Setu with your AI assistant</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
          Setu is a free{" "}
          <Link href="/email-mcp-server" className="text-[var(--accent)] underline underline-offset-4">
            email MCP server for Gmail
          </Link>
          . Connect it to Claude, ChatGPT or Cursor in about two minutes and send email from your own account.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/docs"
            className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Read setup docs
          </Link>
          <Link
            href="/tutorials"
            className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--border)] text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            Watch tutorials
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <h2 className="text-lg font-semibold mb-5">Related guides</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {related.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[var(--border-strong)] transition-colors"
              >
                <p className="text-xs text-[var(--text-muted)]">{post.date}</p>
                <h3 className="mt-1.5 text-sm font-semibold leading-snug line-clamp-2">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
