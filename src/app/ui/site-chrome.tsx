import Link from "next/link";
import MobileNavigation from "./mobile-navigation";
import { navigation } from "./archive-data";

const archiveLinks = navigation.slice(3, 14).filter((item) => item.href !== "/books");
const primaryLinks = [navigation[1], navigation[2], navigation[4], navigation[14]];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Dr. P.K. Manoharan, home">
        <span className="monogram" aria-hidden="true">P<span>K</span>M</span>
        <span className="wordmark-name">Dr. P.K. Manoharan<small>THE ACADEMIC ARCHIVE</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {primaryLinks.slice(0, 2).map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        <details className="nav-dropdown">
          <summary>Explore the archive</summary>
          <div className="nav-dropdown-panel">
            {archiveLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}<span aria-hidden="true">↗</span></Link>)}
          </div>
        </details>
        <Link href={primaryLinks[2].href}>{primaryLinks[2].label}</Link>
        <Link className="header-contact" href={primaryLinks[3].href}>{primaryLinks[3].label}<span aria-hidden="true">↗</span></Link>
      </nav>
      <MobileNavigation items={navigation} />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <Link href="/" className="footer-brand">
          <span className="monogram">P<span>K</span>M</span>
          <span className="wordmark-name">Dr. P.K. Manoharan<small>AN ACADEMIC ARCHIVE</small></span>
        </Link>
        <nav aria-label="Footer navigation">
          {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <p>A life in education.<br /><em>Scholarship. Leadership. Service.</em></p>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DR. P.K. MANOHARAN · BIOGRAPHICAL ARCHIVE</span>
        <Link href="/">BACK TO THE BEGINNING ↑</Link>
      </div>
    </footer>
  );
}
