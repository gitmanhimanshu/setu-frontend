import type { BlogPost } from "./markdown";

type PostMeta = Omit<BlogPost, "content">;

/** Similarity picks shown on every post. */
const PICKS = 5;
/** Every post is linked from at least this many other posts. */
const MIN_INBOUND = 4;

// "Job Search", "JobSearch" and "job-search" are the same topic.
const normalizeTag = (tag: string) => tag.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Related posts for every slug. A shared rare tag counts for more than a common
 * one, and posts that few others would pick are added to their closest matches,
 * so no guide is reachable only through the blog index.
 */
export function buildRelatedPosts(posts: PostMeta[]): Map<string, PostMeta[]> {
  const tagsOf = new Map(
    posts.map((p) => [p.slug, new Set((p.tags ?? []).map(normalizeTag))])
  );
  const tagCount = new Map<string, number>();
  for (const tags of tagsOf.values()) {
    for (const tag of tags) tagCount.set(tag, (tagCount.get(tag) ?? 0) + 1);
  }

  const score = (a: PostMeta, b: PostMeta) => {
    let total = 0;
    for (const tag of tagsOf.get(a.slug)!) {
      if (tagsOf.get(b.slug)!.has(tag)) {
        total += Math.log(1 + posts.length / tagCount.get(tag)!);
      }
    }
    return total;
  };
  const closest = (post: PostMeta) =>
    posts
      .filter((p) => p.slug !== post.slug)
      .map((p) => ({ p, s: score(post, p) }))
      .sort((a, b) => b.s - a.s || a.p.slug.localeCompare(b.p.slug))
      .map((x) => x.p);

  const related = new Map<string, PostMeta[]>();
  const inbound = new Map<string, number>(posts.map((p) => [p.slug, 0]));
  const link = (from: PostMeta, to: PostMeta) => {
    related.get(from.slug)!.push(to);
    inbound.set(to.slug, inbound.get(to.slug)! + 1);
  };

  for (const post of posts) {
    related.set(post.slug, []);
    closest(post).slice(0, PICKS).forEach((p) => link(post, p));
  }
  for (const post of posts) {
    for (const from of closest(post)) {
      if (inbound.get(post.slug)! >= MIN_INBOUND) break;
      const list = related.get(from.slug)!;
      if (list.length < PICKS + 3 && !list.includes(post)) link(from, post);
    }
  }
  return related;
}
