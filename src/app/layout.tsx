import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE, SITE_URL } from "@/data/portfolio";
import { getPersonSchema, getWebsiteSchema } from "@/lib/seo";
import { OriginAssistant } from "@/components/OriginAssistant";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#020308",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DHEERAJ — From Singularity to Infinity | Web Developer & UI/UX Designer",
    template: "%s | Dheeraj Kumar",
  },
  description:
    "Freelance web developer in Bangalore for custom websites, Shopify stores, WordPress and UI/UX design. 5+ years of experience and 100+ live websites across India, Australia and the UAE.",
  keywords: [
    "Dheeraj Kumar",
    "Web Developer Bangalore",
    "Shopify Developer Bangalore",
    "UI/UX Designer Bengaluru",
    "WordPress Developer India",
    "Freelance Web Developer",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "DHEERAJ — From Singularity to Infinity",
    title: "DHEERAJ — From Singularity to Infinity | Web Developer & UI/UX Designer",
    description:
      "Everything begins with something impossibly small. Witness the evolving universe behind Dheeraj Kumar — Web Developer & UI/UX Designer in Bengaluru.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DHEERAJ — From Singularity to Infinity",
    description:
      "Web Developer & UI/UX Designer in Bengaluru. 5+ years shipping custom websites, Shopify stores & WordPress platforms.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = getPersonSchema();
  const websiteJsonLd = getWebsiteSchema();

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#020308] text-[#F4F6FF] antialiased selection:bg-[#63D9E8]/25">
        <a href="#main-content" className="skip-link">
          Skip to portfolio content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
        <OriginAssistant />
      </body>
    </html>
  );
}
