"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function CosmicLoader({
  ready,
  onComplete,
}: {
  ready: boolean;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"init" | "near" | "done">("init");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("done");
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase("near"), 550);
    const t2 = window.setTimeout(() => {
      if (ready) {
        setPhase("done");
        onComplete();
      }
    }, 1150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [ready, onComplete]);

  useEffect(() => {
    if (ready && phase === "near") {
      const t = window.setTimeout(() => {
        setPhase("done");
        onComplete();
      }, 420);
      return () => window.clearTimeout(t);
    }
  }, [ready, phase, onComplete]);

  const handleSkip = () => {
    setPhase("done");
    onComplete();
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#020308] text-[#F4F6FF]"
        >
          {/* Minimal radial expanding point */}
          <div className="relative flex h-28 w-28 items-center justify-center">
            <motion.span
              initial={{ scale: 0.3, opacity: 0.4 }}
              animate={{ scale: phase === "near" ? 1.85 : 1.05, opacity: phase === "near" ? 0.08 : 0.28 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-[#63D9E8]/40"
            />
            <motion.span
              initial={{ scale: 0.5, opacity: 0.7 }}
              animate={{ scale: phase === "near" ? 1.25 : 0.85, opacity: 0.55 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="absolute h-10 w-10 rounded-full bg-[#63D9E8]/15 blur-md"
            />
            <span className="h-2 w-2 rounded-full bg-[#F4F6FF] shadow-[0_0_24px_rgba(244,246,255,0.95)]" />
          </div>

          <p className="mt-6 font-scientific text-[11px] tracking-[0.26em] text-[#B8C2D4] uppercase">
            {phase === "init" ? "Initializing the universe..." : "The beginning is near."}
          </p>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-10 font-scientific text-[11px] tracking-[0.22em] text-[#9AA8BF] uppercase underline decoration-[#9AA8BF]/40 underline-offset-4 transition hover:text-[#F4F6FF]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
