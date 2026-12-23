"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronDown } from "lucide-react";
import { FAQS, SERVICES, type FaqItem } from "@/data/portfolio";

const FAQ_CATEGORIES: Array<FaqItem["category"]> = [
  "General",
  "Web & Process",
  "Shopify",
  "WordPress & Care",
  "UI/UX & Responsive",
];

export function DigitalUniverseScene({ postCount }: { postCount: number }) {
  const [faqCategory, setFaqCategory] = useState<FaqItem["category"]>("General");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const visibleFaqs = FAQS.filter((f) => f.category === faqCategory);

  return (
    <section
      id="digital"
      aria-label="Scene 10 — The Digital Universe"
      className="relative flex min-h-[135vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-16">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#63D9E8] uppercase">
            10 · The Digital Universe · Information Age · The Ecosystem Converges
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[0.96] text-[#F4F6FF]">
            We don&apos;t just discover worlds.
            <span className="block italic text-[#63D9E8]">We create them.</span>
          </h2>
          <p className="cosmic-copy-shadow mt-5 max-w-2xl text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            The same molecular patterns become interface components; neural pathways
            become data routes. Every capability, service, build, and note connects into
            one digital ecosystem.
          </p>
        </div>

        {/* 6 Verified Capabilities Matrix */}
        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-scientific text-[11px] tracking-[0.24em] text-[#E5B96D] uppercase">
              Ecosystem Capabilities · 6 Services
            </h3>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-scientific text-[11px] tracking-[0.18em] text-[#63D9E8] uppercase hover:underline"
            >
              Explore All Services <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <Link
                key={svc.id}
                href={`/services#${svc.id}`}
                className="cosmic-panel-interactive group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-scientific text-[11px] tracking-[0.2em] text-[#63D9E8]">
                      {svc.index}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#9AA8BF] transition group-hover:text-[#63D9E8]" />
                  </div>
                  <h4 className="mt-4 font-editorial text-3xl text-[#F4F6FF]">
                    {svc.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C2D4]">
                    {svc.summary}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#CBD4E4]/16 pt-4">
                  {svc.deliverables.slice(0, 3).map((d) => (
                    <span
                      key={d}
                      className="font-scientific text-[11px] tracking-[0.1em] text-[#9AA8BF] uppercase"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Blog / Knowledge Archive Portal */}
        <div className="cosmic-panel flex flex-col justify-between gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-scientific text-[11px] tracking-[0.24em] text-[#63D9E8] uppercase">
              <BookOpen className="h-3.5 w-3.5" /> Knowledge Archive · /blog
            </p>
            <h3 className="mt-2 font-editorial text-3xl text-[#F4F6FF] sm:text-4xl">
              Ideas, notes &amp; engineering dispatches.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B8C2D4]">
              {postCount > 0
                ? `${postCount} published ${postCount === 1 ? "article" : "articles"} available with search, categories, tags, table of contents, syntax highlighting, and RSS.`
                : "Full publishing architecture ready for Markdown articles — search, categories, tags, reading progress, syntax highlighting, RSS feed, and BlogPosting schema. Zero fabricated articles."}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/blog" className="cosmic-btn-primary">
              Open Archive <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a href="/feed.xml" className="cosmic-btn-ghost">
              RSS
            </a>
          </div>
        </div>

        {/* Dedicated FAQ Experience */}
        <div id="faq" className="scroll-mt-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-scientific text-[11px] tracking-[0.24em] text-[#E5B96D] uppercase">
                Verified FAQ · Common Questions
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#F4F6FF] sm:text-5xl">
                Clarity before we begin.
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="FAQ categories">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={faqCategory === cat}
                  onClick={() => {
                    setFaqCategory(cat);
                    const first = FAQS.find((f) => f.category === cat);
                    if (first) setOpenFaqId(first.id);
                  }}
                  className={`rounded-full border px-3 py-1 font-scientific text-[11px] tracking-[0.12em] uppercase transition ${
                    faqCategory === cat
                      ? "border-[#63D9E8]/65 bg-[#63D9E8]/14 text-[#F4F6FF]"
                      : "border-[#CBD4E4]/22 text-[#B8C2D4] hover:border-[#B8C2D4]/38"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 divide-y divide-[#CBD4E4]/16 rounded-2xl border border-[#CBD4E4]/22 bg-[#050916]/90 backdrop-blur-md">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#101A32]/35"
                  >
                    <span className="font-sans text-[15px] font-medium text-[#F4F6FF]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#63D9E8] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#B8C2D4]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
