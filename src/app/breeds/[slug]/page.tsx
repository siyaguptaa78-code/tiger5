import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SafeTigerImage } from '@/components/SafeTigerImage';
import { TIGER_BREEDS } from '@/data/tigerBreeds';
import { TIGER_GALLERY_365 } from '@/data/tigerGallery365';
import '@/pages/BreedDetailPage.css';

export async function generateStaticParams() {
  return TIGER_BREEDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const breed = TIGER_BREEDS.find((b) => b.slug === slug);
  if (!breed) return { title: 'Tiger Breed Not Found' };

  return {
    title: `${breed.name} — Habitat, Size, Diet & Photos`,
    description: breed.summary,
    alternates: { canonical: `/breeds/${breed.slug}` },
    openGraph: {
      title: `${breed.name} (${breed.scientificName})`,
      description: breed.summary,
      type: 'article',
      images: [{ url: breed.image, alt: breed.name }],
    },
  };
}

export default async function BreedDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const breed = TIGER_BREEDS.find((b) => b.slug === slug);
  if (!breed) notFound();

  const relatedPhotos = TIGER_GALLERY_365.filter((img) => img.breedSlug === breed.slug).slice(0, 8);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${breed.name} (${breed.scientificName}) — Facts, Size, Habitat & Photos`,
    description: breed.summary,
    image: breed.image,
    author: { '@type': 'Organization', name: 'TigerVerse 365' },
  };

  return (
    <div className="page-wrapper container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link href="/breeds" className="back-link">
        <ArrowLeft size={18} /> Back to All Tiger Breeds
      </Link>

      <article className="breed-detail-hero clay-glass-card">
        <div className="breed-detail-img">
          <SafeTigerImage src={breed.image} alt={`${breed.name} (${breed.scientificName})`} loading="eager" />
        </div>
        <div className="breed-detail-info">
          <div className="detail-badges">
            <span className="badge-pill">{breed.category}</span>
            <span className="status-chip">{breed.status}</span>
          </div>
          <h1>{breed.name}</h1>
          <p className="sci-name">{breed.scientificName}</p>
          <p className="detail-lead">{breed.summary}</p>

          <div className="specs-grid">
            <div className="spec-box glass-panel">
              <span>Population</span>
              <strong>{breed.population}</strong>
            </div>
            <div className="spec-box glass-panel">
              <span>Native Region</span>
              <strong>{breed.nativeRegion}</strong>
            </div>
            <div className="spec-box glass-panel">
              <span>Male Weight</span>
              <strong>{breed.weightMale}</strong>
            </div>
            <div className="spec-box glass-panel">
              <span>Female Weight</span>
              <strong>{breed.weightFemale}</strong>
            </div>
            <div className="spec-box glass-panel">
              <span>Length</span>
              <strong>{breed.length}</strong>
            </div>
            <div className="spec-box glass-panel">
              <span>Bite Force / Speed</span>
              <strong>{breed.biteForce} • {breed.topSpeed}</strong>
            </div>
          </div>
        </div>
      </article>

      <section className="detail-sections">
        <div className="clay-card detail-block">
          <h2>Coat, Habitat &amp; Diet</h2>
          <p><strong>Coat &amp; Markings:</strong> {breed.coatDescription}</p>
          <p><strong>Habitat:</strong> {breed.habitat}</p>
          <p><strong>Primary Diet:</strong> {breed.diet}</p>
          <p><strong>Lifespan:</strong> {breed.lifespan}</p>
        </div>

        <div className="clay-card detail-block">
          <h2>History &amp; Conservation Context</h2>
          <p>{breed.detailedHistory}</p>
          <h3>Key Scientific Facts</h3>
          <ul className="facts-ul">
            {breed.funFacts.map((fact) => (
              <li key={fact}>
                <CheckCircle2 size={18} color="#00bfa6" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="related-gallery">
        <h2 className="section-heading">{breed.name} in the 365 Gallery</h2>
        <div className="related-grid">
          {relatedPhotos.map((item) => (
            <Link key={item.id} href={`/gallery/${item.slug}`} className="clay-card related-item">
              <SafeTigerImage src={item.imageUrl} alt={item.altText} />
              <span>#{String(item.dayNumber).padStart(3, '0')} • {item.pose}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
