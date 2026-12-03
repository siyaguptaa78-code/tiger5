import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, ArrowRight, Images, Layers, ShieldCheck } from 'lucide-react';
import { SafeTigerImage } from '@/components/SafeTigerImage';
import { HomeFAQ } from '@/components/HomeFAQ';
import { TIGER_BREEDS } from '@/data/tigerBreeds';
import { TIGER_GALLERY_365 } from '@/data/tigerGallery365';
import { TIGER_FAQS } from '@/data/encyclopediaData';
import '@/pages/HomePage.css';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const featuredBreeds = TIGER_BREEDS.slice(0, 6);
  const spotlightImages = TIGER_GALLERY_365.slice(0, 8);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'TigerVerse 365',
      url: 'https://tigerverse365.com/',
      description:
        'Complete tiger encyclopedia featuring 365 unique tiger images, all 9 tiger subspecies, rare genetic coat morphs, habitats, anatomy, and conservation.',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://tigerverse365.com/gallery?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: TIGER_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <div className="page-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="container hero-section">
        <div className="hero-grid clay-glass-card">
          <div className="hero-copy">
            <span className="badge-pill">
              <Sparkles size={15} /> 365 Tiger Images • All Breeds • Complete Wiki
            </span>
            <h1>
              Everything About <span className="gradient-text">Tigers</span> in One Bright Place
            </h1>
            <p className="hero-lead">
              Explore <strong>365 curated tiger photographs</strong>, compare all{' '}
              <strong>9 tiger subspecies &amp; 4 rare coat morphs</strong>, and dive into
              verified wildlife science, habitats, anatomy, and global conservation.
            </p>
            <div className="hero-actions">
              <Link href="/gallery" className="clay-btn">
                <Images size={18} /> Explore 365 Tiger Gallery
              </Link>
              <Link href="/breeds" className="clay-btn secondary">
                <Layers size={18} /> Browse All 13 Breeds
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-chip glass-panel">
                <strong>365</strong>
                <span>Tiger Images</span>
              </div>
              <div className="stat-chip glass-panel">
                <strong>13</strong>
                <span>Breeds &amp; Morphs</span>
              </div>
              <div className="stat-chip glass-panel">
                <strong>~5,574</strong>
                <span>Wild Tigers Left</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame clay-card">
              <SafeTigerImage
                src={TIGER_BREEDS[0].image}
                alt="Royal Bengal Tiger portrait in golden sunlight"
                loading="eager"
              />
              <div className="hero-float-badge glass-panel">
                <span>🔥 Type #001 / 365</span>
                <strong>Panthera tigris tigris</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container home-section">
        <div className="section-header-row">
          <div>
            <span className="badge-pill">365 Daily Tiger Collection</span>
            <h2 className="section-heading">365 Types of Tiger Photography</h2>
            <p className="section-sub">
              From snow-covered Siberian taiga patrols to Sundarbans river swims and rare
              White &amp; Golden Tabby coats.
            </p>
          </div>
          <Link href="/gallery" className="clay-btn teal">
            View All 365 <ArrowRight size={17} />
          </Link>
        </div>

        <div className="preview-grid">
          {spotlightImages.map((item) => (
            <Link key={item.id} href={`/gallery/${item.slug}`} className="preview-card clay-card">
              <div className="preview-img-wrap">
                <SafeTigerImage src={item.imageUrl} alt={item.altText} />
                <span className="day-tag">#{String(item.dayNumber).padStart(3, '0')}</span>
              </div>
              <div className="preview-body">
                <span className="pose-pill">{item.pose}</span>
                <h3>{item.breedName}</h3>
                <p>{item.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container home-section">
        <div className="section-header-row">
          <div>
            <span className="badge-pill">Subspecies &amp; Rare Morphs</span>
            <h2 className="section-heading">Explore Different Tiger Breeds</h2>
            <p className="section-sub">
              Compare size, bite force, speed, coat genetics, and conservation status across
              every tiger lineage.
            </p>
          </div>
          <Link href="/breeds" className="clay-btn secondary">
            All 13 Breeds <ArrowRight size={17} />
          </Link>
        </div>

        <div className="breeds-home-grid">
          {featuredBreeds.map((breed) => (
            <Link key={breed.id} href={`/breeds/${breed.slug}`} className="breed-home-card clay-glass-card">
              <div className="breed-home-img">
                <SafeTigerImage src={breed.image} alt={`${breed.name} (${breed.scientificName})`} />
              </div>
              <div className="breed-home-content">
                <span className="status-chip">{breed.status}</span>
                <h3>{breed.name}</h3>
                <p className="sci-name">{breed.scientificName}</p>
                <p className="breed-summary">{breed.summary}</p>
                <div className="breed-mini-stats">
                  <span>⚖️ {breed.weightMale}</span>
                  <span>⚡ {breed.topSpeed}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container home-section">
        <div className="cta-banner clay-glass-card">
          <div>
            <span className="badge-pill">
              <ShieldCheck size={15} /> Global TX2 &amp; Project Tiger
            </span>
            <h2 className="section-heading">Protect Wild Tigers &amp; Forest Corridors</h2>
            <p className="section-sub">
              Learn how anti-poaching technology, community-led eco-tourism, and habitat
              corridors helped wild tigers rebound from 3,200 to over 5,500.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/encyclopedia" className="clay-btn secondary">
              Read Encyclopedia
            </Link>
            <Link href="/conservation" className="clay-btn">
              Conservation Hub
            </Link>
          </div>
        </div>
      </section>

      <section className="container home-section">
        <span className="badge-pill">Frequently Asked Questions</span>
        <h2 className="section-heading">Quick Tiger Facts &amp; Answers</h2>
        <HomeFAQ faqs={TIGER_FAQS} />
      </section>
    </div>
  );
}
