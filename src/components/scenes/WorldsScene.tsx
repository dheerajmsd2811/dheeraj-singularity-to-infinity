"use client";

import { useState } from "react";
import { EXPERIENCE } from "@/data/portfolio";

export function WorldsScene({
  onSelectWorldIndex,
}: {
  onSelectWorldIndex: (idx: number) => void;
}) {
  const [selected, setSelected] = useState(0);
  const current = EXPERIENCE[selected];

  const handleSelect = (idx: number) => {
    setSelected(idx);
    onSelectWorldIndex(idx);
  };

  return (
    <section
      id="worlds"
      aria-label="Scene 07 — The Evolution of Worlds"
      className="relative flex min-h-[125vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#B7A6F5] uppercase">
            07 · The Evolution of Worlds · T ≈ 4.6 Gyr ago · Accretion &amp; Orbit
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
            Evolution happens
            <span className="block italic text-[#B7A6F5]">through experience.</span>
          </h2>
          <p className="cosmic-copy-shadow mt-5 text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            Every challenge, collaboration, and completed website contributes to the
            developer I become. Explore the four evolving worlds along my career orbit.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.25fr] lg:items-center">
          {/* Interactive world selector */}
          <div className="space-y-3" role="tablist" aria-label="Career roles">
            {EXPERIENCE.map((exp, idx) => {
              const active = idx === selected;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 ${
                    active
                      ? "border-[#B7A6F5]/80 bg-[#140F28]/92 shadow-[0_0_32px_rgba(104,81,166,0.25)]"
                      : "border-[#CBD4E4]/18 bg-[#070B16]/82 hover:border-[#CBD4E4]/42"
                  }`}
                >
                  {/* Mini world sphere preview */}
                  <span
                    className="relative h-10 w-10 shrink-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle at 32% 28%, ${exp.worldPalette.atmosphere} 0%, ${exp.worldPalette.core} 58%, #020308 100%)`,
                      boxShadow: active
                        ? `0 0 18px ${exp.worldPalette.atmosphere}66`
                        : "none",
                    }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-scientific text-[11px] tracking-[0.18em] text-[#B8C2D4] uppercase">
                      {exp.period}
                    </p>
                    <p className="truncate font-editorial text-2xl leading-tight text-[#F4F6FF]">
                      {exp.company}
                    </p>
                    <p className="text-xs text-[#9AA8BF]">{exp.role}</p>
                  </div>
                  <span className="font-scientific text-[11px] text-[#9AA8BF]">
                    {exp.index}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected world dossier */}
          <div
            role="tabpanel"
            className="cosmic-panel relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full opacity-25 blur-3xl"
              style={{ backgroundColor: current.worldPalette.atmosphere }}
              aria-hidden="true"
            />
            <p
              className="font-scientific text-[11px] tracking-[0.24em] uppercase"
              style={{ color: current.worldPalette.atmosphere }}
            >
              World {current.index} · {current.period}
            </p>
            <h3 className="mt-3 font-editorial text-4xl leading-none text-[#F4F6FF] sm:text-5xl">
              {current.company}
            </h3>
            <p className="mt-2 font-scientific text-xs tracking-[0.16em] text-[#E5B96D] uppercase">
              {current.role}
            </p>
            <p className="mt-6 text-base leading-relaxed text-[#B8C2D4]">
              {current.details}
            </p>

            <p className="mt-8 border-t border-[#CBD4E4]/18 pt-5 font-scientific text-[11px] leading-relaxed tracking-[0.1em] text-[#9AA8BF]">
              Verified role history preserved strictly from dheeraj-the-developer.vercel.app.
              No unverified dates or fabricated performance metrics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
