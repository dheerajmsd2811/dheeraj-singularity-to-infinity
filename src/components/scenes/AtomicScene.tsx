import { SkillsNetwork } from "@/components/SkillsNetwork";

export function AtomicScene() {
  return (
    <section
      id="atoms"
      aria-label="Scene 04 — The Atomic Age"
      className="relative flex min-h-[125vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#63D9E8] uppercase">
            04 · The Atomic Age · T ≈ 380,000 yr · Recombination
          </p>
          <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
            Individual elements.
            <span className="block italic text-[#63D9E8]">One connected system.</span>
          </h2>
          <p className="cosmic-copy-shadow mt-5 text-[15px] leading-relaxed text-[#CBD4E4] sm:text-base">
            When the universe cooled enough for neutral atoms to bind, complexity began.
            Technology becomes powerful the same way — when the right tools, structure, and
            ideas work together.
          </p>
        </div>

        <SkillsNetwork />
      </div>
    </section>
  );
}
