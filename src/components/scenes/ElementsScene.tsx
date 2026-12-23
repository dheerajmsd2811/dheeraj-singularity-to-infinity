"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem, type ProjectRegion } from "@/data/portfolio";
import { ProjectSpecimen } from "@/components/ProjectSpecimen";

const SCOPE_FILTERS: Array<ProjectItem["shortCategory"] | "All"> = [
  "All",
  "Shopify",
  "UI/UX & Dev",
  "Development",
  "Design",
];

const REGION_FILTERS: Array<ProjectRegion | "All"> = ["All", "UAE", "India", "Australia"];

export function ElementsScene({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [scope, setScope] = useState<ProjectItem["shortCategory"] | "All">("All");
  const [region, setRegion] = useState<ProjectRegion | "All">("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const list = PROJECTS.filter((p) => {
      const okScope = scope === "All" || p.shortCategory === scope;
      const okRegion = region === "All" || p.region === region;
      return okScope && okRegion;
    });
    return showAll || scope !== "All" || region !== "All" ? list : list.slice(0, 6);
  }, [scope, region, showAll]);

  return (
    <section
      id="elements"
      aria-label="Scene 06 — The Elements of Creation"
      className="relative flex min-h-[145vh] items-center px-6 py-28 sm:px-12 md:pr-16 lg:px-16 lg:pr-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="cosmic-copy-shadow font-scientific text-[11px] tracking-[0.26em] text-[#ECC478] uppercase">
              06 · The Elements of Creation · Stellar Nucleosynthesis
            </p>
            <h2 className="cosmic-heading-shadow mt-4 font-editorial text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] text-[#F4F6FF]">
              Ideas become
              <span className="block italic text-[#ECC478]">something real.</span>
            </h2>
            <p className="cosmic-copy-shadow mt-4 text-[15px] leading-relaxed text-[#CBD4E4]">
              Selected work from 100+ live client websites forged across India, Australia,
              and the UAE. Select any formation to approach it inside the universe.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="cosmic-btn-ghost self-start whitespace-nowrap"
          >
            All 12 Formations <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Filter bar */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-y border-[#CBD4E4]/18 py-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by discipline">
            {SCOPE_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setScope(f)}
                className={`rounded-full border px-3 py-1 font-scientific text-[11px] tracking-[0.14em] uppercase transition ${
                  scope === f
                    ? "border-[#E5B96D]/70 bg-[#E5B96D]/15 text-[#F4F6FF]"
                    : "border-[#CBD4E4]/22 text-[#B8C2D4] hover:border-[#B8C2D4]/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by region">
            {REGION_FILTERS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded-full border px-3 py-1 font-scientific text-[11px] tracking-[0.14em] uppercase transition ${
                  region === r
                    ? "border-[#63D9E8]/70 bg-[#63D9E8]/15 text-[#F4F6FF]"
                    : "border-[#CBD4E4]/22 text-[#B8C2D4] hover:border-[#B8C2D4]/40"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Project formations grid */}
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="cosmic-panel-interactive group flex h-full flex-col rounded-2xl p-3 text-left"
            >
              <ProjectSpecimen project={project} />
              <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                <div>
                  <p className="text-sm leading-relaxed text-[#B8C2D4]">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#CBD4E4]/16 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="font-scientific text-[11px] tracking-[0.1em] text-[#9AA8BF] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className="inline-flex items-center gap-1 font-scientific text-[11px] tracking-[0.14em] uppercase transition group-hover:translate-x-0.5"
                    style={{ color: project.accent }}
                  >
                    Inspect <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {scope === "All" && region === "All" && !showAll && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="cosmic-btn-ghost"
            >
              Reveal Remaining {PROJECTS.length - 6} Formations
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
