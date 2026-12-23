"use client";

import { ArrowDown, Compass } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function BigBangScene({
  onExplore,
  onViewWork,
}: {
  onExplore: () => void;
  onViewWork: () => void;
}) {
  return (
    <section
      id="big-bang"
      aria-label="Scene 02 — The Big Bang"
      className="relative flex min-h-[120vh] flex-col items-center justify-center px-6 py-28 text-center md:pr-16 lg:pr-24"
    >
      <div className="relative z-10 flex max-w-4xl flex-col items-center rounded-3xl px-5 py-8 sm:px-10">
        <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#63D9E8] uppercase">
          02 · The Big Bang · T ≈ 10⁻³² s · Metric Expansion
        </p>

        <p className="cosmic-copy-shadow mt-7 font-sans text-sm font-medium tracking-[0.42em] text-[#F4F6FF] uppercase">
          {PROFILE.shortName}
        </p>
        <p className="cosmic-copy-shadow mt-1.5 font-scientific text-[11px] tracking-[0.24em] text-[#CBD4E4] uppercase">
          {PROFILE.ecosystemLabel} · {PROFILE.shortLocation}
        </p>

        <h2 className="cosmic-heading-shadow mt-6 font-editorial text-[clamp(3rem,8vw,6.8rem)] leading-[0.94] tracking-[-0.015em] text-[#F4F6FF]">
          From a single point
          <span className="block italic text-[#63D9E8]">
            to infinite possibilities.
          </span>
        </h2>

        <p className="cosmic-copy-shadow mt-7 max-w-2xl text-base leading-relaxed text-[#CBD4E4] sm:text-lg">
          {PROFILE.heroSupporting}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={onExplore} className="cosmic-btn-primary">
            Explore My Universe <Compass className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={onViewWork} className="cosmic-btn-ghost">
            View My Work <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Verified concise telemetry row */}
        <dl className="cosmic-panel mt-14 grid w-full max-w-2xl grid-cols-3 gap-4 rounded-2xl px-6 py-5 sm:gap-10">
          <div>
            <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
              Experience
            </dt>
            <dd className="mt-1 font-editorial text-2xl text-[#F4F6FF] sm:text-3xl">
              {PROFILE.yearsExperience}
            </dd>
          </div>
          <div>
            <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
              Live Websites
            </dt>
            <dd className="mt-1 font-editorial text-2xl text-[#F4F6FF] sm:text-3xl">
              {PROFILE.websitesLive}
            </dd>
          </div>
          <div>
            <dt className="font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
              Foundation
            </dt>
            <dd className="mt-1 font-editorial text-2xl text-[#F4F6FF] sm:text-3xl">
              BSc UX
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
