import Link from 'next/link';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid clay-glass-card">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🐯</span>
              <strong>TigerVerse 365</strong>
            </div>
            <p>
              The complete Next.js encyclopedia of tigers — featuring 365 unique tiger
              photographs, all 9 subspecies, rare genetic coat morphs, habitat data, and
              global conservation insights.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/gallery">365 Tiger Gallery</Link></li>
              <li><Link href="/breeds">All Tiger Breeds</Link></li>
              <li><Link href="/encyclopedia">Tiger Encyclopedia</Link></li>
              <li><Link href="/conservation">Conservation Hub</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Popular Breeds</h4>
            <ul>
              <li><Link href="/breeds/bengal-tiger">Royal Bengal Tiger</Link></li>
              <li><Link href="/breeds/siberian-tiger">Siberian (Amur) Tiger</Link></li>
              <li><Link href="/breeds/sumatran-tiger">Sumatran Tiger</Link></li>
              <li><Link href="/breeds/white-tiger">White Bengal Tiger</Link></li>
              <li><Link href="/breeds/golden-tabby-tiger">Golden Tabby Tiger</Link></li>
            </ul>
          </div>

          <div className="footer-seo-note">
            <h4>SEO &amp; Open Data</h4>
            <p>
              Pre-rendered with Next.js App Router, Schema.org JSON-LD, semantic HTML5,
              canonical URLs, and a 383-URL Google Image Sitemap.
            </p>
            <a href="/sitemap.xml" className="sitemap-pill">
              View Sitemap.xml
            </a>
          </div>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} TigerVerse 365 — Everything About Tigers in One Place.
        </p>
      </div>
    </footer>
  );
}
