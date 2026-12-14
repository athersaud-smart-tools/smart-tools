import type { Metadata } from "next";

const title = "Uppercase To Lowercase And Lowercase To Uppercase Converter";
const description = "Convert uppercase to lowercase or lowercase to uppercase free, plus title case, sentence case, camelCase and more. Paste text and click any format to copy.";
const canonical = "/text-case";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { type: "website", url: canonical, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
