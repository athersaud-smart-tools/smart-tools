"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, tools } from "../lib/tools";
import { RecentlyUsedTools } from "./RecentTools";

// Show every tool in the sitemap on the homepage, so navigation, search and
// the sitemap agree. Hiding tools here previously made AI and Birth Chart
// unreachable from the homepage while still indexed.
const homepageTools = tools;
const homepageCategories = categories;


const outsideService = new Set(["/ai-rewrite", "/currency-converter"]);

const articles = [
  { href: "/blog/how-to-calculate-tip", title: "How To Calculate A Tip", desc: "Worked example: 18% of an $86.40 bill is $15.55, split four ways at $25.49 each, with the pre-tax and post-tax choice explained." },
  { href: "/blog/calculate-final-grade-needed", title: "What Grade Do You Need On The Final?", desc: "Work backward from your current grade and the final exam weight, including the case where the target is no longer reachable." },
  { href: "/blog/convert-common-units", title: "Converting Common Units Without Mistakes", desc: "Exact factors, the temperature zero-point trap, and why US cups and fluid ounces differ from metric measures." },
];

export default function HomePage() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((event.key === "/" && !typing) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return homepageTools.filter((tool) => {
      const matchCat = active === "All" || tool.category === active;
      const matchSearch = !query || `${tool.title} ${tool.desc} ${tool.category}`.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });
  }, [active, search]);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <header className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="badge">Free online tools</div>
          <h1>Simple tools for everyday tasks.</h1>
          <p>
            Calculate, convert, create, edit, and organize online with SmartEdgeTools.
            Fast browser-based utilities with no unnecessary signup.
          </p>
          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              ref={searchRef}
              aria-label="Search online tools"
              className="search-input"
              placeholder="Search tools...  ( press / )"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="stats-bar" aria-label="SmartEdgeTools highlights">
          <div className="stat-item"><div className="stat-num">No signup</div><div className="stat-label">Start instantly</div></div>
        <div className="stat-item"><div className="stat-num">Free</div><div className="stat-label">To use</div></div>
        <div className="stat-item"><div className="stat-num">No app</div><div className="stat-label">Browser access</div></div>
      </div>

      <section className="section" style={{ maxWidth: "980px" }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Free online tools for work and life</h2>
            <p style={{ color: "var(--ink2)", marginTop: "0.45rem", lineHeight: 1.7 }}>
              SmartEdgeTools brings practical calculators, converters, generators, text tools, image tools, PDF utilities, and productivity resources together in one place.
            </p>
            <p style={{ color: "var(--ink2)", marginTop: "0.45rem", lineHeight: 1.7 }}>
              I’m Ather Saud, and I made SmartEdgeTools for students and everyday users who need quick, simple tools. Read more about why I built the site on the <Link href="/about" style={{ color: "var(--accent)", textDecoration: "underline" }}>About page</Link>.
            </p>
          </div>
        </div>
        <div className="tools-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))" }}>
          <Link href="/age-calculator" className="tool-card"><div className="tool-icon-wrap">🎂</div><h3>Calculators</h3><p>Age, percentage, final grade, loan, BMI, and everyday calculations.</p></Link>
          <Link href="/currency-converter" className="tool-card"><div className="tool-icon-wrap">💱</div><h3>Converters</h3><p>Convert currencies, units, and common measurements.</p></Link>
          <Link href="/image/resize" className="tool-card"><div className="tool-icon-wrap">🖼️</div><h3>Image & PDF Tools</h3><p>Resize, compress, and combine files in your browser.</p></Link>
          <Link href="/word-counter" className="tool-card"><div className="tool-icon-wrap">✍️</div><h3>Text & Productivity</h3><p>Count words, improve text, test typing, and more.</p></Link>
          <Link href="/json-formatter" className="tool-card"><div className="tool-icon-wrap" aria-hidden="true">{"{}"}</div><h3>Developer tools</h3><p>Format and validate JSON data directly in your browser.</p></Link>
        </div>
      </section>

      <RecentlyUsedTools />

      <section className="section" aria-labelledby="all-tools-heading">
        <div className="section-header">
          <h2 id="all-tools-heading" className="section-title">Explore all tools</h2>
        </div>
        <div className="category-pills" aria-label="Tool categories">
          {homepageCategories.map((cat) => (
            <button key={cat} type="button" className={`pill ${active === cat ? "active" : ""}`} onClick={() => setActive(cat)} aria-pressed={active === cat}>
              {cat}
            </button>
          ))}
        </div>
        <div className="tools-grid">
          {filtered.map((tool) => (
            <Link key={tool.href} href={tool.href} className="tool-card">
              <div className="tool-icon-wrap">{tool.icon}</div>
              <span className="tool-card-arrow" aria-hidden="true">↗</span>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
              <span className="section-tag">{outsideService.has(tool.href) ? "Outside service" : "Runs locally"}</span>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && <p style={{ color: "var(--ink2)", padding: "2rem 0" }}>No tools matched your search. Try another word or category.</p>}
      </section>

      <section className="section" style={{ maxWidth: "980px" }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Helpful guides</h2>
            <p style={{ color: "var(--ink2)", marginTop: "0.4rem" }}>Learn how to get more from everyday online tools.</p>
          </div>
          <Link href="/blog" style={{ color: "var(--accent)", fontWeight: 700, textDecoration: "none" }}>View all articles →</Link>
        </div>
        <div className="tools-grid">
          {articles.map((article) => (
            <Link key={article.href} href={article.href} className="tool-card">
              <h3>{article.title}</h3>
              <p>{article.desc}</p>
              <div style={{ marginTop: "1rem", color: "var(--accent)", fontWeight: 700, fontSize: "0.8rem" }}>Read guide →</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ maxWidth: "900px" }}>
        <h2 className="section-title">How each tool is checked</h2>
        <div style={{ marginTop: "1rem", display: "grid", gap: "1rem" }}>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>Formula first:</strong> Every calculator page states the formula it uses and shows a worked example you can verify by hand, such as 432 out of 500 marks equaling 86.40% on the <Link href="/mark-calculator" style={{ color: "var(--accent)", textDecoration: "underline" }}>Mark Calculator</Link>, or a $280,000 loan at 6.5% over 30 years costing $1,769.79 a month before tax and insurance on the <Link href="/mortgage-calculator" style={{ color: "var(--accent)", textDecoration: "underline" }}>Mortgage Calculator</Link>.</p>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>Limits stated on the page:</strong> BMI is labeled a screening measure, not a diagnosis. Loan and mortgage figures are estimates that exclude fees. The random number and password tools state plainly that they have not been independently audited and should not be used for official drawings or as a replacement for a password manager.</p>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>Privacy labeled per tool:</strong> Tools marked “Runs locally” process your input in your browser. The two marked “Outside service” are the AI Text Improver, which sends submitted text to an external AI service, and the Currency Converter, which requests exchange rates. No tool requires an account.</p>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>Corrections welcome:</strong> If a result, example, or explanation looks wrong, email <a href="mailto:support@smartedgetools.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>support@smartedgetools.com</a> with the page address and what you entered. The <Link href="/about" style={{ color: "var(--accent)", textDecoration: "underline" }}>About page</Link> explains how tools are tested and corrected.</p>
        </div>
      </section>

      <section className="section" style={{ maxWidth: "900px" }} aria-labelledby="why-smartedgetools-heading">
        <h2 id="why-smartedgetools-heading" className="section-title">Why SmartEdgeTools</h2>
        <div style={{ marginTop: "1rem", display: "grid", gap: "1rem" }}>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>What “Runs locally” means, and how to check it:</strong> For a tool with that label, the calculation or file work happens in the page already loaded in your browser, and the numbers, text, or files you enter are not uploaded to SmartEdgeTools to produce the result. You can test the claim yourself: load the tool, turn on airplane mode or disconnect from the network, then run it again. A local calculator, converter, text tool, image tool, or PDF merge still works offline once loaded. The two exceptions are labeled “Outside service” on their cards: the AI Text Improver sends the text you submit to an external AI service, and the Currency Converter requests current exchange rates, so neither works fully offline and you should not paste passwords or private documents into the AI tool. Normal website requests still happen when any page loads, and analytics and advertising are covered separately in the <Link href="/privacy-policy" style={{ color: "var(--accent)", textDecoration: "underline" }}>Privacy Policy</Link>.</p>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>How the site is funded:</strong> SmartEdgeTools is free to use, with no paid tier, trial, or account, and it is supported by advertising. That is the trade, stated plainly: ads may appear on pages so the tools can stay free, and no tool result is sold or held behind a paywall. If a page ever contains an affiliate link, that page will disclose it and the link will be marked as sponsored.</p>
          <p style={{ color: "var(--ink2)", lineHeight: 1.8 }}><strong>How to compare fairly, including against us:</strong> Judge any free tool site, this one included, on things you can verify rather than claims: does the page show its formula and a worked example you can check by hand, does it state what the result excludes, is the privacy label specific about what leaves your device, is there a named owner and a working corrections contact, and does it work without an account when the task does not need one. Choose a different service when you need something SmartEdgeTools does not offer, such as saved accounts or history, an API, team collaboration, certified or audited calculations, official drawings, or regulated financial, medical, or legal advice. For an everyday calculation you want to verify quickly, with the method and limits on the page, that is the job this site is built for.</p>
        </div>
      </section>

      <section className="section" style={{ maxWidth: "980px" }} aria-labelledby="tool-examples-heading">
        <h2 id="tool-examples-heading" className="section-title">Examples you can check</h2>
        <p style={{ color: "var(--ink2)", marginTop: "0.45rem", lineHeight: 1.7 }}>
          A useful result should be explainable. These examples show the kind of calculation or file operation each tool performs.
        </p>
        <div className="tools-grid" style={{ marginTop: "1rem" }}>
          <Link href="/percentage-calculator" className="tool-card"><h3>Percentage example</h3><p>20% of 500 is 100. The calculator also handles percentage change, adding a percentage, and subtracting a percentage.</p></Link>
          <Link href="/bmi-calculator" className="tool-card"><h3>BMI example</h3><p>At 70 kg and 175 cm, BMI is 22.9. BMI is a screening measure, not a diagnosis.</p></Link>
          <Link href="/image/resize" className="tool-card"><h3>Image output</h3><p>The resizer exports PNG. The compressor exports WebP for PNG uploads and JPEG for other image types, with transparent areas filled white. Keep the original file.</p></Link>
          <Link href="/pdf/merge" className="tool-card"><h3>PDF handling</h3><p>The merge tool copies pages from selected PDFs in the browser and creates a new file in the order you selected them.</p></Link>
        </div>
      </section>

    </main>
  );
}
