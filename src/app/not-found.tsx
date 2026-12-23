import Link from "next/link";

export default function NotFound() {
  return (
    <div className="cosmic-css-fallback flex min-h-screen flex-col items-center justify-center px-6 text-center text-[#F4F6FF]">
      <span className="h-2.5 w-2.5 rounded-full bg-[#F4F6FF] shadow-[0_0_24px_rgba(244,246,255,0.9)]" />
      <p className="mt-8 font-scientific text-[11px] tracking-[0.3em] text-[#63D9E8] uppercase">
        404 · Uncharted Coordinate
      </p>
      <h1 className="mt-4 font-editorial text-5xl sm:text-7xl">
        Lost beyond the observable edge.
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#B8C2D4]">
        The route you requested does not exist in this universe. Return to the origin to
        continue exploring.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="cosmic-btn-primary">
          Return to Singularity
        </Link>
        <Link href="/portfolio" className="cosmic-btn-ghost">
          View Portfolio
        </Link>
      </div>
    </div>
  );
}
