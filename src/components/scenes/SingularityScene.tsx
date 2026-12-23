"use client";

import { ArrowDown } from "lucide-react";

export function SingularityScene({ onBegin }: { onBegin: () => void }) {
  return (
    <section
      id="singularity"
      aria-label="Scene 01 — The Singularity"
      className="relative flex min-h-[100svh] flex-col items-center justify-end px-6 pt-20 pb-10 text-center sm:pb-14 md:pr-16 lg:pr-24"
    >
      <div className="relative z-10 flex max-w-2xl flex-col items-center rounded-3xl bg-gradient-to-t from-[#020308]/92 via-[#020308]/72 to-transparent px-6 pt-10 pb-5 sm:px-10">
        <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.28em] text-[#63D9E8] uppercase">
          01 · T = 0 · 10⁻³⁵ m
        </p>

        <p className="cosmic-copy-shadow mt-3 font-scientific text-[12px] tracking-[0.22em] text-[#CBD4E4] uppercase">
          Before everything, there was a beginning.
        </p>

        <h1 className="cosmic-heading-shadow mt-3 font-editorial text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.98] tracking-[-0.01em] text-[#F4F6FF]">
          One point.
          <span className="block italic text-[#CBD4E4]">Infinite potential.</span>
        </h1>

        <p className="cosmic-copy-shadow mt-3 max-w-md font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
          Everything begins with something impossibly small.
        </p>

        <button
          type="button"
          onClick={onBegin}
          className="cosmic-btn-primary mt-6"
        >
          Begin the Journey <ArrowDown className="h-3.5 w-3.5" />
        </button>

        <p className="cosmic-copy-shadow mt-4 font-scientific text-[11px] tracking-[0.16em] text-[#9AA8BF] uppercase">
          Scroll to unfold the universe · Reverse scroll to return
        </p>
      </div>
    </section>
  );
}
