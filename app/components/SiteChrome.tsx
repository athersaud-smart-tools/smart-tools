import Link from "next/link";

const links = [
  { href: "/", label: "Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 40 40"
      role="img"
      aria-label="SmartEdgeTools mark"
    >
      <defs>
        <linearGradient id="brand-mark-gradient" x1="5" y1="35" x2="35" y2="5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c43b00" />
          <stop offset="1" stopColor="#ff783f" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill="#171615" />
      <path d="M11 12.5 20 7l9 5.5v10L20 28l-9-5.5v-10Z" fill="url(#brand-mark-gradient)" />
      <path d="m17 19 3-8 3 8h-2l-1 4-1-4h-2Z" fill="#fff" />
      <path d="m20 28 9-5.5v5L20 33l-9-5.5v-5L20 28Z" fill="#2878e8" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link href="/" className="navbar-logo" aria-label="SmartEdgeTools home">
        <BrandMark />
        <span className="navbar-wordmark"><span>Smart</span>EdgeTools</span>
      </Link>
      <ul className="navbar-links">
        {links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
      </ul>
      <details className="mobile-menu">
        <summary aria-label="Open navigation menu">Menu</summary>
        <ul className="mobile-menu-links">
          {links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
          <li><a href="/privacy-policy">Privacy Policy</a></li>
          <li><Link href="/terms">Terms</Link></li>
        </ul>
      </details>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <nav aria-label="Footer navigation" style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem", justifyContent: "center", textAlign: "left", marginBottom: "1rem" }}>
          <div>
            <p style={{ fontWeight: 700, marginBottom: "0.5rem" }}>Popular Tools</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.35rem" }}>
              <li><Link href="/tip-calculator">Tip Calculator</Link></li>
              <li><Link href="/final-grade-calculator">Final Grade Calculator</Link></li>
              <li><Link href="/mark-calculator">Mark Calculator</Link></li>
              <li><Link href="/unit-converter">Unit Converter</Link></li>
              <li><Link href="/pdf/merge">PDF Merge</Link></li>
            </ul>
          </div>
          <div>
            <p style={{ fontWeight: 700, marginBottom: "0.5rem" }}>Guides</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.35rem" }}>
              <li><Link href="/blog/how-to-calculate-tip">How To Calculate A Tip</Link></li>
              <li><Link href="/blog/calculate-final-grade-needed">Final Grade Guide</Link></li>
              <li><Link href="/blog/convert-common-units">Converting Common Units</Link></li>
              <li><Link href="/blog">All Guides</Link></li>
            </ul>
          </div>
          <div>
            <p style={{ fontWeight: 700, marginBottom: "0.5rem" }}>Site</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.35rem" }}>
              <li><Link href="/">All Tools</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </div>
        </nav>
        <p>© {new Date().getFullYear()} SmartEdgeTools. Free online tools for everyday tasks.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", justifyContent: "center" }}>
          <a href="https://www.saashub.com/smartedgetools?utm_source=badge&utm_campaign=badge&utm_content=smartedgetools&badge_variant=color&badge_kind=approved" target="_blank" rel="noopener noreferrer"><img src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1" alt="SmartEdgeTools badge" style={{ height: "40px", width: "auto" }} /></a>
          <a href="https://peerpush.com/p/smartedgetools" target="_blank" rel="noopener noreferrer"><img src="https://peerpush.com/p/smartedgetools/badge.png" alt="SmartEdgeTools on PeerPush" style={{ height: "40px", width: "auto" }} /></a>
          <a href="https://twelve.tools" target="_blank" rel="noopener noreferrer"><img src="https://twelve.tools/badge0-white.svg" alt="Featured on Twelve Tools" style={{ height: "40px", width: "auto" }} /></a>
          <a href="https://launchnest.io/p/smartedgetools" target="_blank"><img src="https://launchnest.io/badge/smartedgetools.svg?variant=featured" alt="SmartEdgeTools on LaunchNest" style={{ height: "40px", width: "auto" }} /></a>
          <a href="https://fazier.com/launches/smartedgetools" target="_blank"><img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light" alt="Launched on Fazier" style={{ height: "40px", width: "auto" }} /></a>
          <a href="https://devhunt.org/tool/smartedgetools" target="_blank" title="smartedgetools on DevHunt"><img src="https://devhunt.org/badge/smartedgetools.svg" alt="smartedgetools - Featured on DevHunt" style={{ height: "40px", width: "auto" }} /></a>
          <a href="https://saascity.io" target="_blank" rel="noopener"><img src="https://saascity.io/badges/featured-dark.svg" alt="Featured on SaaSCity" style={{ height: "40px", width: "auto" }} /></a>
        </div>
      </div>
    </footer>
  );
}
