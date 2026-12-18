"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { tools } from "../lib/tools";

const KEY = "smartedgetools-recent-tools";

/** Records this tool in the visitor browser only. Nothing is sent to a server. */
export function RecordToolUse({ href }: { href: string }) {
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const next = [href, ...list.filter((item) => item !== href)].slice(0, 6);
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable in private browsing. The tool still works.
    }
  }, [href]);
  return null;
}

/** Homepage shortcut row for tools this visitor used before, stored locally. */
export function RecentlyUsedTools() {
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setRecent(JSON.parse(raw));
    } catch {
      setRecent([]);
    }
  }, []);
  const items = recent
    .map((href) => tools.find((tool) => tool.href === href))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));
  if (items.length === 0) return null;
  return (
    <section className="section" aria-labelledby="recent-tools-heading">
      <div className="section-header">
        <h2 id="recent-tools-heading" className="section-title">Recently Used Tools</h2>
        <span className="section-tag">Saved in your browser only</span>
      </div>
      <div className="tools-grid">
        {items.map((tool) => (
          <Link key={tool.href} href={tool.href} className="tool-card">
            <div className="tool-icon-wrap">{tool.icon}</div>
            <span className="tool-card-arrow" aria-hidden="true">↗</span>
            <h3>{tool.title}</h3>
            <p>{tool.desc}</p>
            <span className="section-tag">{tool.href === "/ai-rewrite" || tool.href === "/currency-converter" ? "Outside service" : "Runs locally"}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
