import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { INTERVIEWS, NEXT_STEPS, OTHER_REPLIES, REPLY_TOTAL } from "@/lib/results";
import { AUTHOR } from "@/lib/site";

const story = "/blog/job-search-results-with-my-own-email-mcp-server";
const cover = {
  url: "/blog-covers/job-search-results-with-my-own-email-mcp-server.jpg",
  width: 1200,
  height: 675,
  alt: "Himanshu Yadav's job search results with Setu, his own email MCP server",
};

export const metadata: Metadata = buildPageMetadata({
  title: "Job Search Results: Companies That Replied",
  description: `${REPLY_TOTAL} companies replied to job applications ${AUTHOR.name} sent with Setu, his email MCP server, and ${INTERVIEWS.length} invited him to interview. See the full list.`,
  path: "/results",
  image: cover,
});

const stats = [
  [REPLY_TOTAL, "companies replied"],
  [INTERVIEWS.length, "interview invitations"],
  [NEXT_STEPS.length, "tests, tasks, forms or calls"],
];

export default function ResultsPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Job search results", path: "/results" },
  ]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
        Companies that replied to my Setu applications
      </h1>
      <p className="mt-5 text-lg text-[var(--text-secondary)] leading-relaxed">
        I&apos;m <TextLink href={AUTHOR.path}>{AUTHOR.name}</TextLink>, and I built Setu. In September and
        October 2026 I used it for my own job search. These are the companies that wrote back, counted
        from my own Gmail.
      </p>

      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <dt className="mt-1 text-sm text-[var(--text-secondary)]">{label}</dt>
            <dd className="text-3xl font-semibold tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Invited me to interview</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {INTERVIEWS.map((name) => (
            <li key={name} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 font-medium">
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
          WhyMinds sent a letter of intent four days after my application, and I accepted it.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Asked for a next step</h2>
        <dl className="mt-5 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
          {NEXT_STEPS.map(([name, step]) => (
            <div key={name} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:justify-between">
              <dt className="font-medium">{name}</dt>
              <dd className="text-[var(--text-secondary)]">{step}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Everyone else who replied</h2>
        <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
          Most of these were not a yes. They include automatic acknowledgements, careers page links,
          requests for details, and &quot;no opening right now&quot;.
        </p>
        <ul className="mt-5 gap-x-8 sm:columns-2">
          {OTHER_REPLIES.map((name) => (
            <li key={name} className="break-inside-avoid py-1.5">{name}</li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">How to read this list</h2>
        <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
          None of these companies is a customer or partner of Setu, and none of them endorses it. They
          are places I applied to. Bounced emails are left out. This is one person&apos;s job search, so it
          does not predict what you will get.
        </p>
        <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
          <TextLink href={story}>Read what worked and what didn&apos;t</TextLink>, or{" "}
          <TextLink href="/docs">connect Setu to your assistant</TextLink>.
        </p>
      </section>
    </main>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[var(--accent)] underline underline-offset-4">
      {children}
    </Link>
  );
}
