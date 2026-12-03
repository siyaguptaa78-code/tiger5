'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeTigerImage } from '@/components/SafeTigerImage';
import { CoatVariant, TigerBreed, TigerImageEntry, TigerPose } from '@/types/tiger';
import '@/pages/Gallery365Page.css';

const PAGE_SIZE = 24;
const POSES: ('All' | TigerPose)[] = [
  'All',
  'Portrait',
  'Prowling',
  'Swimming',
  'Roaring',
  'Resting',
  'Cub',
  'Snow',
  'Jungle',
];
const COATS: ('All' | CoatVariant)[] = [
  'All',
  'Classic Orange',
  'Snow White',
  'Golden Tabby',
  'Pseudo-Melanistic',
  'Maltese Blue',
];

export function GalleryClient({
  entries,
  breeds,
  initialQuery = '',
}: {
  entries: TigerImageEntry[];
  breeds: TigerBreed[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [breedFilter, setBreedFilter] = useState('All');
  const [poseFilter, setPoseFilter] = useState<'All' | TigerPose>('All');
  const [coatFilter, setCoatFilter] = useState<'All' | CoatVariant>('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      const matchBreed = breedFilter === 'All' || item.breedSlug === breedFilter;
      const matchPose = poseFilter === 'All' || item.pose === poseFilter;
      const matchCoat = coatFilter === 'All' || item.coatVariant === coatFilter;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.breedName.toLowerCase().includes(q) ||
        item.habitat.toLowerCase().includes(q) ||
        String(item.dayNumber) === q;
      return matchBreed && matchPose && matchCoat && matchQ;
    });
  }, [entries, query, breedFilter, poseFilter, coatFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleFilterReset = () => {
    setQuery('');
    setBreedFilter('All');
    setPoseFilter('All');
    setCoatFilter('All');
    setPage(1);
  };

  return (
    <>
      <header className="gallery-header clay-glass-card">
        <span className="badge-pill">365 Curated Tiger Entries</span>
        <h1 className="section-heading">365 Types of Tiger Images</h1>
        <p className="section-sub">
          Filter all 365 tiger photographs by subspecies, coat variant, pose, or location.
          Click any photo for full camera metadata, habitat details, and wildlife facts.
        </p>

        <div className="gallery-filters">
          <div className="search-box glass-panel">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search Day # (1-365), location, breed..."
              aria-label="Search 365 tiger images"
            />
          </div>

          <div className="select-group">
            <label className="glass-panel select-pill">
              <SlidersHorizontal size={15} />
              <select
                value={breedFilter}
                onChange={(e) => {
                  setBreedFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by tiger breed"
              >
                <option value="All">All 13 Breeds</option>
                {breeds.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="glass-panel select-pill">
              <select
                value={coatFilter}
                onChange={(e) => {
                  setCoatFilter(e.target.value as 'All' | CoatVariant);
                  setPage(1);
                }}
                aria-label="Filter by coat variant"
              >
                {COATS.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Coat Colors' : c}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="pose-pills">
          {POSES.map((p) => (
            <button
              key={p}
              type="button"
              className={`filter-pill ${poseFilter === p ? 'active' : ''}`}
              onClick={() => {
                setPoseFilter(p);
                setPage(1);
              }}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="results-bar">
          <span>
            Showing <strong>{pageItems.length}</strong> of <strong>{filtered.length}</strong>{' '}
            matching tiger types (Page {safePage} of {totalPages})
          </span>
          {(query || breedFilter !== 'All' || poseFilter !== 'All' || coatFilter !== 'All') && (
            <button type="button" className="reset-link" onClick={handleFilterReset}>
              Reset Filters
            </button>
          )}
        </div>
      </header>

      <section className="gallery-grid">
        {pageItems.map((item) => (
          <Link key={item.id} href={`/gallery/${item.slug}`} className="gallery-card clay-card">
            <div className="gallery-thumb">
              <SafeTigerImage src={item.imageUrl} alt={item.altText} />
              <span className="day-tag">Type #{String(item.dayNumber).padStart(3, '0')}</span>
              <span className="coat-tag">{item.coatVariant}</span>
            </div>
            <div className="gallery-card-body">
              <span className="pose-pill">{item.pose}</span>
              <h2>{item.breedName}</h2>
              <p className="loc-text">{item.location}</p>
            </div>
          </Link>
        ))}
      </section>

      {totalPages > 1 && (
        <nav className="pagination-bar" aria-label="Gallery Pagination">
          <button
            type="button"
            className="clay-btn secondary"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <ChevronLeft size={18} /> Prev
          </button>
          <span className="glass-panel page-indicator">
            Page {safePage} / {totalPages}
          </span>
          <button
            type="button"
            className="clay-btn"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Next <ChevronRight size={18} />
          </button>
        </nav>
      )}
    </>
  );
}
