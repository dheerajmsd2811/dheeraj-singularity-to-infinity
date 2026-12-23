"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Layers, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectSpecimen } from "./ProjectSpecimen";

export function ProjectShowcase({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#020308]/86 p-4 backdrop-blur-xl sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="cosmic-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-10"
            style={{
              boxShadow: `0 0 80px ${project.accent}18, inset 0 1px 0 rgba(244,246,255,0.08)`,
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Return to universe"
              className="absolute top-5 right-5 inline-flex items-center gap-2 rounded-full border border-[#B8C2D4]/25 bg-[#070B16]/80 px-3.5 py-2 font-scientific text-[11px] tracking-[0.16em] text-[#B8C2D4] uppercase transition hover:border-[#63D9E8]/60 hover:text-[#F4F6FF]"
            >
              Return <X className="h-3.5 w-3.5" />
            </button>

            <div className="pr-24">
              <p
                className="font-scientific text-[11px] tracking-[0.24em] uppercase"
                style={{ color: project.accent }}
              >
                Formation {project.index} · {project.region} · {project.category}
              </p>
              <h3
                id="showcase-title"
                className="mt-2 font-editorial text-4xl leading-none text-[#F4F6FF] sm:text-6xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-[#B8C2D4]">{project.kicker}</p>
            </div>

            <div className="mt-7">
              <ProjectSpecimen project={project} size="hero" />
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.45fr_0.95fr]">
              <div className="space-y-5">
                <div>
                  <h4 className="font-scientific text-[11px] tracking-[0.22em] text-[#9AA8BF] uppercase">
                    Project Overview
                  </h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#F4F6FF]/90">
                    {project.description}
                  </p>
                </div>
                <div>
                  <h4 className="font-scientific text-[11px] tracking-[0.22em] text-[#9AA8BF] uppercase">
                    Role &amp; Contribution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C2D4]">
                    {project.roleNote}
                  </p>
                </div>
              </div>

              <div className="space-y-5 border-t border-[#CBD4E4]/18 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
                <div>
                  <p className="flex items-center gap-2 font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                    <Globe className="h-3.5 w-3.5 text-[#63D9E8]" /> Region &amp; Domain
                  </p>
                  <p className="mt-1.5 text-sm text-[#F4F6FF]">
                    {project.region} · {project.domain}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                    <Layers className="h-3.5 w-3.5 text-[#E5B96D]" /> Elements Used
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#B8C2D4]/20 px-3 py-1 font-scientific text-[11px] tracking-[0.1em] text-[#B8C2D4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cosmic-btn-primary w-full"
                  >
                    Visit Live Website <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <p className="mt-2.5 font-scientific text-[11px] text-[#9AA8BF]">
                    No public source repository listed for this client build.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
