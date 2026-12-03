import type { Metadata } from 'next';
import Link from 'next/link';
import { ENCYCLOPEDIA_SECTIONS } from '@/data/encyclopediaData';
import '@/pages/EncyclopediaPage.css';

export const metadata: Metadata = {
  title: 'Complete Tiger Encyclopedia — Anatomy, Diet, Lifecycle & Stripes',
  description:
    'Learn everything about tigers in one place: why tiger stripes are unique, hunting mechanics, bite force, cub lifecycle, communication, and habitats.',
  alternates: { canonical: '/encyclopedia' },
};

export default function EncyclopediaPage() {
  return (
    <div className="page-wrapper container">
      <header className="ency-hero clay-glass-card">
        <span className="badge-pill">Everything About Panthera tigris</span>
        <h1 className="section-heading">The Complete Tiger Encyclopedia</h1>
        <p className="section-sub">
          A deep-dive scientific guide into tiger anatomy, stealth hunting, cub development,
          roar acoustics, and global habitats.
        </p>
      </header>

      <div className="ency-sections">
        {ENCYCLOPEDIA_SECTIONS.map((sec) => (
          <section key={sec.id} id={sec.id} className="ency-card clay-card">
            <h2>{sec.title}</h2>
            <p className="ency-subtitle">{sec.subtitle}</p>

            <div className="ency-highlights">
              {sec.highlights.map((h) => (
                <div key={h.label} className="glass-panel highlight-box">
                  <span>{h.label}</span>
                  <strong>{h.value}</strong>
                </div>
              ))}
            </div>

            <div className="ency-paragraphs">
              {sec.content.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="ency-footer-cta clay-glass-card">
        <h2>Ready to see all 365 tiger moments?</h2>
        <div className="cta-actions">
          <Link href="/gallery" className="clay-btn">Open 365 Gallery</Link>
          <Link href="/breeds" className="clay-btn teal">Compare All 13 Breeds</Link>
        </div>
      </div>
    </div>
  );
}
