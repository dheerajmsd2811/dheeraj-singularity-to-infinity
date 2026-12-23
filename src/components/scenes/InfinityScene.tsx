"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";

export function InfinityScene({ onReturnTop }: { onReturnTop: () => void }) {
  const focusContact = () => {
    const el = document.getElementById("contact-name");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => el?.focus(), 500);
  };

  return (
    <section
      id="infinity"
      aria-label="Scene 11 — Infinity"
      className="relative flex min-h-[150vh] flex-col justify-between px-6 pt-28 pb-24 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Grand converging headline */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.3em] text-[#ECC478] uppercase">
            11 · Infinity · Now → ∞
          </p>
          <h2 className="cosmic-heading-shadow mt-5 font-editorial text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.94] text-[#F4F6FF]">
            The universe is still expanding.
            <span className="mt-1 block italic text-[#63D9E8]">So am I.</span>
          </h2>
          <p className="cosmic-copy-shadow mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#CBD4E4]">
            I believe every idea is the beginning of something bigger. The next creation
            could start with a conversation.
          </p>
          <p className="mt-6 font-scientific text-[11px] tracking-[0.26em] text-[#F4F6FF] uppercase">
            Let&apos;s create what comes next.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={focusContact}
              className="cosmic-btn-primary"
            >
              Start Something New <Sparkles className="h-3.5 w-3.5" />
            </button>
            <Link href="/contact" className="cosmic-btn-ghost">
              Dedicated Contact Page <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <aside className="cosmic-panel space-y-6 rounded-2xl p-6 sm:p-8">
            <div>
              <p className="font-scientific text-[11px] tracking-[0.24em] text-[#63D9E8] uppercase">
                Direct Channels
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C2D4]">
                {PROFILE.availability}
              </p>
            </div>

            <div className="space-y-4 border-t border-[#CBD4E4]/18 pt-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-start gap-3 text-sm text-[#F4F6FF] transition hover:text-[#63D9E8]"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#63D9E8]" />
                <span>
                  <span className="block font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
                    Email
                  </span>
                  {PROFILE.email}
                </span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-start gap-3 text-sm text-[#F4F6FF] transition hover:text-[#63D9E8]"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B96D]" />
                <span>
                  <span className="block font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
                    Phone
                  </span>
                  {PROFILE.phone}
                </span>
              </a>

              <a
                href={PROFILE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-[#F4F6FF] transition hover:text-[#63D9E8]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B7A6F5]" />
                <span>
                  <span className="block font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
                    Location · {PROFILE.coordinates}
                  </span>
                  {PROFILE.location}
                </span>
              </a>
            </div>

            <div className="border-t border-[#CBD4E4]/18 pt-5">
              <p className="font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                Verified Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#B8C2D4]/20 px-3.5 py-1.5 font-scientific text-[11px] tracking-[0.12em] text-[#F4F6FF] transition hover:border-[#63D9E8]/55 hover:text-[#63D9E8]"
                  >
                    {s.label} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <ContactForm />
        </div>
      </div>

      {/* Poetic return to the singular pulsing point */}
      <footer className="mx-auto mt-28 flex max-w-2xl flex-col items-center text-center">
        <button
          type="button"
          onClick={onReturnTop}
          aria-label="Return to the Singularity"
          className="group flex flex-col items-center gap-5 focus-visible:outline-[#63D9E8]"
        >
          <span className="relative flex h-12 w-12 items-center justify-center">
            <span className="animate-singularity-pulse absolute inset-0 rounded-full border border-[#F4F6FF]/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4F6FF] shadow-[0_0_24px_rgba(244,246,255,0.95)] transition group-hover:scale-125" />
          </span>
          <span className="font-scientific text-[11px] tracking-[0.28em] text-[#B8C2D4] uppercase group-hover:text-[#63D9E8]">
            Return to the Singularity ↑
          </span>
        </button>

        <p className="mt-8 font-editorial text-xl italic text-[#B8C2D4]/85">
          The journey ends where it began — yet the universe is never quite the same.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-5 font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
          <Link href="/about" className="hover:text-[#F4F6FF]">About</Link>
          <Link href="/portfolio" className="hover:text-[#F4F6FF]">Portfolio</Link>
          <Link href="/services" className="hover:text-[#F4F6FF]">Services</Link>
          <Link href="/blog" className="hover:text-[#F4F6FF]">Blog</Link>
          <Link href="/contact" className="hover:text-[#F4F6FF]">Contact</Link>
          <a href="/feed.xml" className="hover:text-[#63D9E8]">RSS</a>
        </div>
        <p className="mt-5 font-scientific text-[11px] text-[#9AA8BF]/75">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.shortLocation}
        </p>
      </footer>
    </section>
  );
}
