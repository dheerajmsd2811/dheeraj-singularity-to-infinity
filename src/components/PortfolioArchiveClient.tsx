"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { PROJECTS, type ProjectItem, type ProjectRegion } from "@/data/portfolio";
import { ProjectSpecimen } from "./ProjectSpecimen";
import { ProjectShowcase } from "./ProjectShowcase";

const SCOPES: Array<ProjectItem["shortCategory"] | "All"> = [
  "All",
  "Shopify",
  "UI/UX & Dev",
  "Development",
  "Design",
];
const REGIONS: Array<ProjectRegion | "All"> = ["All", "UAE", "India", "Australia"];

export function PortfolioArchiveClient() {
  const [scope, setScope] = useState<ProjectItem["shortCategory"] | "All">("All");
  const [region, setRegion] = useState<ProjectRegion | "All">("All");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          (scope === "All" || p.shortCategory === scope) &&
          (region === "All" || p.region === region)
      ),
    [scope, region]
  );

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#CBD4E4]/22 py-4">
        <div className="flex flex-wrap gap-1.5">
          {SCOPES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScope(s)}
              className={`rounded-full border px-3 py-1 font-scientific text-[11px] tracking-[0.14em] uppercase transition ${
                scope === s
                  ? "border-[#E5B96D]/70 bg-[#E5B96D]/15 text-[#F4F6FF]"
                  : "border-[#CBD4E4]/24 text-[#B8C2D4] hover:border-[#B8C2D4]/40"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1.5">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded-full border px-3 py-1 font-scientific text-[11px] tracking-[0.14em] uppercase transition ${
                  region === r
                    ? "border-[#63D9E8]/70 bg-[#63D9E8]/15 text-[#F4F6FF]"
                    : "border-[#CBD4E4]/24 text-[#B8C2D4] hover:border-[#B8C2D4]/40"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex rounded-full border border-[#CBD4E4]/24 p-0.5">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={`rounded-full p-1.5 ${
                view === "grid" ? "bg-[#F4F6FF] text-[#020308]" : "text-[#B8C2D4]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setView("index")}
              aria-label="Index view"
              className={`rounded-full p-1.5 ${
                view === "index" ? "bg-[#F4F6FF] text-[#020308]" : "text-[#B8C2D4]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              className="cosmic-panel-interactive group flex h-full flex-col rounded-2xl p-3 text-left"
            >
              <ProjectSpecimen project={p} />
              <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                <p className="text-sm leading-relaxed text-[#B8C2D4]">{p.summary}</p>
                <div className="mt-4 flex items-center justify-between border-t border-[#CBD4E4]/16 pt-3">
                  <span className="font-scientific text-[11px] tracking-[0.12em] text-[#9AA8BF] uppercase">
                    {p.region} · {p.tags[0]}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-scientific text-[11px] tracking-[0.14em] uppercase"
                    style={{ color: p.accent }}
                  >
                    Case Overview <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-8 divide-y divide-[#B8C2D4]/12 rounded-2xl border border-[#CBD4E4]/22 bg-[#070B16]/75">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              className="grid w-full grid-cols-1 gap-2 px-6 py-5 text-left transition hover:bg-[#101A32]/40 sm:grid-cols-[3rem_1.5fr_1fr_0.7fr_auto] sm:items-center sm:gap-4"
            >
              <span className="font-scientific text-[11px] text-[#9AA8BF]">{p.index}</span>
              <span className="font-editorial text-2xl text-[#F4F6FF]">{p.title}</span>
              <span className="font-scientific text-[11px] tracking-[0.12em] text-[#B8C2D4] uppercase">
                {p.category}
              </span>
              <span className="font-scientific text-[11px] tracking-[0.12em] uppercase" style={{ color: p.accent }}>
                {p.region}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#63D9E8]" />
            </button>
          ))}
        </div>
      )}

      <ProjectShowcase project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
