import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import hljs from "highlight.js";

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  featured?: boolean;
  readingTimeMinutes: number;
  coverAccent?: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
  headings: TocHeading[];
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function createMarkdownRenderer() {
  const headings: TocHeading[] = [];
  const marked = new Marked({
    breaks: false,
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const plain = text.replace(/<[^>]*>/g, "");
        const id = slugifyHeading(plain);
        if (depth >= 2 && depth <= 3) {
          headings.push({ id, text: plain, level: depth });
        }
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = lang && hljs.getLanguage(lang) ? lang : "plaintext";
        const highlighted = hljs.highlight(text, { language }).value;
        return `<pre class="cosmic-code"><div class="cosmic-code-lang">${language}</div><code class="hljs language-${language}">${highlighted}</code></pre>\n`;
      },
    },
  });
  return { marked, headings };
}

/**
 * Reads published Markdown articles from `/content/blog/*.md`.
 * Deliberately ships with zero fabricated posts because the audited source site
 * currently has no published blog articles.
 */
export function getAllPostMeta(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  const posts: BlogPostMeta[] = [];
  for (const filename of files) {
    const slug = filename.replace(/\.(md|mdx)$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    if (data.draft === true) continue;
    if (!data.title || !data.date) continue;
    posts.push({
      slug,
      title: String(data.title),
      excerpt: String(data.excerpt || content.slice(0, 160).replace(/\n/g, " ")),
      date: String(data.date),
      updated: data.updated ? String(data.updated) : undefined,
      category: String(data.category || "Notes"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      featured: Boolean(data.featured),
      readingTimeMinutes: estimateReadingTime(content),
      coverAccent: data.coverAccent ? String(data.coverAccent) : "#63D9E8",
    });
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  const candidates = [
    path.join(BLOG_DIR, `${slug}.md`),
    path.join(BLOG_DIR, `${slug}.mdx`),
  ];
  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  if (data.draft === true || !data.title || !data.date) return null;

  const { marked, headings } = createMarkdownRenderer();
  const contentHtml = marked.parse(content) as string;

  return {
    slug,
    title: String(data.title),
    excerpt: String(data.excerpt || content.slice(0, 160).replace(/\n/g, " ")),
    date: String(data.date),
    updated: data.updated ? String(data.updated) : undefined,
    category: String(data.category || "Notes"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    readingTimeMinutes: estimateReadingTime(content),
    coverAccent: data.coverAccent ? String(data.coverAccent) : "#63D9E8",
    contentHtml,
    headings,
  };
}

export function getAllCategories(): string[] {
  const posts = getAllPostMeta();
  return Array.from(new Set(posts.map((p) => p.category))).sort();
}

export function getAllTags(): string[] {
  const posts = getAllPostMeta();
  return Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
}

export function getRelatedPosts(current: BlogPostMeta, limit = 3): BlogPostMeta[] {
  const others = getAllPostMeta().filter((p) => p.slug !== current.slug);
  return others
    .map((p) => {
      const sameCategory = p.category === current.category ? 2 : 0;
      const sharedTags = p.tags.filter((t) => current.tags.includes(t)).length;
      return { p, score: sameCategory + sharedTags };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
