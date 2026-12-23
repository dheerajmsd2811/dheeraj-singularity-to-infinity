import { buildPageMetadata } from "@/lib/seo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SubpageFooter } from "@/components/SubpageFooter";
import { PortfolioArchiveClient } from "@/components/PortfolioArchiveClient";

export const metadata = buildPageMetadata({
  title: "Portfolio — 100+ Websites & Shopify Stores | Dheeraj Kumar",
  description:
    "Selected work from 100+ live websites: Shopify stores, agency and corporate sites, healthcare and real estate projects across India, Australia and the UAE.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div className="cosmic-css-fallback min-h-screen text-[#F4F6FF]">
      <SubpageHeader active="/portfolio" />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-scientific text-[11px] tracking-[0.28em] text-[#E5B96D] uppercase">
          Elements of Creation · 12 Verified Live Builds
        </p>
        <h1 className="mt-4 font-editorial text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.96] text-[#F4F6FF]">
          Selected work across India, Australia &amp; the UAE.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C2D4]">
          Twelve verified client websites spanning Shopify storefronts, agency sites,
          enterprise platforms, healthcare, retail, and early learning — drawn from 100+
          live launches.
        </p>

        <PortfolioArchiveClient />
      </main>
      <SubpageFooter />
    </div>
  );
}
