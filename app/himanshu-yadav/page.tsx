import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getSortedBlogsData } from "@/lib/markdown";
import { breadcrumbJsonLd, buildPageMetadata, personJsonLd } from "@/lib/seo";
import { AUTHOR, CONTACT_EMAIL, MIMANASA, SITE_URL } from "@/lib/site";

const description =
  "Himanshu Yadav is a Full-Stack & GenAI Engineer from India who builds MCP servers. Creator of Setu, an email MCP server. LinkedIn, GitHub, work and projects.";

const photoAlt = `${AUTHOR.name}, ${AUTHOR.jobTitle} and creator of Setu`;

export const metadata: Metadata = buildPageMetadata({
  title: `${AUTHOR.name}: MCP Developer & GenAI Engineer`,
  description,
  path: AUTHOR.path,
  keywords: ["Himanshu Yadav", "Himanshu Yadav MCP", "Himanshu Yadav MCP server", "Himanshu Yadav LinkedIn", "Himanshu Yadav Full-Stack Engineer", "Himanshu Yadav GenAI", "Himanshu Yadav Setu", "gitmanhimanshu"],
  authors: [AUTHOR.name],
  image: { url: AUTHOR.photo, width: 1200, height: 1200, alt: photoAlt },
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
    name: "Faltu Bot",
    href: "https://faltu.mimanasa.online/",
    body: "A just-for-fun Hinglish chatbot with two browser games. It is rule-based, not an AI model: it picks from thousands of handwritten jokes and avoids repeating one to the same person.",
  },
  {
    name: "django-rmeditor",
    href: "https://pypi.org/project/django-rmeditor/",
    body: "A lightweight, self-hosted rich text editor for Django, published on PyPI.",
  },
  {
    name: "CodeStats Analyzer",
    href: "https://pypi.org/project/codestats-analyzer/",
    body: "A command-line tool, published on PyPI, that measures the complexity and quality of Python code.",
  },
  {
    name: "Context Firewall",
    href: "https://context-firewall.vercel.app/",
    body: "An upcoming developer tool about context overload in AI coding agents.",
  },
];

const mcpGuides = [
  "build-mcp-server-python-fastmcp-tutorial",
  "publish-mcp-server-to-official-registry",
  "mcp-server-security-checklist",
  "write-mcp-tool-descriptions-that-work",
  "how-to-connect-claude-to-gmail-mcp",
  "how-to-connect-chatgpt-to-gmail-mcp",
  "cursor-and-vscode-mcp-gmail-outreach",
  "how-oauth-works-for-remote-mcp-servers",
  "stateless-http-mcp-servers-production-lessons",
];

const experience = [
  {
    role: "Full-Stack GenAI Developer",
    org: "Romegamart (ROMEGA MART LLP)",
    when: "Jun 2026 – Present · Gurugram, Haryana",
    body: "Builds web and mobile features for a B2B marketplace with React, Python, Django and PostgreSQL, including a custom MCP server for the sales team.",
  },
  {
    role: "Full-Stack GenAI Developer",
    org: "PRP WEBS",
    when: "Feb 2025 – Mar 2026 · Jaipur, Rajasthan",
    body: "Built web applications with Django, Node.js, React and MongoDB, with GenAI features such as chatbots and a speech-to-text pipeline.",
  },
  {
    role: "Teaching Assistant, DSA with Java",
    org: "Apna College",
    when: "Dec 2024 – May 2025 · Remote",
    body: "Mentored students in data structures and algorithms.",
  },
];

const skills = [
  { group: "AI and GenAI", items: ["LangChain", "LangGraph", "RAG", "Multi-agent systems", "MCP servers", "OpenAI", "Claude", "Gemini"] },
  { group: "Backend", items: ["Python", "Django", "FastAPI", "Node.js", "NestJS", "REST APIs"] },
  { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "Data and DevOps", items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS"] },
];

const COLLEGE = "R R Institute of Modern Technology (AKTU), Lucknow";

export default function HimanshuYadavPage() {
  const posts = getSortedBlogsData().filter((post) => post.author === AUTHOR.name);
  const mcpPosts = posts.filter((post) => mcpGuides.includes(post.slug));
  const guides = posts.filter((post) => !mcpGuides.includes(post.slug)).slice(0, 6);

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: AUTHOR.name, path: AUTHOR.path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${SITE_URL}${AUTHOR.path}`,
      name: `${AUTHOR.name} — ${AUTHOR.jobTitle}`,
      mainEntity: {
        ...personJsonLd(),
        description,
        worksFor: { "@type": "Organization", name: "Romegamart", url: "https://romegamart.com" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "R R Institute of Modern Technology" },
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        alternateName: "gitmanhimanshu",
        knowsAbout: ["Model Context Protocol (MCP)", ...skills.flatMap((s) => s.items)],
      },
    },
  ];

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Plain img: a stable, crawlable URL is what gets the photo into image search. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={AUTHOR.photo}
        alt={photoAlt}
        width={1200}
        height={1200}
        fetchPriority="high"
        className="mb-6 h-36 w-36 rounded-2xl border border-[var(--border)] object-cover"
      />
      <p className="text-sm font-medium text-[var(--accent)]">{AUTHOR.jobTitle} · MCP server developer</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight">{AUTHOR.name}</h1>
      <p className="mt-5 text-lg text-[var(--text-secondary)] leading-relaxed">
        Himanshu Yadav is a Full-Stack &amp; GenAI Engineer from India, working as a Full-Stack GenAI Developer
        at Romegamart, and the developer who built and maintains{" "}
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
        <h2 className="text-xl font-semibold tracking-tight">MCP servers by Himanshu Yadav</h2>
        <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
          MCP (Model Context Protocol) is an open standard that lets AI assistants use outside tools.
          Himanshu Yadav built{" "}
          <Link href="/email-mcp-server" className="text-[var(--accent)] underline underline-offset-4">
            Setu, an email MCP server for Gmail
          </Link>
          , which is hosted, free, and listed in the official MCP Registry as{" "}
          <code className="break-all">io.github.gitmanhimanshu/setu-email-mcp</code>. Himanshu also
          built a custom MCP server for the sales team at Romegamart.
        </p>
        <h3 className="mt-6 text-sm font-semibold">MCP guides by Himanshu</h3>
        <ul className="mt-2 divide-y divide-[var(--border)]">
          {mcpPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block py-3 text-sm hover:text-[var(--accent)]">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Work experience</h2>
        <ul className="mt-4 space-y-3">
          {experience.map((job) => (
            <li key={job.org} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-semibold">{job.role}, {job.org}</h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{job.when}</p>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">{job.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Skills</h2>
        <dl className="mt-4 space-y-3 text-sm">
          {skills.map((skill) => (
            <div key={skill.group} className="sm:flex sm:gap-4">
              <dt className="font-semibold sm:w-40 shrink-0">{skill.group}</dt>
              <dd className="text-[var(--text-secondary)] leading-relaxed">{skill.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Education</h2>
        <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
          B.Tech in Computer Science &amp; Design, {COLLEGE}, 2021 – 2025.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Projects by Himanshu Yadav</h2>
        <Link href="/" className="mt-4 block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AUTHOR.poster}
            alt="Setu poster: ask your AI assistant and it sends from your Gmail. Setu searches job boards and deep-crawls company sites for hiring emails. Built by Himanshu Yadav, Full-Stack & GenAI Engineer."
            width={1200}
            height={1500}
            loading="lazy"
            className="h-auto w-full max-w-md rounded-xl border border-[var(--border)]"
          />
        </Link>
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
