"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";

export function IntelligenceScene() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      aria-label="Scene 09 — The Age of Intelligence"
      className="relative flex min-h-[120vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#B7A6F5] uppercase">
            09 · The Age of Intelligence · Neural Signals &amp; Collaboration
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
            Knowledge is only powerful
            <span className="block italic text-[#B7A6F5]">
              when it creates something.
            </span>
          </h2>
          <p className="cosmic-copy-shadow mt-5 text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            Technology is not just about writing code. It is about understanding people,
            solving problems, and creating experiences that matter. Select any signal node
            to read authentic collaborator feedback.
          </p>
        </div>

        {/* Interactive synaptic testimonial nodes */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.35fr] lg:items-center">
          <div className="space-y-3" role="tablist" aria-label="Verified collaborator feedback">
            {TESTIMONIALS.map((t, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(idx)}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left backdrop-blur-md transition-all ${
                    isSelected
                      ? "border-[#63D9E8]/60 bg-[#0E1830]/80 shadow-[0_0_26px_rgba(99,217,232,0.14)]"
                      : "border-[#CBD4E4]/18 bg-[#070B16]/52 hover:border-[#B8C2D4]/32"
                  }`}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full transition-all"
                    style={{
                      backgroundColor: isSelected ? "#63D9E8" : "#6851A6",
                      boxShadow: isSelected ? "0 0 14px #63D9E8" : "none",
                    }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-editorial text-2xl leading-none text-[#F4F6FF]">
                      {t.author}
                    </p>
                    <p className="mt-1 font-scientific text-[11px] tracking-[0.14em] text-[#B8C2D4] uppercase">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active quote transmission */}
          <figure
            role="tabpanel"
            className="cosmic-panel relative overflow-hidden rounded-3xl p-8 sm:p-11"
          >
            <Quote
              className="h-8 w-8 text-[#63D9E8]/45"
              aria-hidden="true"
            />
            <blockquote className="mt-5 font-editorial text-2xl leading-[1.28] text-[#F4F6FF] sm:text-[2.1rem]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-between border-t border-[#CBD4E4]/18 pt-5">
              <div>
                <p className="font-sans text-sm font-medium text-[#F4F6FF]">
                  {current.author}
                </p>
                <p className="font-scientific text-[11px] tracking-[0.16em] text-[#63D9E8] uppercase">
                  {current.role} · {current.company}
                </p>
              </div>
              <span className="font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF]">
                SIGNAL {current.index} / 0{TESTIMONIALS.length}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
