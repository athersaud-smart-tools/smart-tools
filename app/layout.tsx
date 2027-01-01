import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import TrackingScripts from "./components/TrackingScripts";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const siteUrl = "https://smartedgetools.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SmartEdgeTools — Free Online Tools for Everyday Tasks",
    template: "%s | SmartEdgeTools",
  },
  description:
    "Use free online calculators, converters, generators, text tools, image tools, PDF tools, and productivity utilities. Fast, simple, and no signup required.",
  applicationName: "SmartEdgeTools",
  generator: "Next.js",
  authors: [{ name: "Ather Saud", url: `${siteUrl}/about` }],
  creator: "Ather Saud",
  publisher: "SmartEdgeTools",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SmartEdgeTools",
    title: "SmartEdgeTools — Free Online Tools for Everyday Tasks",
    description:
      "Free calculators, converters, generators, image tools, PDF tools, text utilities, and more. No signup required.",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SmartEdgeTools — Free Online Tools for Everyday Tasks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartEdgeTools — Free Online Tools",
    description:
      "Free online tools for calculations, conversions, text, images, PDFs, and everyday tasks.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "K_-YbyZLqsDANY55cqnQnxbI6K9jxu4qd7b1SK0ip84",
    other: {
      // Pinterest domain claim for @smartedgetools (added 2026-11-08).
      "p:domain_verify": "a702ab94f5735641560d2f16ae339396",
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "SmartEdgeTools",
      description:
        "Free online calculators, converters, generators, text tools, image tools, PDF tools, and productivity utilities.",
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "SmartEdgeTools",
      url: siteUrl,
      logo: `${siteUrl}/opengraph-image`,
      description: "Free online tools and calculators for students and everyday users.",
      email: "support@smartedgetools.com",
      sameAs: ["https://www.pinterest.com/smartedgetools/"],
      founder: { "@type": "Person", name: "Ather Saud", url: `${siteUrl}/about` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable} ${syne.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <TrackingScripts />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
