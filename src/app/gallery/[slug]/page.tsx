import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, MapPin, Camera, Sparkles } from 'lucide-react';
import { SafeTigerImage } from '@/components/SafeTigerImage';
import { TIGER_GALLERY_365 } from '@/data/tigerGallery365';
import '@/pages/GalleryDetailPage.css';

export async function generateStaticParams() {
  return TIGER_GALLERY_365.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = TIGER_GALLERY_365.find((entry) => entry.slug === slug);
  if (!item) return { title: 'Tiger Image Not Found' };

  return {
    title: item.title,
    description: item.caption,
    alternates: { canonical: `/gallery/${item.slug}` },
    openGraph: {
      title: item.title,
      description: item.caption,
      type: 'article',
      images: [{ url: item.imageUrl, alt: item.altText }],
    },
  };
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = TIGER_GALLERY_365.findIndex((entry) => entry.slug === slug);
  const item = index >= 0 ? TIGER_GALLERY_365[index] : undefined;
  if (!item) notFound();

  const prevItem = index > 0 ? TIGER_GALLERY_365[index - 1] : null;
  const nextItem = index < TIGER_GALLERY_365.length - 1 ? TIGER_GALLERY_365[index + 1] : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    name: item.title,
    description: item.caption,
    contentUrl: item.imageUrl,
    creditText: item.photographer,
  };

  return (
    <div className="page-wrapper container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link href="/gallery" className="back-link">
        <ArrowLeft size={18} /> Back to 365 Tiger Gallery
      </Link>

      <article className="photo-detail-card clay-glass-card">
        <div className="photo-detail-frame">
          <SafeTigerImage src={item.imageUrl} alt={item.altText} loading="eager" />
        </div>

        <div className="photo-detail-meta">
          <div className="detail-badges">
            <span className="badge-pill">Day {item.dayNumber} of 365</span>
            <span className="pose-pill">{item.pose}</span>
            <span className="status-chip">{item.coatVariant}</span>
          </div>

          <h1>{item.title}</h1>
          <p className="detail-lead">{item.caption}</p>

          <div className="meta-list">
            <div className="glass-panel meta-row">
              <MapPin size={18} color="#ff6b1a" />
              <div>
                <span>Location &amp; Habitat</span>
                <strong>{item.location} — {item.habitat}</strong>
              </div>
            </div>
            <div className="glass-panel meta-row">
              <Camera size={18} color="#00bfa6" />
              <div>
                <span>Photographer &amp; Resolution</span>
                <strong>{item.photographer} • {item.resolution}</strong>
              </div>
            </div>
            <div className="glass-panel meta-row">
              <Sparkles size={18} color="#ffb800" />
              <div>
                <span>Wildlife Fact</span>
                <strong>{item.fact}</strong>
              </div>
            </div>
          </div>

          <div className="detail-actions">
            <Link href={`/breeds/${item.breedSlug}`} className="clay-btn">
              Explore {item.breedName} Profile
            </Link>
          </div>
        </div>
      </article>

      <div className="day-nav">
        {prevItem ? (
          <Link href={`/gallery/${prevItem.slug}`} className="clay-btn secondary">
            <ArrowLeft size={17} /> Day #{prevItem.dayNumber}
          </Link>
        ) : (
          <span />
        )}
        {nextItem && (
          <Link href={`/gallery/${nextItem.slug}`} className="clay-btn teal">
            Day #{nextItem.dayNumber} <ArrowRight size={17} />
          </Link>
        )}
      </div>
    </div>
  );
}
