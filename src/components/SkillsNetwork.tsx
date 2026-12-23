"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILL_EDGES, SKILL_NODES, type SkillNode } from "@/data/skills-network";

const CLUSTERS: Array<SkillNode["cluster"] | "All"> = [
  "All",
  "UI/UX & Visual",
  "Platforms & CMS",
  "Frontend & QA",
];

function clusterColor(cluster: SkillNode["cluster"]): string {
  switch (cluster) {
    case "UI/UX & Visual":
      return "#ECC478";
    case "Platforms & CMS":
      return "#63D9E8";
    case "Frontend & QA":
      return "#B7A6F5";
  }
}

export function SkillsNetwork() {
  const [activeId, setActiveId] = useState<string>("shopify");
  const [clusterFilter, setClusterFilter] = useState<SkillNode["cluster"] | "All">("All");

  const activeNode = useMemo(
    () => SKILL_NODES.find((n) => n.id === activeId) ?? SKILL_NODES[0],
    [activeId]
  );

  const connectedSet = useMemo(() => {
    const s = new Set<string>(activeNode.connections);
    s.add(activeNode.id);
    return s;
  }, [activeNode]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, SkillNode>();
    SKILL_NODES.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.55fr_0.95fr] lg:items-center">
      {/* Interactive molecular constellation */}
      <div className="cosmic-panel relative rounded-2xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-scientific text-[11px] tracking-[0.22em] text-[#B8C2D4] uppercase">
            Interactive Molecular Map · Select any element
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skill clusters">
            {CLUSTERS.map((c) => {
              const isSel = clusterFilter === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClusterFilter(c)}
                  className={`rounded-full border px-2.5 py-1 font-scientific text-[11px] tracking-[0.12em] transition ${
                    isSel
                      ? "border-[#63D9E8]/70 bg-[#63D9E8]/15 text-[#F4F6FF]"
                      : "border-[#CBD4E4]/22 text-[#B8C2D4]/75 hover:border-[#B8C2D4]/40 hover:text-[#F4F6FF]"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop spatial SVG orbital graph (hidden below lg so wide labels never collide!) */}
        <div className="relative hidden aspect-[16/10] w-full lg:block">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Subtle orbital probability rings */}
            <circle cx="50" cy="50" r="24" fill="none" stroke="#CBD4E4" strokeOpacity="0.12" strokeWidth="0.22" />
            <circle cx="50" cy="50" r="39" fill="none" stroke="#63D9E8" strokeOpacity="0.14" strokeWidth="0.22" strokeDasharray="1 1.4" />
            <ellipse cx="50" cy="50" rx="46" ry="30" fill="none" stroke="#B7A6F5" strokeOpacity="0.14" strokeWidth="0.22" transform="rotate(-12 50 50)" />

            {/* Molecular bond lines */}
            {SKILL_EDGES.map(([aId, bId]) => {
              const a = nodeMap.get(aId);
              const b = nodeMap.get(bId);
              if (!a || !b) return null;
              const isHighlighted = aId === activeId || bId === activeId;
              const dimByCluster =
                clusterFilter !== "All" &&
                a.cluster !== clusterFilter &&
                b.cluster !== clusterFilter;
              return (
                <line
                  key={`${aId}-${bId}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isHighlighted ? clusterColor(activeNode.cluster) : "#CBD4E4"}
                  strokeOpacity={isHighlighted ? 0.85 : dimByCluster ? 0.08 : 0.24}
                  strokeWidth={isHighlighted ? 0.42 : 0.2}
                  style={{ transition: "stroke-opacity 300ms ease, stroke 300ms ease" }}
                />
              );
            })}
          </svg>

          {/* Accessible interactive HTML node buttons positioned precisely over SVG */}
          {SKILL_NODES.map((node) => {
            const isSelected = node.id === activeId;
            const isNeighbor = connectedSet.has(node.id);
            const inCluster = clusterFilter === "All" || node.cluster === clusterFilter;
            const accent = clusterColor(node.cluster);

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                aria-pressed={isSelected}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  opacity: !inCluster && !isSelected ? 0.36 : isNeighbor ? 1 : 0.82,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 focus-visible:z-20 hover:z-20"
              >
                <span
                  className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 backdrop-blur-md transition-all duration-300"
                  style={{
                    borderColor: isSelected
                      ? accent
                      : isNeighbor
                      ? `${accent}99`
                      : "rgba(203,212,228,0.34)",
                    backgroundColor: isSelected
                      ? "rgba(5, 9, 20, 0.96)"
                      : "rgba(5, 9, 20, 0.88)",
                    boxShadow: isSelected ? `0 0 22px ${accent}52` : "0 4px 12px rgba(0,0,0,0.45)",
                  }}
                >
                  <span
                    className="inline-flex h-4 w-4 items-center justify-center rounded-full font-scientific text-[9px] font-semibold text-[#020308]"
                    style={{ backgroundColor: accent }}
                    aria-hidden="true"
                  >
                    {node.symbol}
                  </span>
                  <span className="whitespace-nowrap font-sans text-[11px] font-medium text-[#F4F6FF]">
                    {node.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Tablet & Mobile clean element matrix */}
        <div className="flex flex-wrap gap-2 lg:hidden">
          {SKILL_NODES.filter(
            (n) => clusterFilter === "All" || n.cluster === clusterFilter
          ).map((node) => {
            const isSelected = node.id === activeId;
            const isNeighbor = connectedSet.has(node.id);
            const accent = clusterColor(node.cluster);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                aria-pressed={isSelected}
                className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition"
                style={{
                  borderColor: isSelected
                    ? accent
                    : isNeighbor
                    ? `${accent}55`
                    : "rgba(184,194,212,0.18)",
                  backgroundColor: isSelected
                    ? `${accent}20`
                    : "rgba(7, 11, 22, 0.7)",
                  color: "#F4F6FF",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                {node.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected element dossier — zero fake percentages */}
      <div className="cosmic-panel rounded-2xl p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl font-scientific text-sm font-semibold text-[#020308]"
                style={{ backgroundColor: clusterColor(activeNode.cluster) }}
              >
                {activeNode.symbol}
              </span>
              <div>
                <p
                  className="font-scientific text-[11px] tracking-[0.2em] uppercase"
                  style={{ color: clusterColor(activeNode.cluster) }}
                >
                  {activeNode.cluster}
                </p>
                <h3 className="font-editorial text-3xl leading-none text-[#F4F6FF]">
                  {activeNode.label}
                </h3>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#B8C2D4]">
              {activeNode.summary}
            </p>

            <div className="mt-6 border-t border-[#CBD4E4]/18 pt-5">
              <p className="font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                Connected Elements ({activeNode.connections.length})
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeNode.connections.map((cid) => {
                  const target = nodeMap.get(cid);
                  if (!target) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => setActiveId(cid)}
                      className="rounded-full border border-[#B8C2D4]/20 bg-[#101A32]/50 px-3 py-1 font-scientific text-[11px] tracking-[0.1em] text-[#F4F6FF] transition hover:border-[#63D9E8]/60 hover:bg-[#63D9E8]/15"
                    >
                      {target.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 font-scientific text-[11px] leading-relaxed tracking-[0.06em] text-[#9AA8BF]">
              Verified capabilities from production work across India, Australia &amp; UAE.
              No arbitrary proficiency percentages.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
