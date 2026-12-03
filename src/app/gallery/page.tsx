import type { Metadata } from 'next';
import { GalleryClient } from '@/components/GalleryClient';
import { TIGER_GALLERY_365 } from '@/data/tigerGallery365';
import { TIGER_BREEDS } from '@/data/tigerBreeds';

export const metadata: Metadata = {
  title: '365 Tiger Images Gallery — Every Breed, Pose & Habitat',
  description:
    'Explore 365 unique high-resolution tiger photographs across Bengal, Siberian, Sumatran, Malayan, White, Golden Tabby, and Black tigers.',
  alternates: { canonical: '/gallery' },
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '365 Types of Tiger Images Gallery — TigerVerse 365',
    description:
      'Browse all 365 unique tiger photographs categorized by subspecies, coat morph, habitat, and pose.',
    numberOfItems: 365,
  };

  return (
    <div className="page-wrapper container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryClient entries={TIGER_GALLERY_365} breeds={TIGER_BREEDS} initialQuery={q} />
    </div>
  );
}
