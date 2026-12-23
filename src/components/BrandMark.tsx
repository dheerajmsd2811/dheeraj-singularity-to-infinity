import Link from "next/link";

export function BrandMark({
  href = "/",
  compact = false,
}: {
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 text-[#F4F6FF] focus-visible:outline-[#63D9E8]"
      aria-label="DHEERAJ — From Singularity to Infinity Home"
    >
      <svg
        viewBox="0 0 64 64"
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        fill="none"
        className="shrink-0 transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="#63D9E8"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <rect x="19" y="15" width="5.5" height="34" rx="1" fill="#63D9E8" />
        <path
          d="M29 17.5A14.5 14.5 0 0 1 29 46.5"
          stroke="#F4F6FF"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="19" cy="11" r="2" fill="#E5B96D" />
      </svg>
      <span className="font-sans text-[13px] font-medium tracking-[0.28em] text-[#F4F6FF]">
        DHEERAJ
      </span>
    </Link>
  );
}
