import type { Metadata } from "next";

const title = "Final Grade Calculator For Weighted Grades";
const description = "Enter category scores and weights, or your current grade, final exam weight and target grade to see the exact score you need. Runs in your browser.";
const canonical = "/final-grade-calculator";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { type: "website", url: canonical, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
