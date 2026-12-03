import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Trees, AlertTriangle, HeartHandshake } from 'lucide-react';
import { TIGER_BREEDS } from '@/data/tigerBreeds';
import '@/pages/ConservationPage.css';

export const metadata: Metadata = {
  title: 'Tiger Conservation Hub — Wild Population, IUCN Status & TX2',
  description:
    'Track global wild tiger population recovery (~5,574 tigers), IUCN Red List status by subspecies, poaching threats, and wildlife corridor protection.',
  alternates: { canonical: '/conservation' },
};

export default function ConservationPage() {
  const endangeredCount = TIGER_BREEDS.filter((b) => b.status === 'Endangered').length;
  const criticalCount = TIGER_BREEDS.filter((b) => b.status === 'Critically Endangered').length;
  const extinctCount = TIGER_BREEDS.filter((b) => b.status === 'Extinct').length;

  return (
    <div className="page-wrapper container">
      <header className="cons-hero clay-glass-card">
        <span className="badge-pill">
          <ShieldCheck size={15} /> Global Tiger Recovery
        </span>
        <h1 className="section-heading">Tiger Conservation &amp; Population Hub</h1>
        <p className="section-sub">
          From an all-time low of ~3,200 wild tigers in 2010 to over 5,574 today — discover
          how science, rangers, and forest corridors are saving Panthera tigris.
        </p>

        <div className="cons-kpi-grid">
          <div className="clay-card kpi-card">
            <strong>~5,574</strong>
            <span>Wild Tigers Worldwide</span>
          </div>
          <div className="clay-card kpi-card">
            <strong>{endangeredCount}</strong>
            <span>Endangered Subspecies</span>
          </div>
          <div className="clay-card kpi-card">
            <strong>{criticalCount}</strong>
            <span>Critically Endangered</span>
          </div>
          <div className="clay-card kpi-card">
            <strong>{extinctCount}</strong>
            <span>Extinct Subspecies</span>
          </div>
        </div>
      </header>

      <section className="cons-cards">
        <article className="clay-card cons-box">
          <Trees size={28} color="#00bfa6" />
          <h2>Forest Corridors &amp; Rewilding</h2>
          <p>
            Connecting fragmented reserves allows young tigers to disperse safely and prevents
            inbreeding. India’s Terai Arc Landscape and Kazakhstan’s Ili-Balkhash rewilding
            project are leading global models.
          </p>
        </article>

        <article className="clay-card cons-box">
          <AlertTriangle size={28} color="#ff476f" />
          <h2>Primary Threats</h2>
          <p>
            Deforestation for agriculture, human-wildlife conflict at forest edges, prey
            depletion, and illegal wildlife trafficking remain the biggest dangers to Sumatran
            and Malayan tigers.
          </p>
        </article>

        <article className="clay-card cons-box">
          <HeartHandshake size={28} color="#ff6b1a" />
          <h2>How You Can Help</h2>
          <p>
            Support certified sustainable palm oil, donate to verified ranger patrols (WWF TX2,
            Panthera, Wildlife Trust of India), and never purchase wildlife-derived products.
          </p>
        </article>
      </section>

      <div className="ency-footer-cta clay-glass-card">
        <h2>Explore Every Subspecies Status</h2>
        <Link href="/breeds" className="clay-btn">
          View All 13 Tiger Breeds
        </Link>
      </div>
    </div>
  );
}
