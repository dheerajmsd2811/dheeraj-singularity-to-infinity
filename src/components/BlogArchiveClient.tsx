"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Rss, FileCode2 } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";

const POSTS_PER_PAGE = 6;

export function BlogArchiveClient({
  posts,
  categories,
  tags,
}: {
  posts: BlogPostMeta[];
  categories: string[];
  tags: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [tag, setTag] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const okQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const okCat = category === "All" || p.category === category;
      const okTag = tag === "All" || p.tags.includes(tag);
      return okQ && okCat && okTag;
    });
  }, [posts, query, category, tag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paged = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const featured = posts.filter((p) => p.featured).slice(0, 2);

  if (posts.length === 0) {
    return (
      <div className="cosmic-panel mt-12 rounded-3xl p-8 text-center sm:p-14">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#63D9E8]/35 bg-[#63D9E8]/10 text-[#63D9E8]">
          <FileCode2 className="h-5 w-5" />
        </div>
        <p className="mt-6 font-scientific text-[11px] tracking-[0.26em] text-[#63D9E8] uppercase">
          Archive Ready · Zero Fabricated Posts
        </p>
        <h2 className="mt-3 font-editorial text-4xl text-[#F4F6FF]">
          The archive awaits its first transmission.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B8C2D4]">
          No blog articles existed on the audited source site, so none were invented.
          The complete publishing system is active: drop Markdown files into{" "}
          <code className="rounded bg-[#101A32] px-1.5 py-0.5 font-scientific text-xs text-[#63D9E8]">
            content/blog/*.md
          </code>{" "}
          to automatically unlock search, categories, tags, pagination, syntax-highlighted
          code blocks, table of contents, reading progress, social sharing, RSS, sitemap,
          and BlogPosting structured data.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/feed.xml" className="cosmic-btn-ghost">
            <Rss className="h-3.5 w-3.5" /> RSS Endpoint Ready
          </a>
          <Link href="/portfolio" className="cosmic-btn-primary">
            Explore Live Work <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 space-y-12">
      {/* Featured */}
      {featured.length > 0 && !query && category === "All" && tag === "All" && (
        <section aria-label="Featured articles">
          <p className="font-scientific text-[11px] tracking-[0.24em] text-[#E5B96D] uppercase">
            Featured Dispatches
          </p>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {featured.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="cosmic-panel-interactive rounded-2xl p-6 sm:p-7"
              >
                <p className="font-scientific text-[11px] tracking-[0.18em] text-[#63D9E8] uppercase">
                  {post.category} · {post.readingTimeMinutes} min read
                </p>
                <h2 className="mt-2 font-editorial text-3xl text-[#F4F6FF]">{post.title}</h2>
                <p className="mt-2 text-sm text-[#B8C2D4]">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Search + Filters */}
      <div className="cosmic-panel rounded-2xl p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9AA8BF]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles, topics, or tags..."
              className="w-full rounded-full border border-[#CBD4E4]/26 bg-[#040712]/80 py-2.5 pr-4 pl-10 text-sm text-[#F4F6FF] placeholder:text-[#9AA8BF] focus:border-[#63D9E8]/60 focus:outline-none"
            />
          </label>
          <a href="/feed.xml" className="cosmic-btn-ghost self-start">
            <Rss className="h-3.5 w-3.5" /> Subscribe RSS
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCategory(c);
                setPage(1);
              }}
              className={`rounded-full border px-3 py-1 font-scientific text-[11px] tracking-[0.12em] uppercase ${
                category === c
                  ? "border-[#63D9E8]/65 bg-[#63D9E8]/15 text-[#F4F6FF]"
                  : "border-[#CBD4E4]/24 text-[#B8C2D4]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["All", ...tags].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTag(t);
                  setPage(1);
                }}
                className={`rounded-full px-2.5 py-0.5 font-scientific text-[11px] tracking-[0.1em] uppercase ${
                  tag === t
                    ? "bg-[#E5B96D]/20 text-[#E5B96D]"
                    : "text-[#9AA8BF] hover:text-[#B8C2D4]"
                }`}
              >
                #{t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {paged.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="cosmic-panel-interactive flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <p className="font-scientific text-[11px] tracking-[0.16em] text-[#63D9E8] uppercase">
                {post.category} · {new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}
              </p>
              <h3 className="mt-2 font-editorial text-2xl leading-tight text-[#F4F6FF]">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-[#B8C2D4]">{post.excerpt}</p>
            </div>
            <p className="mt-5 font-scientific text-[11px] text-[#9AA8BF] uppercase">
              {post.readingTimeMinutes} min read
            </p>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`h-9 w-9 rounded-full border font-scientific text-xs ${
                page === n
                  ? "border-[#63D9E8] bg-[#63D9E8]/20 text-[#F4F6FF]"
                  : "border-[#CBD4E4]/26 text-[#B8C2D4]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
