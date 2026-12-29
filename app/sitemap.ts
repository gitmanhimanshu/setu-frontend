import type { MetadataRoute } from "next";
import { AUTHOR, SITE_URL } from "@/lib/site";
import { blogCover, getSortedBlogsData } from "@/lib/markdown";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Only indexable public pages (excluded /dashboard and /admin, which are disallowed in robots.ts).
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/email-mcp-server`, lastModified: now, changeFrequency: "weekly", priority: 0.95, images: [`${SITE_URL}/blog-covers/email-mcp-server.jpg`] },
    { url: `${SITE_URL}${AUTHOR.path}`, lastModified: now, changeFrequency: "monthly", priority: 0.9, images: [`${SITE_URL}${AUTHOR.photo}`, `${SITE_URL}${AUTHOR.poster}`] },
    { url: `${SITE_URL}/results`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/how-it-works`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/how-to-use`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/tutorials`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/docs`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/docs/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/docs/api`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const blogs = getSortedBlogsData();
  const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => {
    const parsed = new Date(blog.date);
    const cover = blogCover(blog.slug);
    return {
      url: `${SITE_URL}/blog/${blog.slug}`,
      lastModified: Number.isNaN(parsed.getTime()) ? now : parsed,
      changeFrequency: "monthly",
      priority: 0.75,
      ...(cover ? { images: [`${SITE_URL}${cover}`] } : {}),
    };
  });

  return [...staticRoutes, ...blogRoutes];
}
