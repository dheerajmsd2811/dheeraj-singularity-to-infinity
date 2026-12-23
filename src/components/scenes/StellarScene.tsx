"use client";

import { useState } from "react";
import { UNIFIED_PROCESS } from "@/data/portfolio";

export function StellarScene() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="stars"
      aria-label="Scene 05 — The First Stars"
      className="relative flex min-h-[120vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#ECC478] uppercase">
            05 · The First Stars · T ≈ 100 Myr · Gravitational Ignition
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
            Complexity needs
            <span className="block italic text-[#ECC478]">structure.</span>
          </h2>
          <p className="cosmic-copy-shadow mt-5 text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            Gravity pulls scattered matter inward until light ignites. Every dependable
            digital product follows the same discipline — a clear foundation, thoughtful
            architecture, and a process that brings every component together.
          </p>
        </div>

        {/* Evolving constellation process strip (spacious at laptop widths) */}
        <div className="mt-12 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {UNIFIED_PROCESS.map((item, idx) => {
            const lit = idx <= activeStep;
            const current = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                aria-pressed={current}
                className={`group relative flex min-w-0 flex-col justify-between rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 ${
                  current
                    ? "border-[#ECC478]/85 bg-[#1B150B]/92 shadow-[0_0_32px_rgba(236,196,120,0.2)]"
                    : lit
                    ? "border-[#ECC478]/40 bg-[#070B16]/88"
                    : "border-[#CBD4E4]/18 bg-[#070B16]/80 hover:border-[#ECC478]/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-scientific text-[11px] tracking-[0.18em] ${
                      lit ? "text-[#ECC478]" : "text-[#9AA8BF]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full transition-all"
                    style={{
                      backgroundColor: current
                        ? "#F4F6FF"
                        : lit
                        ? "#E5B96D"
                        : "rgba(184,194,212,0.2)",
                      boxShadow: current ? "0 0 12px #E5B96D" : "none",
                    }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-5 font-editorial text-xl leading-tight text-[#F4F6FF]">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active ignition stage detail */}
        <div className="cosmic-panel mt-5 flex flex-col gap-3 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="font-scientific text-[11px] tracking-[0.22em] text-[#E5B96D] uppercase">
              Stage {UNIFIED_PROCESS[activeStep].step} · {UNIFIED_PROCESS[activeStep].source}
            </p>
            <h3 className="mt-1 font-editorial text-3xl text-[#F4F6FF]">
              {UNIFIED_PROCESS[activeStep].title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B8C2D4]">
              {UNIFIED_PROCESS[activeStep].detail}
            </p>
          </div>
          <span
            className="shrink-0 font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase"
            aria-hidden="true"
          >
            Luminosity {activeStep + 1} / {UNIFIED_PROCESS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
