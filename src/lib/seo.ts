import type { Metadata } from "next";
import { PROFILE, SITE_URL } from "@/data/portfolio";

export function buildPageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: `${PROFILE.shortName} — From Singularity to Infinity`,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.shortName,
    url: SITE_URL,
    jobTitle: PROFILE.role,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "University Education — BSc UX Design & Development",
    },
    sameAs: PROFILE.socials.map((s) => s.url),
    knowsAbout: [
      "Web Development",
      "Shopify Development",
      "WordPress",
      "Elementor",
      "UI/UX Design",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Adobe XD",
      "Adobe Photoshop",
      "Responsive Web Design",
      "On-Page SEO",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DHEERAJ — From Singularity to Infinity",
    url: SITE_URL,
    description:
      "Immersive cosmic evolution portfolio of Dheeraj Kumar, a Bengaluru-based Web Developer & UI/UX Designer with 5+ years of experience and 100+ live websites.",
    author: {
      "@type": "Person",
      name: PROFILE.name,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
