import { GraduationCap } from "lucide-react";
import { DISCIPLINES, EDUCATION } from "@/data/portfolio";

export function LifeScene() {
  const degree = EDUCATION[0];

  return (
    <section
      id="education"
      aria-label="Scene 08 — The Emergence of Life"
      className="relative flex min-h-[120vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#63D9E8] uppercase">
            08 · The Emergence of Life · T ≈ 3.8 Gyr ago · Organized Systems
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
            The ability to learn
            <span className="block italic text-[#63D9E8]">changes everything.</span>
          </h2>
          <p className="cosmic-copy-shadow mt-5 text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            Growth comes from curiosity, experimentation, and the willingness to keep
            learning. Formal study laid the nucleus — real client builds grew it into a
            living practice across design, commerce, and engineering.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_1.2fr]">
          {/* Verified degree card */}
          <article className="cosmic-panel flex flex-col justify-between rounded-3xl p-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#63D9E8]/35 bg-[#63D9E8]/12 text-[#63D9E8]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <p className="mt-6 font-scientific text-[11px] tracking-[0.22em] text-[#63D9E8] uppercase">
                Verified Academic Foundation · {degree.period}
              </p>
              <h3 className="mt-2 font-editorial text-3xl leading-tight text-[#F4F6FF] sm:text-4xl">
                {degree.degree}
              </h3>
              <p className="mt-1 font-scientific text-xs tracking-[0.14em] text-[#B8C2D4] uppercase">
                {degree.institution}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-[#B8C2D4]">
                {degree.details}
              </p>
            </div>
            <p className="mt-8 border-t border-[#CBD4E4]/18 pt-4 font-scientific text-[11px] leading-relaxed text-[#9AA8BF]">
              Only verified credentials listed on the live portfolio are shown; no
              unverified external certifications are fabricated.
            </p>
          </article>

          {/* 3 Core Disciplines */}
          <div className="grid gap-4">
            {DISCIPLINES.map((disc) => (
              <article key={disc.index} className="cosmic-panel rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-scientific text-[11px] tracking-[0.2em] text-[#E5B96D] uppercase">
                      Discipline {disc.index}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl text-[#F4F6FF] sm:text-3xl">
                      {disc.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8C2D4]">
                  {disc.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {disc.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#CBD4E4]/26 px-3 py-1 font-scientific text-[11px] tracking-[0.08em] text-[#F4F6FF]/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
