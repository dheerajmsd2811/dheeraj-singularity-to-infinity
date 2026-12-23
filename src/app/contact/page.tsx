import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SubpageFooter } from "@/components/SubpageFooter";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildPageMetadata({
  title: "Hire a Web Developer in Bangalore | Contact Dheeraj Kumar",
  description:
    "Start your website or Shopify project. Contact Dheeraj Kumar, a freelance web developer and UI/UX designer in Bengaluru, India, by email, phone or form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="cosmic-css-fallback min-h-screen text-[#F4F6FF]">
      <SubpageHeader active="/contact" />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-scientific text-[11px] tracking-[0.28em] text-[#E5B96D] uppercase">
          Infinity · Let&apos;s Create What Comes Next
        </p>
        <h1 className="mt-4 max-w-4xl font-editorial text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.96] text-[#F4F6FF]">
          Every idea is the beginning of something bigger.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C2D4]">
          {PROFILE.availability} Send a brief below or reach out directly.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <aside className="cosmic-panel space-y-6 rounded-2xl p-7">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-start gap-3 text-sm text-[#F4F6FF] hover:text-[#63D9E8]"
            >
              <Mail className="mt-0.5 h-4 w-4 text-[#63D9E8]" />
              <span>
                <span className="block font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
                  Email
                </span>
                {PROFILE.email}
              </span>
            </a>

            <a
              href={PROFILE.phoneHref}
              className="flex items-start gap-3 text-sm text-[#F4F6FF] hover:text-[#63D9E8]"
            >
              <Phone className="mt-0.5 h-4 w-4 text-[#E5B96D]" />
              <span>
                <span className="block font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
                  Phone
                </span>
                {PROFILE.phone}
              </span>
            </a>

            <a
              href={PROFILE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-[#F4F6FF] hover:text-[#63D9E8]"
            >
              <MapPin className="mt-0.5 h-4 w-4 text-[#B7A6F5]" />
              <span>
                <span className="block font-scientific text-[11px] tracking-[0.18em] text-[#9AA8BF] uppercase">
                  {PROFILE.coordinates}
                </span>
                {PROFILE.location}
              </span>
            </a>

            <div className="border-t border-[#CBD4E4]/18 pt-5">
              <p className="font-scientific text-[11px] tracking-[0.2em] text-[#9AA8BF] uppercase">
                Verified Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#B8C2D4]/20 px-3.5 py-1.5 font-scientific text-[11px] tracking-[0.12em] text-[#F4F6FF] hover:border-[#63D9E8]/55 hover:text-[#63D9E8]"
                  >
                    {s.label} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <ContactForm />
        </div>
      </main>
      <SubpageFooter />
    </div>
  );
}
