import type { MetadataRoute } from "next";
import { categories as conversionCategories, pairs as conversionPairs, pairPath } from "./lib/conversions";

const siteUrl = "https://smartedgetools.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    // Main pages
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.4 },

    // Tools
    { path: "/age-calculator", changeFrequency: "monthly", priority: 0.9 },
    { path: "/days-between-dates", changeFrequency: "monthly", priority: 0.8 },
    { path: "/ai-rewrite", changeFrequency: "weekly", priority: 0.9 },
    { path: "/bmi-calculator", changeFrequency: "monthly", priority: 0.9 },
    { path: "/birth-chart", changeFrequency: "monthly", priority: 0.8 },
    { path: "/color-picker", changeFrequency: "monthly", priority: 0.8 },
    { path: "/currency-converter", changeFrequency: "daily", priority: 0.9 },
    { path: "/final-grade-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/gpa-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/image/compress", changeFrequency: "monthly", priority: 0.8 },
    { path: "/image/resize", changeFrequency: "monthly", priority: 0.8 },
    { path: "/loan-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/mortgage-calculator", changeFrequency: "monthly", priority: 0.9 },
    { path: "/mark-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tip-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/json-formatter", changeFrequency: "monthly", priority: 0.8 },
    { path: "/password", changeFrequency: "monthly", priority: 0.8 },
    { path: "/pdf/merge", changeFrequency: "monthly", priority: 0.8 },
    { path: "/percentage-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/qr-code", changeFrequency: "monthly", priority: 0.8 },
    { path: "/random-number", changeFrequency: "monthly", priority: 0.7 },
    { path: "/stopwatch", changeFrequency: "monthly", priority: 0.7 },
    { path: "/text-case", changeFrequency: "monthly", priority: 0.8 },
    { path: "/typing-test", changeFrequency: "monthly", priority: 0.8 },
    { path: "/unit-converter", changeFrequency: "monthly", priority: 0.9 },
    { path: "/word-counter", changeFrequency: "monthly", priority: 0.8 },

    // Blog
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    {
      path: "/blog/best-online-tools-2026",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/blog/how-online-calculators-save-time",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/blog/why-browser-tools-are-growing",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/blog/top-tools-for-students",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/blog/best-free-image-tools",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/blog/resize-compress-images-for-websites",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { path: "/blog/calculate-monthly-loan-payments", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/percentage-increase-decrease", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/compress-image-under-100-kb", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/exchange-rates-and-bank-rates", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/calculate-age-years-months-days", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/bmi-calculation-limits", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/merge-pdf-files-safely", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/convert-common-units", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/create-strong-password", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/format-json-validate", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/typing-speed-test-improve-wpm", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/calculate-final-grade-needed", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-to-calculate-weighted-grades", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-to-calculate-mortgage-payment", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-to-calculate-tip", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-many-days-between-two-dates", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-to-calculate-percent-error", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/calculate-gpa", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/generate-random-numbers", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/create-qr-code", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/use-color-picker-hex-rgb-hsl", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/use-stopwatch-laps", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/count-words-characters-reading-time", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/convert-text-case", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/improve-text-ai-safely", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/understand-birth-chart", changeFrequency: "monthly", priority: 0.7 },
  ];

  // Pages whose content was materially updated on 2026-11-03 (expanded tool
  // guides for eight tools, plus the new GPA calculator and its guide).
  // Everything else carries the site's previous content update, 2026-11-01.
  const updatedPaths = new Set([
    "/ai-rewrite", "/color-picker", "/password", "/qr-code",
    "/random-number", "/stopwatch", "/text-case", "/typing-test",
    "/gpa-calculator", "/blog/calculate-gpa",
  ]);
  // Materially updated on 2026-11-06: expanded JSON Formatter and Word
  // Counter guides ahead of the AdSense review request.
  const updatedNov6 = new Set(["/json-formatter", "/word-counter"]);
  // Materially updated on 2026-11-15 (Batch 7): Birth Chart rebuilt with an
  // own-code calculator (was a third-party widget); its guide article updated.
  const updatedNov15 = new Set(["/birth-chart", "/blog/understand-birth-chart", "/tip-calculator", "/days-between-dates", "/mortgage-calculator", "/blog/how-to-calculate-weighted-grades", "/blog/calculate-final-grade-needed", "/final-grade-calculator", "/blog/how-to-calculate-mortgage-payment", "/blog/how-to-calculate-tip", "/blog/how-many-days-between-two-dates", "/blog/how-to-calculate-percent-error", "/blog/percentage-increase-decrease", "/bmi-calculator", "/about", "/blog/best-online-tools-2026", "/blog/best-free-image-tools", "/blog/use-color-picker-hex-rgb-hsl", "/privacy-policy"]);
  // 2026-11-22: final-grade article retitled to lead with "Final Grade Calculator" (GSC: 282 impressions at position 12.2, 0 clicks).
  const updatedNov22 = new Set(["/blog/calculate-final-grade-needed", "/blog/how-to-calculate-mortgage-payment"]);
  // 2026-11-25: new Mark Calculator tool (GSC keyword gap: "mark calculator" cluster, ~30 impressions at positions 16–42, no page targeted "marks"); percentage-increase article gained the "percent improvement" phrasing people search for; Tip Calculator embedded in the tip guide (776 impressions at position 9.26, 0 clicks — competitors embed the tool in the guide).
  const updatedNov25 = new Set(["/mark-calculator", "/blog/percentage-increase-decrease", "/blog/how-to-calculate-tip"]);

  // 2026-12-09: click improvement batch for final grade pages and percentage calculator internal links.
  const updatedDec9 = new Set(["/blog/calculate-final-grade-needed", "/final-grade-calculator", "/percentage-calculator"]);

  // 2026-12-11: AdSense audit fixes for unit categories, public wording, article metadata and two guides.
  const updatedDec11 = new Set(["/unit-converter", "/ai-rewrite", "/about", "/privacy-policy", "/blog/how-online-calculators-save-time", "/blog/why-browser-tools-are-growing", "/blog/improve-text-ai-safely"]);

  // 2026-12-12: tip sentence corrected; loan rate wording and image guide title clarified after a six guide spot check.
  const updatedDec12 = new Set(["/blog/how-to-calculate-tip", "/blog/calculate-monthly-loan-payments", "/blog/compress-image-under-100-kb"]);

  // 2026-12-14: days calculator embedded in its guide; text case title clarified for both conversion directions.
  const updatedDec14 = new Set(["/blog/how-many-days-between-two-dates", "/days-between-dates", "/text-case"]);

  // 2027-01-01: AdSense quality batch: homepage checking method, About
  // editorial standards, Contact corrections, deeper notes on five tool
  // guides, worked examples in two blog guides.
  const updatedJan1 = new Set(["", "/faq", "/about", "/contact", "/color-picker", "/random-number", "/qr-code", "/text-case", "/stopwatch", "/blog/top-tools-for-students", "/blog/best-free-image-tools"]);

  const base = routes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(path === "" ? "2027-01-02" : updatedJan1.has(path) ? "2027-01-01" : updatedDec14.has(path) ? "2026-12-14" : updatedDec12.has(path) ? "2026-12-12" : updatedDec11.has(path) ? "2026-12-11" : updatedDec9.has(path) ? "2026-12-09" : updatedNov25.has(path) ? "2026-11-25" : updatedNov22.has(path) ? "2026-11-22" : updatedNov15.has(path) ? "2026-11-15" : updatedNov6.has(path) ? "2026-11-06" : updatedPaths.has(path) ? "2026-11-03" : "2026-11-01"),
    changeFrequency,
    priority,
  }));

  // Unit-converter expansion (Phase 0, built 2026-11-08): category hubs and
  // pair pages are generated from app/lib/conversions.ts so this list can
  // never drift from the pages that exist. NOTE: these URLs must only reach
  // production after the AdSense gate in the expansion plan is passed.
  const conversionRoutes: MetadataRoute.Sitemap = [
    ...conversionCategories.map((c) => ({
      url: `${siteUrl}/unit-converter/${c.id}`,
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...conversionPairs.map((p) => ({
      url: `${siteUrl}${pairPath(p)}`,
      // 2026-11-22: ounces-to-grams and fluid-ounces-to-ml tables gained the exact values GSC shows people searching for (10 oz, 14 oz, 3.3 fl oz).
      lastModified: new Date(p.slug === "fluid-ounces-to-ml" ? "2026-12-31" : p.slug === "yards-to-meters" || p.slug === "inches-to-cm" ? "2026-12-09" : p.slug === "ounces-to-grams" || p.slug === "grams-to-kg" ? "2026-11-30" : p.slug === "fluid-ounces-to-liters" ? "2026-11-25" : p.slug === "fluid-ounces-to-ml" ? "2026-11-22" : "2026-11-08"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...base, ...conversionRoutes];
}
