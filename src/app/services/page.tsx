import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/data/portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SubpageFooter } from "@/components/SubpageFooter";

export const metadata = buildPageMetadata({
  title: "Web Design & Development Services in Bangalore | Dheeraj Kumar",
  description:
    "Custom web development, Shopify stores, UI/UX design, responsive design, CMS development and website management from Bengaluru-based Dheeraj Kumar.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="cosmic-css-fallback min-h-screen text-[#F4F6FF]">
      <SubpageHeader active="/services" />

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-scientific text-[11px] tracking-[0.28em] text-[#63D9E8] uppercase">
          Digital Universe · Capabilities &amp; Process
        </p>
        <h1 className="mt-4 max-w-4xl font-editorial text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.96] text-[#F4F6FF]">
          Web design, Shopify, WordPress &amp; ongoing care.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C2D4]">
          Six focused services delivered with clear scope, structured processes, and
          direct communication from Bengaluru to clients across India, Australia, and the UAE.
        </p>

        <div className="mt-14 space-y-10">
          {SERVICES.map((svc) => (
            <section
              key={svc.id}
              id={svc.id}
              className="cosmic-panel scroll-mt-24 rounded-3xl p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-scientific text-[11px] tracking-[0.22em] text-[#63D9E8] uppercase">
                    Service {svc.index} · {svc.shortDesc}
                  </p>
                  <h2 className="mt-2 font-editorial text-4xl text-[#F4F6FF] sm:text-5xl">
                    {svc.title}
                  </h2>
                </div>
                <Link href="/contact" className="cosmic-btn-ghost">
                  Discuss {svc.title} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#B8C2D4]">
                {svc.overview}
              </p>

              <div className="mt-8 grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="font-scientific text-[11px] tracking-[0.2em] text-[#E5B96D] uppercase">
                    What&apos;s Included
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#F4F6FF]/90">
                    {svc.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#63D9E8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-scientific text-[11px] tracking-[0.2em] text-[#E5B96D] uppercase">
                    How We Work Together
                  </h3>
                  <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                    {svc.process.map((step) => (
                      <li
                        key={step.step}
                        className="rounded-xl border border-[#CBD4E4]/18 bg-[#040712]/60 p-4"
                      >
                        <p className="font-scientific text-[11px] text-[#63D9E8]">
                          {step.step} · {step.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2D4]">
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {svc.faqs.length > 0 && (
                <div className="mt-8 border-t border-[#CBD4E4]/18 pt-6">
                  <h3 className="font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                    Common Questions
                  </h3>
                  <dl className="mt-4 grid gap-4 md:grid-cols-2">
                    {svc.faqs.map((faq) => (
                      <div key={faq.question}>
                        <dt className="text-sm font-medium text-[#F4F6FF]">
                          {faq.question}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#B8C2D4]">
                          {faq.answer}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </section>
          ))}
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
