import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPostMeta, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { PROFILE, SITE_URL } from "@/data/portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SubpageFooter } from "@/components/SubpageFooter";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";

export function generateStaticParams() {
  return getAllPostMeta().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 3);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { "@type": "Person", name: PROFILE.name, url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    keywords: post.tags.join(", "),
  };

  return (
    <div className="cosmic-css-fallback min-h-screen text-[#F4F6FF]">
      <ReadingProgressBar />
      <SubpageHeader active="/blog" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-scientific text-[11px] tracking-[0.2em] text-[#B8C2D4] uppercase hover:text-[#63D9E8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Archive
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="font-scientific text-[11px] tracking-[0.22em] text-[#63D9E8] uppercase">
            {post.category} · {post.readingTimeMinutes} min read ·{" "}
            {new Date(post.date).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="mt-3 font-editorial text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] text-[#F4F6FF]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-[#B8C2D4]">{post.excerpt}</p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_260px]">
          <article
            className="cosmic-prose max-w-none"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {post.headings.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="cosmic-panel rounded-2xl p-5"
              >
                <p className="font-scientific text-[11px] tracking-[0.2em] text-[#E5B96D] uppercase">
                  On This Page
                </p>
                <ul className="mt-3 space-y-2 text-xs text-[#B8C2D4]">
                  {post.headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                      <a href={`#${h.id}`} className="hover:text-[#63D9E8]">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="cosmic-panel rounded-2xl p-5">
              <p className="font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                Share
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-scientific text-[11px] uppercase">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    articleUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#B8C2D4]/20 px-3 py-1.5 text-[#F4F6FF] hover:border-[#63D9E8]"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(
                    articleUrl
                  )}`}
                  className="rounded-full border border-[#B8C2D4]/20 px-3 py-1.5 text-[#F4F6FF] hover:border-[#63D9E8]"
                >
                  Email
                </a>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-[#CBD4E4]/18 pt-12">
            <h2 className="font-scientific text-[11px] tracking-[0.24em] text-[#E5B96D] uppercase">
              Related Transmissions
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="cosmic-panel-interactive rounded-2xl p-5"
                >
                  <p className="font-scientific text-[11px] text-[#63D9E8] uppercase">
                    {r.category}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl text-[#F4F6FF]">{r.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <SubpageFooter />
    </div>
  );
}
