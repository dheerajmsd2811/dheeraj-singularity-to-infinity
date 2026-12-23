import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import {
  DISCIPLINES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  TESTIMONIALS,
} from "@/data/portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SubpageFooter } from "@/components/SubpageFooter";

export const metadata = buildPageMetadata({
  title: "About Dheeraj Kumar | Web Developer in Bangalore",
  description:
    "Dheeraj Kumar is a Bengaluru web developer and UI/UX designer (BSc UX Design & Development) with 5+ years of experience and 100+ live websites.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="cosmic-css-fallback min-h-screen text-[#F4F6FF]">
      <SubpageHeader active="/about" />

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-scientific text-[11px] tracking-[0.28em] text-[#63D9E8] uppercase">
          01 · About {PROFILE.name} · {PROFILE.education} · {PROFILE.yearsExperience}
        </p>
        <h1 className="mt-4 max-w-4xl font-editorial text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.96] text-[#F4F6FF]">
          Turning complex business ideas into clear, dependable websites.
        </h1>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-5 text-base leading-relaxed text-[#B8C2D4] sm:text-lg">
            <p className="text-[#F4F6FF]">{PROFILE.aboutLead}</p>
            {PROFILE.aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/portfolio" className="cosmic-btn-primary">
                Explore 12 Projects <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact" className="cosmic-btn-ghost">
                Get in Touch
              </Link>
            </div>
          </div>

          <aside className="cosmic-panel self-start rounded-3xl p-7">
            <p className="font-scientific text-[11px] tracking-[0.24em] text-[#E5B96D] uppercase">
              Profile Coordinates
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              {[
                ["Born", PROFILE.dob],
                ["Based In", PROFILE.location],
                ["Coordinates", PROFILE.coordinates],
                ["Education", PROFILE.education],
                ["Experience", `${PROFILE.yearsExperience} Shipping Web Projects`],
                ["Live Sites", `${PROFILE.websitesLive} Delivered`],
                ["Markets", PROFILE.markets],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-[#CBD4E4]/16 pb-3 last:border-0">
                  <dt className="font-scientific text-[11px] tracking-[0.14em] text-[#9AA8BF] uppercase">
                    {k}
                  </dt>
                  <dd className="text-right text-[#F4F6FF]">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* Disciplines */}
        <section className="mt-24">
          <p className="font-scientific text-[11px] tracking-[0.26em] text-[#63D9E8] uppercase">
            Core Disciplines
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <article key={d.index} className="cosmic-panel rounded-2xl p-6">
                <p className="font-scientific text-[11px] text-[#E5B96D]">{d.index}</p>
                <h2 className="mt-3 font-editorial text-3xl text-[#F4F6FF]">{d.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C2D4]">{d.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {d.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#CBD4E4]/24 px-2.5 py-1 font-scientific text-[11px] tracking-[0.1em] text-[#F4F6FF]/85 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Career Journey */}
        <section className="mt-24">
          <p className="font-scientific text-[11px] tracking-[0.26em] text-[#B7A6F5] uppercase">
            Career Orbit · 4 Roles
          </p>
          <div className="mt-6 space-y-4">
            {EXPERIENCE.map((e) => (
              <article
                key={e.id}
                className="cosmic-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-scientific text-[11px] tracking-[0.18em] text-[#63D9E8] uppercase">
                    {e.period}
                  </p>
                  <h3 className="mt-1 font-editorial text-3xl text-[#F4F6FF]">
                    {e.company}
                  </h3>
                  <p className="text-sm text-[#E5B96D]">{e.role}</p>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-[#B8C2D4]">
                  {e.details}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-24">
          <div className="cosmic-panel flex flex-col gap-4 rounded-3xl p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#63D9E8]/35 bg-[#63D9E8]/10 text-[#63D9E8]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-scientific text-[11px] tracking-[0.2em] text-[#63D9E8] uppercase">
                  Education · {EDUCATION[0].period}
                </p>
                <h2 className="mt-1 font-editorial text-3xl text-[#F4F6FF]">
                  {EDUCATION[0].degree}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#B8C2D4]">
                  {EDUCATION[0].details}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Endorsements */}
        <section className="mt-24">
          <p className="font-scientific text-[11px] tracking-[0.26em] text-[#E5B96D] uppercase">
            Endorsements · Verified Testimonials
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.id} className="cosmic-panel flex flex-col justify-between rounded-2xl p-6">
                <blockquote className="font-editorial text-xl leading-snug text-[#F4F6FF]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-[#CBD4E4]/16 pt-4">
                  <p className="text-sm font-medium text-[#F4F6FF]">{t.author}</p>
                  <p className="font-scientific text-[11px] tracking-[0.12em] text-[#63D9E8] uppercase">
                    {t.role} · {t.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
