import type { ProjectItem } from "@/data/portfolio";

/**
 * Art-directed architectural preview plate for each verified project.
 * The audited live site's `/assets/uploads/...` screenshots return HTTP 404,
 * so this renders an honest, zero-broken-asset visual specimen displaying each
 * project's real domain, kicker, region, and archetype geometry.
 */
export function ProjectSpecimen({
  project,
  size = "card",
}: {
  project: ProjectItem;
  size?: "card" | "hero";
}) {
  const isHero = size === "hero";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#CBD4E4]/22 ${
        isHero ? "aspect-[16/9]" : "aspect-[16/10]"
      }`}
      style={{
        background: `radial-gradient(circle at 75% 22%, ${project.accent}28 0%, transparent 55%), radial-gradient(circle at 18% 85%, ${project.accent}16 0%, transparent 55%), ${project.surfaceTint}`,
      }}
      aria-label={`${project.title} visual architecture specimen`}
    >
      {/* Subtle coordinate grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
        viewBox="0 0 400 250"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${project.id}-${size}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#B8C2D4"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#grid-${project.id}-${size})`} />
      </svg>

      {/* Archetype geometric formation */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-65"
        viewBox="0 0 400 250"
        aria-hidden="true"
      >
        {project.archetype === "retail" && (
          <g stroke={project.accent} strokeWidth="0.8" fill="none">
            <rect x="242" y="42" width="110" height="145" rx="6" opacity="0.6" />
            <rect x="256" y="58" width="82" height="72" rx="3" fill={project.accent} fillOpacity="0.08" />
            <line x1="256" y1="146" x2="312" y2="146" />
            <line x1="256" y1="158" x2="294" y2="158" opacity="0.6" />
            <circle cx="326" cy="171" r="6" fill={project.accent} fillOpacity="0.35" />
          </g>
        )}
        {project.archetype === "creative" && (
          <g stroke={project.accent} strokeWidth="0.8" fill="none">
            <circle cx="305" cy="122" r="62" opacity="0.35" />
            <circle cx="305" cy="122" r="38" opacity="0.55" strokeDasharray="4 4" />
            <ellipse cx="305" cy="122" rx="78" ry="26" transform="rotate(-18 305 122)" opacity="0.5" />
            <circle cx="305" cy="122" r="6" fill={project.accent} fillOpacity="0.7" />
          </g>
        )}
        {project.archetype === "enterprise" && (
          <g stroke={project.accent} strokeWidth="0.8" fill="none">
            <path d="M232 162 L278 122 L322 140 L368 82" opacity="0.75" />
            <rect x="236" y="56" width="128" height="128" rx="4" opacity="0.28" />
            <circle cx="278" cy="122" r="4" fill={project.accent} />
            <circle cx="322" cy="140" r="4" fill={project.accent} />
            <circle cx="368" cy="82" r="4" fill={project.accent} />
          </g>
        )}
        {project.archetype === "editorial" && (
          <g stroke={project.accent} strokeWidth="0.8" fill="none">
            <rect x="240" y="48" width="124" height="148" opacity="0.38" />
            <line x1="256" y1="86" x2="348" y2="86" strokeWidth="1.4" />
            <line x1="256" y1="100" x2="328" y2="100" opacity="0.6" />
            <rect x="256" y="116" width="92" height="62" fill={project.accent} fillOpacity="0.09" />
          </g>
        )}
        {project.archetype === "industrial" && (
          <g stroke={project.accent} strokeWidth="0.8" fill="none">
            <polygon points="304,58 358,89 358,151 304,182 250,151 250,89" opacity="0.48" />
            <polygon points="304,80 338,100 338,140 304,160 270,140 270,100" opacity="0.32" />
            <circle cx="304" cy="120" r="5" fill={project.accent} />
          </g>
        )}
        {project.archetype === "healthcare" && (
          <g stroke={project.accent} strokeWidth="0.8" fill="none">
            <circle cx="304" cy="122" r="56" opacity="0.32" />
            <path d="M276 122 C288 94, 320 94, 332 122 C320 150, 288 150, 276 122 Z" opacity="0.6" fill={project.accent} fillOpacity="0.08" />
            <line x1="304" y1="102" x2="304" y2="142" opacity="0.7" />
            <line x1="284" y1="122" x2="324" y2="122" opacity="0.7" />
          </g>
        )}
      </svg>

      {/* Top specimen browser bar */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[#CBD4E4]/16 bg-[#020308]/80 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#CBD4E4]/55" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#CBD4E4]/35" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#CBD4E4]/35" />
        </div>
        <span className="font-scientific text-[11px] tracking-[0.06em] text-[#CBD4E4]">
          {project.domain}
        </span>
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: project.accent, boxShadow: `0 0 10px ${project.accent}` }}
          aria-hidden="true"
        />
      </div>

      {/* Smooth readability gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020308]/92 via-[#020308]/45 to-transparent"
      />

      {/* Editorial project plate footer */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5 pt-14 sm:p-6">
        <p
          className="font-scientific text-[11px] tracking-[0.16em] uppercase"
          style={{ color: project.accent }}
        >
          {project.index} · {project.region} · {project.shortCategory}
        </p>
        <p
          className={`cosmic-heading-shadow mt-1.5 font-editorial leading-none text-[#F4F6FF] ${
            isHero ? "text-3xl sm:text-5xl" : "text-2xl sm:text-[1.95rem]"
          }`}
        >
          {project.title}
        </p>
        <p className="mt-1.5 max-w-[78%] text-xs text-[#CBD4E4]">{project.kicker}</p>
      </div>
    </div>
  );
}
