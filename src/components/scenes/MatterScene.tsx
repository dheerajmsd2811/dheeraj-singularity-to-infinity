import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function MatterScene() {
  return (
    <section
      id="matter"
      aria-label="Scene 03 — The First Matter"
      className="relative flex min-h-[120vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#CBD4E4] uppercase">
            03 · The First Matter · T ≈ 10⁻⁶ s – 3 min · Nucleosynthesis
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
            Everything is built
            <span className="block italic text-[#CBD4E4]">from fundamentals.</span>
          </h2>
          <p className="cosmic-copy-shadow mt-6 max-w-xl text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            Strong digital experiences begin with understanding the fundamentals — logic,
            structure, problem-solving, and the ability to turn complexity into something
            useful.
          </p>

          <div className="cosmic-copy-shadow mt-7 space-y-4 text-[15px] leading-relaxed text-[#F4F6FF]/95">
            {PROFILE.aboutParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-scientific text-[11px] tracking-[0.2em] text-[#63D9E8] uppercase transition hover:gap-3"
            >
              Read Full Background <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Design Philosophy & Coordinates plate */}
        <aside className="cosmic-panel rounded-3xl p-7 sm:p-9">
          <p className="font-scientific text-[11px] tracking-[0.24em] text-[#63D9E8] uppercase">
            Core Principle · About
          </p>
          <blockquote className="mt-5 font-editorial text-3xl leading-[1.12] text-[#F4F6FF] sm:text-4xl">
            &ldquo;{PROFILE.philosophy}&rdquo;
          </blockquote>
          <p className="mt-4 font-scientific text-[11px] tracking-[0.16em] text-[#B8C2D4] uppercase">
            {PROFILE.name} · {PROFILE.education}
          </p>

          <dl className="mt-8 space-y-4 border-t border-[#CBD4E4]/18 pt-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
                Role
              </dt>
              <dd className="text-right text-[#F4F6FF]">{PROFILE.role}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
                Based In
              </dt>
              <dd className="text-right text-[#F4F6FF]">{PROFILE.location}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
                Coordinates
              </dt>
              <dd className="text-right font-scientific text-xs text-[#63D9E8]">
                {PROFILE.coordinates}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
                Markets
              </dt>
              <dd className="text-right text-[#F4F6FF]">{PROFILE.markets}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
                Born
              </dt>
              <dd className="text-right text-[#B8C2D4]">{PROFILE.dob}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
