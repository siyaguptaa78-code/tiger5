'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { SafeTigerImage } from '@/components/SafeTigerImage';
import { TigerBreed } from '@/types/tiger';
import '@/pages/BreedsPage.css';

const CATEGORIES = [
  'All',
  'Extant Subspecies',
  'Rare Coat Morph',
  'Extinct Subspecies',
] as const;

export function BreedsClient({ breeds }: { breeds: TigerBreed[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return breeds.filter((b) => {
      const matchCat = selectedCategory === 'All' || b.category === selectedCategory;
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.scientificName.toLowerCase().includes(q) ||
        b.nativeRegion.toLowerCase().includes(q) ||
        b.coatDescription.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [breeds, selectedCategory, query]);

  return (
    <>
      <header className="breeds-hero clay-glass-card">
        <span className="badge-pill">Complete Taxonomy &amp; Genetics</span>
        <h1 className="section-heading">All Tiger Breeds, Subspecies &amp; Coat Variants</h1>
        <p className="section-sub">
          Compare all 6 living subspecies, 3 extinct island &amp; mainland lineages, and 4
          extraordinary genetic coat morphs in detail.
        </p>

        <div className="breeds-controls">
          <div className="search-box glass-panel">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search breed, region, or coat..."
              aria-label="Search tiger breeds"
            />
          </div>

          <div className="filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="breeds-grid">
        {filtered.map((breed) => (
          <article key={breed.id} className="breed-card clay-card">
            <Link href={`/breeds/${breed.slug}`} className="breed-card-img">
              <SafeTigerImage
                src={breed.image}
                alt={`${breed.name} — ${breed.coatDescription}`}
              />
              <span className="cat-badge">{breed.category}</span>
            </Link>
            <div className="breed-card-body">
              <div className="breed-card-top">
                <span className="status-chip">{breed.status}</span>
                <span className="pop-tag">{breed.population}</span>
              </div>
              <h2>
                <Link href={`/breeds/${breed.slug}`}>{breed.name}</Link>
              </h2>
              <p className="sci-name">{breed.scientificName}</p>
              <p className="breed-desc">{breed.summary}</p>
              <div className="breed-specs-mini">
                <div><strong>Region:</strong> {breed.nativeRegion}</div>
                <div><strong>Male Weight:</strong> {breed.weightMale}</div>
                <div><strong>Bite Force:</strong> {breed.biteForce}</div>
              </div>
              <Link href={`/breeds/${breed.slug}`} className="clay-btn" style={{ marginTop: '12px' }}>
                Read Full Profile
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="comparison-wrap clay-glass-card">
        <h2 className="section-heading">Tiger Breeds Quick Comparison Table</h2>
        <div className="table-scroll">
          <table className="breed-table">
            <thead>
              <tr>
                <th>Breed / Morph</th>
                <th>Status</th>
                <th>Male Weight</th>
                <th>Length</th>
                <th>Native Region</th>
              </tr>
            </thead>
            <tbody>
              {breeds.map((b) => (
                <tr key={b.id}>
                  <td>
                    <Link href={`/breeds/${b.slug}`} style={{ fontWeight: 700, color: '#d94e04' }}>
                      {b.name}
                    </Link>
                  </td>
                  <td>{b.status}</td>
                  <td>{b.weightMale}</td>
                  <td>{b.length}</td>
                  <td>{b.nativeRegion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
