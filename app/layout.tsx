import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VisitTracker from "@/components/VisitTracker";
import { getSortedBlogsData } from "@/lib/markdown";
import { AUTHOR, SITE_URL } from "@/lib/site";

const description =
  "Setu is an AI-powered Model Context Protocol (MCP) server that lets Claude, ChatGPT, and Cursor automate email outreach and follow-ups directly from your Gmail. Built for job seekers, recruiters, and professionals. 100% secure, send-only access.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Setu — Automate Email Outreach with AI via Gmail MCP",
    template: "%s | Setu AI Assistant",
  },
  description,
  applicationName: "Setu",
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  authors: [{ name: AUTHOR.name, url: AUTHOR.github }],
  keywords: [
    "AI email outreach sender",
    "Automate job search with AI",
    "Automate recruiting with AI",
    "Automate email follow-ups",
    "AI follow-up sender",
    "Send emails with Claude",
    "Claude MCP for Gmail",
    "ChatGPT MCP email sender",
    "AI Career Assistant",
    "Model Context Protocol",
    "MCP server",
    "Gmail API AI automation",
    "Cursor AI Gmail connector",
    "Automated outreach sender",
    "Automate job applications on LinkedIn",
    "Naukri automated job apply tool",
    "LinkedIn email extractor AI",
    "Open source AI email sender",
    "Send cold emails with ChatGPT",
    "Firecrawl AI web scraping jobs",
    "AI resume tailored applications",
    "AI job seeker tools 2026",
    "Free AI cold email generator",
    "Automate LinkedIn jobs AI",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Setu",
    title: "Setu — Automate Email Outreach with AI via Gmail MCP",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Setu — Automate Email Outreach with AI via Gmail MCP",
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

/* JSON-LD describes only what's verifiable: the organization, site, software, and author.
   No invented ratings or review counts. */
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
        url: `${SITE_URL}/logo.png`,
      },
      sameAs: [AUTHOR.github, "https://github.com/gitmanhimanshu/Email_automation"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Setu",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Setu",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      description,
      url: SITE_URL,
      screenshot: `${SITE_URL}/opengraph-image`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free tier available; Pro plan $5/month",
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
