import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "docs/blog");

export type PostMeta = {
  slug: string;
  title: string;
  category: string;
  date: string;
  isoDate: string;
  excerpt: string;
  author: string;
  featured: boolean;
};

export type Post = PostMeta & {
  html: string;
};

function readSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function readPost(slug: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title,
    category: data.category,
    date: data.date,
    isoDate: data.isoDate,
    excerpt: data.excerpt,
    author: data.author,
    featured: Boolean(data.featured),
    html: marked.parse(content, { async: false }),
  };
}

export function getAllPosts(): PostMeta[] {
  return readSlugs()
    .map((slug) => readPost(slug))
    .sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1))
    .map((post) => {
      const meta: PostMeta = {
        slug: post.slug,
        title: post.title,
        category: post.category,
        date: post.date,
        isoDate: post.isoDate,
        excerpt: post.excerpt,
        author: post.author,
        featured: post.featured,
      };
      return meta;
    });
}

export function getFeaturedPost(): PostMeta | undefined {
  return getAllPosts().find((p) => p.featured);
}

export function getPostBySlug(slug: string): Post | undefined {
  if (!readSlugs().includes(slug)) return undefined;
  return readPost(slug);
}
