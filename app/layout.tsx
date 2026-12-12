import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VisitTracker from "@/components/VisitTracker";
import { getSortedBlogsData } from "@/lib/markdown";
import { AUTHOR, GITHUB_URL, LIMITS, MCP_URL, PRO_PRICE_LABEL, SITE_URL, TOOLS } from "@/lib/site";

const description =
  "Setu is a 100% open-source Gmail MCP server for Claude, ChatGPT, Cursor, VS Code, and Google Antigravity IDE. Includes built-in job search across 8 free boards, 2-hop deep company email crawling (min 5 verified HR contacts), MX verification, Google Sheets CSV import, resume open tracking, and same-thread Gmail follow-ups — send-only OAuth (gmail.send), never reads your inbox.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Setu — Open-Source Gmail MCP Server, Job Search & Deep HR Crawler",
    template: "%s | Setu",
  },
  description,
  applicationName: "Setu",
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  authors: [{ name: AUTHOR.name, url: AUTHOR.github }],
  category: "Developer Tools & AI Career Automation",
  keywords: [
    "Setu Gmail MCP",
    "AI email outreach sender",
    "Built-in job search MCP",
    "Deep company HR email crawler",
    "Claude MCP for Gmail",
    "ChatGPT MCP email sender",
    "Google Antigravity IDE MCP Gmail",
    "Cursor AI Gmail connector",
    "VS Code MCP email server",
    "Remotive Arbeitnow RemoteOK Hacker News job search AI",
    "Greenhouse Lever Ashby Workable careers scraper",
    "Automate email follow-ups same thread",
    "MX record HR email verification",
    "Google Sheets to Gmail AI outreach",
    "Send-only Gmail OAuth gmail.send privacy",
    "Open source AI cold email generator",
    "Resume link open tracker without spy pixels",
    "Prompt builder for AI job applications",
    "Model Context Protocol Gmail server",
    "Firecrawl Exa Parallel LinkedIn Naukri Gmail MCP",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Setu",
    title: "Setu — Open-Source Gmail MCP Server, Job Search & Deep HR Crawler",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Setu — Open-Source Gmail MCP Server, Job Search & Deep HR Crawler",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "k4-v5fXccsaiZQ67WPoNd8aYjxqEgjcypwfM-e6MaYk",
  },
};

const CORE_CAPABILITIES = [
  "Send-only Gmail OAuth 2.1 (gmail.send scope only, zero inbox reading)",
  "Built-in free job search across 8 public sources: Remotive, Arbeitnow, Remote OK, Hacker News Who is Hiring, Jobicy, Himalayas, Working Nomads, and We Work Remotely",
  "Multi-company 2-hop deep web crawler (find_multiple_company_emails) looping until at least 5 MX-verified, uncontacted HR/hiring emails are gathered",
  "Automatic company-name-to-domain resolution via Clearbit Suggest, GitHub Public Orgs, and DuckDuckGo",
  "Obfuscated email extraction: Cloudflare data-cfemail XOR decode, data-user/data-domain, Base64 atob(), JSON-LD, Next.js RSC scripts, and SPA JS bundles",
  "Built-in ATS board & job feed extraction: Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, and BreezyHR",
  "Live DNS MX verification and duplicate send prevention (already_contacted)",
  "Role-specific resume management with public reachability checks and automated PDF attachment",
  `Paced single and batch Gmail delivery (up to ${LIMITS.perBatch} per batch, ${LIMITS.freePerDay}/day Free, ${LIMITS.proPerDay}/day Pro) with approval gates or autopilot`,
  "Privacy-friendly link-open tracking (hot, warm, opened, cold) without spy pixels and bot-prefetch filtering",
  "Same-thread Gmail follow-ups using threadId, In-Reply-To, and References headers (get_followups_due + send_followup)",
  "Public Google Sheets CSV recipient import (load_recipients_from_sheet) with MX & duplicate checks",
  "Compatible with Claude, ChatGPT, Claude Code, Cursor, VS Code, Windsurf, and Google Antigravity IDE via stateless Streamable HTTP MCP",
  "Interactive frontend Live Job Explorer (/api/jobs), Custom Prompt Builder (/how-to-use), Live Autopilot Demo (/how-it-works), and Global Search",
];

const SITE_SECTIONS = [
  { name: "Home", url: `${SITE_URL}/` },
  { name: "How it Works (Live Autopilot Demo)", url: `${SITE_URL}/how-it-works` },
  { name: "How to Use (Playbook & Prompt Builder)", url: `${SITE_URL}/how-to-use` },
  { name: "Live Frontend Job Search", url: `${SITE_URL}/how-to-use#live-search` },
  { name: "Video Tutorials", url: `${SITE_URL}/tutorials` },
  { name: "Documentation", url: `${SITE_URL}/docs` },
  { name: "MCP Tools Reference", url: `${SITE_URL}/docs/tools` },
  { name: "API Reference", url: `${SITE_URL}/docs/api` },
  { name: "Blog & Outreach Guides", url: `${SITE_URL}/blog` },
  { name: "Pricing", url: `${SITE_URL}/pricing` },
];

/* JSON-LD exposes Setu's verifiable organization, site search, navigation sections,
   all 21 MCP tools, and built-in crawling/search capabilities cleanly for search and AI crawlers. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Setu",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
      sameAs: [AUTHOR.github, GITHUB_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Setu",
      url: SITE_URL,
      description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/how-to-use?q={search_term_string}#live-search`,
        },
        "query-input": "required name=search_term_string",
      },
      hasPart: SITE_SECTIONS.map((sec) => ({
        "@type": "WebPage",
        name: sec.name,
        url: sec.url,
      })),
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Setu Gmail MCP Server",
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "Model Context Protocol (MCP) Server",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      description,
      url: SITE_URL,
      installUrl: MCP_URL,
      softwareHelp: {
        "@type": "CreativeWork",
        url: `${SITE_URL}/how-to-use`,
      },
      screenshot: `${SITE_URL}/opengraph-image`,
      featureList: CORE_CAPABILITIES,
      keywords: TOOLS.map((t) => t.name).join(", "),
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: `Free up to ${LIMITS.freePerDay} emails/day & 100% open-source self-hostable; Pro plan ${PRO_PRICE_LABEL}/30 days for ${LIMITS.proPerDay} emails/day`,
      },
      author: {
        "@type": "Person",
        name: AUTHOR.name,
        url: AUTHOR.github,
        sameAs: [AUTHOR.github, AUTHOR.linkedin],
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const searchBlogs = getSortedBlogsData().map(({ slug, title, description, tags }) => ({
    slug,
    title,
    description,
    tags,
  }));

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the stored theme before first paint, so a dark-mode reader
            never gets a white flash on load. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs Context" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full LLMs Context" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" title="Sitemap" />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--surface)] focus:border focus:border-[var(--border)]"
        >
          Skip to content
        </a>
        <VisitTracker />
        <Nav searchBlogs={searchBlogs} />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
