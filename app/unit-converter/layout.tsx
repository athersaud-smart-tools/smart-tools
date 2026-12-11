import type { Metadata } from "next";

const title = "Unit Converter for Length, Weight and Volume";
const description = "Convert length, weight, temperature, speed, area and volume with worked examples, conversion tables and clear unit notes.";
const canonical = "/unit-converter";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { type: "website", url: canonical, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
