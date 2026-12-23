"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/data/portfolio";
import { COSMIC_CHAPTERS, getActiveChapter, type CosmicChapter } from "@/data/timeline";
import { createUniverseEngine, type UniverseController } from "@/lib/universe/engine";
import { CosmicLoader } from "./CosmicLoader";
import { CosmicTimeline } from "./CosmicTimeline";
import { ProjectShowcase } from "./ProjectShowcase";
import { SingularityScene } from "./scenes/SingularityScene";
import { BigBangScene } from "./scenes/BigBangScene";
import { MatterScene } from "./scenes/MatterScene";
import { AtomicScene } from "./scenes/AtomicScene";
import { StellarScene } from "./scenes/StellarScene";
import { ElementsScene } from "./scenes/ElementsScene";
import { WorldsScene } from "./scenes/WorldsScene";
import { LifeScene } from "./scenes/LifeScene";
import { IntelligenceScene } from "./scenes/IntelligenceScene";
import { DigitalUniverseScene } from "./scenes/DigitalUniverseScene";
import { InfinityScene } from "./scenes/InfinityScene";

gsap.registerPlugin(ScrollTrigger);

export function UniverseExperience({ postCount }: { postCount: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<UniverseController | null>(null);

  const [webglFallback, setWebglFallback] = useState(false);
  const [engineReady, setEngineReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const activeChapter = getActiveChapter(progress);

  // Detect system reduced-motion preference cleanly on mount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setMotionEnabled(false);
    }
    const onChange = (e: MediaQueryListEvent) => setMotionEnabled(!e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Initialize single continuous WebGL universe canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      setWebglFallback(true);
      setEngineReady(true);
      return;
    }

    const controller = createUniverseEngine(canvas, {
      motionEnabled,
      onWebGLUnavailable: () => setWebglFallback(true),
    });

    if (!controller) {
      setWebglFallback(true);
      setEngineReady(true);
      return;
    }

    engineRef.current = controller;
    setEngineReady(true);

    return () => {
      controller.dispose();
      engineRef.current = null;
    };
    // Intentionally initialize WebGL once; motion toggle updates uniform cleanly below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setMotionEnabled(motionEnabled);
    document.documentElement.classList.toggle("motion-calm", !motionEnabled);
  }, [motionEnabled]);

  // Master continuous scroll timeline (deterministic forward & reverse scrubbing)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        engineRef.current?.setProgress(p);
        setProgress(p);
      },
    });

    // Support direct anchor hash navigation (e.g. /#faq, /#elements)
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 250);
      }
    }

    return () => {
      trigger.kill();
    };
  }, []);

  const navigateToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleNavigateChapter = useCallback(
    (chapter: CosmicChapter) => {
      if (chapter.id === "singularity") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      navigateToSection(chapter.id);
    },
    [navigateToSection]
  );

  const handleBegin = useCallback(() => {
    engineRef.current?.triggerPulse(1.25);
    window.setTimeout(() => {
      navigateToSection("big-bang");
    }, 240);
  }, [navigateToSection]);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    engineRef.current?.setFocusOffset(
      Math.cos(project.orbitAngle) * 1.4,
      project.orbitElevation * 0.8,
      -2.1
    );
    engineRef.current?.triggerPulse(0.6);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    engineRef.current?.setFocusOffset(0, 0, 0);
  }, []);

  const handleSelectWorldIndex = useCallback((idx: number) => {
    const ang = (idx / 4) * Math.PI * 2;
    engineRef.current?.setFocusOffset(Math.cos(ang) * 0.9, Math.sin(ang) * 0.3, -0.7);
  }, []);

  const handleLoaderDone = useCallback(() => {
    engineRef.current?.triggerPulse(0.5);
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen w-full overflow-x-clip">
      <CosmicLoader ready={engineReady} onComplete={handleLoaderDone} />

      {/* Persistent full-viewport continuous universe canvas */}
      <div
        className={`pointer-events-none fixed inset-0 z-0 ${
          webglFallback ? "cosmic-css-fallback" : "bg-[#020308]"
        }`}
        aria-hidden="true"
      >
        {!webglFallback && (
          <canvas ref={canvasRef} className="block h-full w-full" />
        )}
      </div>

      {/* Subtle layered reading vignette protects foreground text contrast without obscuring the universe */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(2,3,8,0.22)_0%,rgba(2,3,8,0.46)_68%,rgba(2,3,8,0.72)_100%)]"
      />

      {/* Persistent HUD & Vertical Cosmic Timeline */}
      <CosmicTimeline
        progress={progress}
        activeChapter={activeChapter}
        motionEnabled={motionEnabled}
        onToggleMotion={() => setMotionEnabled((v) => !v)}
        onNavigateChapter={handleNavigateChapter}
      />

      {/* Single continuous narrative column — real semantic HTML for SEO & Accessibility */}
      <main id="main-content" className="relative z-10">
        <SingularityScene onBegin={handleBegin} />
        <BigBangScene
          onExplore={() => navigateToSection("matter")}
          onViewWork={() => navigateToSection("elements")}
        />
        <MatterScene />
        <AtomicScene />
        <StellarScene />
        <ElementsScene onSelectProject={handleSelectProject} />
        <WorldsScene onSelectWorldIndex={handleSelectWorldIndex} />
        <LifeScene />
        <IntelligenceScene />
        <DigitalUniverseScene postCount={postCount} />
        <InfinityScene
          onReturnTop={() => {
            engineRef.current?.triggerPulse(0.8);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </main>

      {/* Immersive morphing project showcase */}
      <ProjectShowcase project={selectedProject} onClose={handleCloseProject} />
    </div>
  );
}
