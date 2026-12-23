import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { BrandMark } from "./BrandMark";

export function SubpageFooter() {
  return (
    <footer className="relative border-t border-[#CBD4E4]/18 bg-[#020308]/90 px-5 py-14 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <BrandMark href="/" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8C2D4]">
            {PROFILE.name} — {PROFILE.role} based in {PROFILE.shortLocation}. Building clear,
            dependable websites, Shopify stores, and WordPress platforms across {PROFILE.markets}.
          </p>
          <p className="mt-3 font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
            {PROFILE.coordinates}
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-[#B8C2D4]">
          <Link href="/" className="hover:text-[#F4F6FF]">
            The Universe
          </Link>
          <Link href="/about" className="hover:text-[#F4F6FF]">
            About
          </Link>
          <Link href="/portfolio" className="hover:text-[#F4F6FF]">
            Portfolio
          </Link>
          <Link href="/services" className="hover:text-[#F4F6FF]">
            Services
          </Link>
          <Link href="/blog" className="hover:text-[#F4F6FF]">
            Blog
          </Link>
          <Link href="/contact" className="hover:text-[#F4F6FF]">
            Contact
          </Link>
          <a href="/feed.xml" className="hover:text-[#63D9E8]">
            RSS
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#CBD4E4]/16 pt-6 font-scientific text-[11px] tracking-[0.14em] text-[#9AA8BF]">
        <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
        <div className="flex items-center gap-4">
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#63D9E8]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
