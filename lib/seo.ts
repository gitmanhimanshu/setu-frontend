import type { Metadata } from "next";
import { AUTHOR, SITE_URL } from "./site";

export const HOME_TITLE = "Setu — Email MCP Server for Gmail, Claude & ChatGPT";

/** One Person entity, reused everywhere by @id so search engines see one author. */
export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}${AUTHOR.path}#person`,
    name: AUTHOR.name,
    url: `${SITE_URL}${AUTHOR.path}`,
    givenName: "Himanshu",
    familyName: "Yadav",
    jobTitle: AUTHOR.jobTitle,
    image: `${SITE_URL}${AUTHOR.photo}`,
    sameAs: [AUTHOR.linkedin, AUTHOR.github, AUTHOR.leetcode],
  };
}

type PageMetaInput = {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
  /** Social card image; the site-wide card is used when omitted. */
  image?: { url: string; width: number; height: number; alt: string };
};

/**
 * Build consistent Next.js page metadata with per-route canonical URL,
 * Open Graph, and Twitter card fields so subpages never inherit `/` canonicals.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  authors,
  noIndex = false,
  image,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const description_ = trimDescription(description);
  const fullTitle = title ? `${title} | Setu` : HOME_TITLE;

  return {
    ...(title ? { title } : {}),
    description: description_,
    ...(keywords?.length ? { keywords } : {}),
    ...(authors?.length ? { authors: authors.map((name) => ({ name })) } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
    openGraph: {
      type,
      url,
      siteName: "Setu",
      title: fullTitle,
      description: description_,
      ...(image ? { images: [image] } : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && authors?.length ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: description_,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}

/** Search results cut descriptions near 160 characters. Trim on a word boundary
 *  so the snippet ends cleanly instead of mid-word. */
export function trimDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 100 ? lastSpace : cut.length).replace(/[,;:\-–—\s]+$/, "")}…`;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function articleJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  date: string;
  author?: string;
  tags?: string[];
  cover?: string;
}) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const authorName = post.author || AUTHOR.name;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    image: `${SITE_URL}${post.cover ?? "/opengraph-image"}`,
    keywords: (post.tags ?? []).join(", "),
    author:
      authorName === AUTHOR.name
        ? personJsonLd()
        : { "@type": "Organization", name: authorName, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Setu",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}
