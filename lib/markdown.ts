import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
// @ts-ignore
import html from 'remark-html';

const blogsDirectory = path.join(process.cwd(), 'content/blogs');

/** Cover made by scripts/blog-covers.py; undefined until it has been generated. */
export function blogCover(slug: string): string | undefined {
  const cover = `/blog-covers/${slug}.jpg`;
  return fs.existsSync(path.join(process.cwd(), 'public', cover)) ? cover : undefined;
}

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  date: string;
  description: string;
  content: string;
  author?: string;
  tags?: string[];
};

export function getSortedBlogsData(): Omit<BlogPost, 'content'>[] {
  if (!fs.existsSync(blogsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(blogsDirectory);
  const allBlogsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(blogsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      const matterResult = matter(fileContents);

      return {
        slug,
        title: matterResult.data.title,
        seoTitle: matterResult.data.seoTitle,
        date: matterResult.data.date,
        description: matterResult.data.description,
        author: matterResult.data.author || 'Setu Team',
        tags: matterResult.data.tags || [],
      };
    });

  return allBlogsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export async function getBlogData(slug: string): Promise<BlogPost> {
  const fullPath = path.join(blogsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const matterResult = matter(fileContents);
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(html)
    .process(matterResult.content);
    
  const contentHtml = processedContent.toString();

  return {
    slug,
    content: contentHtml,
    title: matterResult.data.title,
    seoTitle: matterResult.data.seoTitle,
    date: matterResult.data.date,
    description: matterResult.data.description,
    author: matterResult.data.author || 'Setu Team',
    tags: matterResult.data.tags || [],
  };
}
