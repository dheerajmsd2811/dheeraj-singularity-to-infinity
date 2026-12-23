import Link from "next/link";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
  { label: "Universe", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function SubpageHeader({ active }: { active: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#CBD4E4]/18 bg-[#020308]/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <BrandMark href="/" compact />
        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 font-scientific text-[11px] tracking-[0.16em] uppercase transition ${
                  isActive
                    ? "border border-[#63D9E8]/45 bg-[#63D9E8]/12 text-[#F4F6FF]"
                    : "text-[#B8C2D4] hover:text-[#F4F6FF]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
