import { getAllCategories, getAllPostMeta, getAllTags } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SubpageFooter } from "@/components/SubpageFooter";
import { BlogArchiveClient } from "@/components/BlogArchiveClient";

export const metadata = buildPageMetadata({
  title: "Knowledge Archive & Blog | Dheeraj Kumar",
  description:
    "Engineering notes, UI/UX reflections, Shopify lessons, and digital systems dispatches inside Dheeraj Kumar's universe.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPostMeta();
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <div className="cosmic-css-fallback min-h-screen text-[#F4F6FF]">
      <SubpageHeader active="/blog" />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-scientific text-[11px] tracking-[0.28em] text-[#63D9E8] uppercase">
          Digital Universe · Knowledge Archive
        </p>
        <h1 className="mt-4 font-editorial text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.96] text-[#F4F6FF]">
          Ideas archived in orbit.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C2D4]">
          Notes on web development, Shopify architecture, WordPress workflows, and UI/UX
          clarity — powered by a local Markdown archive with RSS and structured metadata.
        </p>

        <BlogArchiveClient posts={posts} categories={categories} tags={tags} />
      </main>
      <SubpageFooter />
    </div>
  );
}
