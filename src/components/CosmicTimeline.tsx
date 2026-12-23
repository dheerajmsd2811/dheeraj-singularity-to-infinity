"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Pause, Play, X, ArrowUpRight } from "lucide-react";
import { COSMIC_CHAPTERS, PROGRESS_RAIL_LABELS, type CosmicChapter } from "@/data/timeline";
import { BrandMark } from "./BrandMark";

interface CosmicTimelineProps {
  progress: number;
  activeChapter: CosmicChapter;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onNavigateChapter: (chapter: CosmicChapter) => void;
}

const ROUTE_LINKS = [
  { label: "Home — The Universe", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects (12 Builds)", href: "/portfolio" },
  { label: "Services & Process", href: "/services" },
  { label: "Blog — Knowledge Archive", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function CosmicTimeline({
  progress,
  activeChapter,
  motionEnabled,
  onToggleMotion,
  onNavigateChapter,
}: CosmicTimelineProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Keep HUD legible even at opening stillness so brand, epoch, and Index are always clear
  const hudActive = progress > 0.035 || menuOpen;
  const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100)
    .toString()
    .padStart(2, "0");

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* Minimal top scientific HUD — NO conventional horizontal navbar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-gradient-to-b from-[#020308]/88 via-[#020308]/42 to-transparent px-5 py-4 transition-opacity duration-500 sm:px-8 sm:py-5">
        <div className="pointer-events-auto">
          <BrandMark href="/" compact />
        </div>

        {/* Minimal scientific epoch & scale readout (center desktop) */}
        <div className="hidden items-center gap-4 rounded-full border border-[#CBD4E4]/22 bg-[#040814]/82 px-4 py-1.5 backdrop-blur-md lg:flex">
          <span className="font-scientific text-[11px] tracking-[0.18em] text-[#63D9E8] uppercase">
            {activeChapter.index} · {activeChapter.shortLabel}
          </span>
          <span className="h-3 w-px bg-[#CBD4E4]/25" aria-hidden="true" />
          <span className="font-scientific text-[11px] tracking-[0.1em] text-[#F4F6FF]/90">
            {activeChapter.epoch}
          </span>
          <span className="h-3 w-px bg-[#CBD4E4]/25" aria-hidden="true" />
          <span className="font-scientific text-[11px] tracking-[0.1em] text-[#ECC478]">
            {activeChapter.scale}
          </span>
        </div>

        {/* Right controls: Progress %, Motion toggle, Cosmic Index Menu */}
        <div className="pointer-events-auto flex items-center gap-2">
          <span
            className="hidden rounded-full border border-[#CBD4E4]/24 bg-[#040814]/82 px-3 py-1.5 font-scientific text-[11px] tracking-[0.16em] text-[#F4F6FF] backdrop-blur-md sm:inline-block"
            aria-label={`Universe progression ${pct} percent`}
          >
            {pct}%
          </span>
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionEnabled ? "Pause ambient motion" : "Resume ambient motion"}
            aria-pressed={!motionEnabled}
            title={motionEnabled ? "Calm / pause motion" : "Resume full motion"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD4E4]/26 bg-[#040814]/84 text-[#F4F6FF] backdrop-blur-md transition hover:border-[#63D9E8]/70 hover:text-[#63D9E8]"
          >
            {motionEnabled ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open Cosmic Index menu"
            aria-expanded={menuOpen}
            className="flex h-9 items-center gap-2 rounded-full border border-[#CBD4E4]/32 bg-[#040814]/86 px-3.5 font-scientific text-[11px] tracking-[0.16em] text-[#F4F6FF] uppercase backdrop-blur-md transition hover:border-[#63D9E8]/70"
          >
            <Menu className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Index</span>
          </button>
        </div>
      </header>

      {/* Desktop Right-Edge Vertical THE COSMIC TIMELINE */}
      <nav
        aria-label="The Cosmic Timeline"
        className={`fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 transition-opacity duration-500 md:flex lg:right-6 ${
          hudActive ? "opacity-100" : "opacity-80 hover:opacity-100"
        }`}
      >
        <div className="pointer-events-none absolute top-2 right-[5px] bottom-2 w-px bg-[#CBD4E4]/24" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-2 right-[5px] w-px bg-gradient-to-b from-[#F4F6FF] via-[#63D9E8] to-[#ECC478] transition-all duration-150"
          style={{ height: `calc(${Math.max(2, Math.min(100, progress * 100))}% - 12px)` }}
          aria-hidden="true"
        />

        {COSMIC_CHAPTERS.map((ch) => {
          const active = activeChapter.id === ch.id;
          const passed = progress >= ch.start;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigateChapter(ch)}
              aria-current={active ? "step" : undefined}
              className="group relative flex items-center gap-2.5 py-0.5 text-right focus-visible:outline-[#63D9E8]"
            >
              <span
                className={`rounded-full border px-2.5 py-0.5 font-scientific text-[11px] tracking-[0.14em] uppercase backdrop-blur-md transition-all duration-200 ${
                  active
                    ? "border-[#63D9E8]/65 bg-[#050916]/94 text-[#F4F6FF] opacity-100 shadow-lg"
                    : "border-[#CBD4E4]/16 bg-[#050916]/88 text-[#CBD4E4] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                }`}
              >
                {ch.index} · {ch.shortLabel}
              </span>
              <span
                className="relative z-10 block rounded-full transition-all duration-300"
                style={{
                  width: active ? 11 : 7,
                  height: active ? 11 : 7,
                  backgroundColor: active
                    ? ch.accent
                    : passed
                    ? "#CBD4E4"
                    : "rgba(203,212,228,0.42)",
                  boxShadow: active ? `0 0 14px ${ch.accent}` : "none",
                }}
              />
            </button>
          );
        })}
      </nav>

      {/* Bottom persistent subtle evolution rail (XL+ so it never collides with ORIGIN pill) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-30 hidden justify-center px-40 transition-opacity duration-500 xl:flex ${
          progress > 0.04 ? "opacity-95" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-2.5 rounded-full border border-[#CBD4E4]/20 bg-[#040814]/82 px-5 py-1.5 backdrop-blur-md">
          {PROGRESS_RAIL_LABELS.map((item, idx) => {
            const chapter = COSMIC_CHAPTERS.find((c) => c.id === item.id)!;
            const reached = progress >= chapter.start;
            return (
              <div key={item.id} className="flex items-center gap-2.5">
                <span
                  className={`font-scientific text-[11px] tracking-[0.14em] transition-colors ${
                    activeChapter.id === item.id
                      ? "text-[#63D9E8]"
                      : reached
                      ? "text-[#F4F6FF]/90"
                      : "text-[#9AA8BF]"
                  }`}
                >
                  {item.label}
                </span>
                {idx < PROGRESS_RAIL_LABELS.length - 1 && (
                  <span className="text-[11px] text-[#9AA8BF]/60">→</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile compact bottom chapter pill */}
      <div className="fixed right-4 bottom-4 z-30 transition-opacity duration-300 md:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#CBD4E4]/28 bg-[#040814]/90 px-3.5 py-2 font-scientific text-[11px] tracking-[0.12em] text-[#F4F6FF] uppercase backdrop-blur-md"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activeChapter.accent, boxShadow: `0 0 10px ${activeChapter.accent}` }}
            aria-hidden="true"
          />
          {activeChapter.index} · {activeChapter.shortLabel}
          <span className="text-[#CBD4E4]">{pct}%</span>
        </button>
      </div>

      {/* Cosmic Index Drawer / Modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Cosmic Index Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-[#020308]/95 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#CBD4E4]/18 px-6 py-5 sm:px-10">
              <BrandMark href="/" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close Cosmic Index"
                className="flex items-center gap-2 rounded-full border border-[#B8C2D4]/24 px-4 py-2 font-scientific text-[11px] tracking-[0.18em] text-[#F4F6FF] uppercase hover:border-[#63D9E8]/60"
              >
                Close <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mx-auto grid w-full max-w-6xl flex-1 gap-10 overflow-y-auto px-6 py-10 sm:px-10 md:grid-cols-[1.35fr_0.85fr]">
              {/* Chapters */}
              <div>
                <p className="font-scientific text-[11px] tracking-[0.24em] text-[#63D9E8] uppercase">
                  The Cosmic Timeline · 11 Chapters
                </p>
                <ol className="mt-5 grid gap-2 sm:grid-cols-2">
                  {COSMIC_CHAPTERS.map((ch) => (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateChapter(ch);
                          setMenuOpen(false);
                        }}
                        className="group flex w-full items-start gap-3.5 rounded-xl border border-[#CBD4E4]/16 bg-[#070B16]/50 px-4 py-3 text-left transition hover:border-[#63D9E8]/45 hover:bg-[#101A32]/50"
                      >
                        <span
                          className="mt-0.5 font-scientific text-[11px] tracking-[0.12em]"
                          style={{ color: ch.accent }}
                        >
                          {ch.index}
                        </span>
                        <div>
                          <p className="font-editorial text-2xl leading-none text-[#F4F6FF]">
                            {ch.title}
                          </p>
                          <p className="mt-1 font-scientific text-[11px] tracking-[0.12em] text-[#9AA8BF] uppercase">
                            {ch.portfolioRole}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Dedicated Pages */}
              <div className="border-t border-[#CBD4E4]/18 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
                <p className="font-scientific text-[11px] tracking-[0.24em] text-[#E5B96D] uppercase">
                  Direct Coordinates · Routes
                </p>
                <ul className="mt-5 space-y-2.5">
                  {ROUTE_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl border border-[#CBD4E4]/16 px-4 py-3.5 text-sm text-[#F4F6FF] transition hover:border-[#63D9E8]/45 hover:bg-[#101A32]/40"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#9AA8BF] transition group-hover:text-[#63D9E8]" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
                  <Link
                    href="/#faq"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-[#CBD4E4]/26 px-3 py-1.5 font-scientific text-[11px] tracking-[0.14em] text-[#B8C2D4] uppercase hover:border-[#63D9E8]/50 hover:text-[#F4F6FF]"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/#testimonials"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-[#CBD4E4]/26 px-3 py-1.5 font-scientific text-[11px] tracking-[0.14em] text-[#B8C2D4] uppercase hover:border-[#63D9E8]/50 hover:text-[#F4F6FF]"
                  >
                    Testimonials
                  </Link>
                  <Link
                    href="/#education"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-[#CBD4E4]/26 px-3 py-1.5 font-scientific text-[11px] tracking-[0.14em] text-[#B8C2D4] uppercase hover:border-[#63D9E8]/50 hover:text-[#F4F6FF]"
                  >
                    Education
                  </Link>
                  <a
                    href="/feed.xml"
                    className="rounded-full border border-[#CBD4E4]/26 px-3 py-1.5 font-scientific text-[11px] tracking-[0.14em] text-[#B8C2D4] uppercase hover:border-[#63D9E8]/50 hover:text-[#F4F6FF]"
                  >
                    RSS Feed
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
