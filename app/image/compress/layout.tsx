import type { Metadata } from "next";

const title = "Image Compressor — Compress Images Online";
const description = "Compress an image in your browser, compare original and JPEG sizes, choose quality and download. Original file stays unchanged.";
const canonical = "/image/compress";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { type: "website", url: canonical, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
