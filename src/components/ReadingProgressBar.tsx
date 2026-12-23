"use client";

import { useEffect, useState } from "react";

export function ReadingProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h <= 0) {
        setPct(0);
        return;
      }
      setPct(Math.max(0, Math.min(100, (window.scrollY / h) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#63D9E8] via-[#8A72CE] to-[#E5B96D] transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
