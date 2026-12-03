import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://tigerverse365.com';
const today = new Date().toISOString().split('T')[0];

const VERIFIED_TIGER_PHOTOS = [
  'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1615963244664-5b845b2025ee?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1551972251-12070d63502a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1501705388883-4ed8a543392c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1477764250597-dffe9f601ae8?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1500463959177-e0869687df26?auto=format&fit=crop&w=900&q=80',
];

const escapeXml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const staticRoutes = [
  { loc: '/', changefreq: 'daily', priority: '1.0' },
  { loc: '/gallery', changefreq: 'daily', priority: '0.95' },
  { loc: '/breeds', changefreq: 'weekly', priority: '0.95' },
  { loc: '/encyclopedia', changefreq: 'weekly', priority: '0.9' },
  { loc: '/conservation', changefreq: 'weekly', priority: '0.9' },
];

const breeds = [
  { slug: 'bengal-tiger', name: 'Royal Bengal Tiger' },
  { slug: 'siberian-tiger', name: 'Siberian (Amur) Tiger' },
  { slug: 'sumatran-tiger', name: 'Sumatran Tiger' },
  { slug: 'malayan-tiger', name: 'Malayan Tiger' },
  { slug: 'indochinese-tiger', name: 'Indochinese Tiger' },
  { slug: 'south-china-tiger', name: 'South China Tiger' },
  { slug: 'white-tiger', name: 'White Bengal Tiger' },
  { slug: 'golden-tabby-tiger', name: 'Golden Tabby Tiger' },
  { slug: 'black-pseudo-melanistic-tiger', name: 'Black (Pseudo-Melanistic) Tiger' },
  { slug: 'maltese-blue-tiger', name: 'Maltese (Blue) Tiger' },
  { slug: 'caspian-tiger', name: 'Caspian Tiger' },
  { slug: 'javan-tiger', name: 'Javan Tiger' },
  { slug: 'bali-tiger', name: 'Bali Tiger' },
];

const poses = ['portrait', 'prowling', 'swimming', 'roaring', 'resting', 'cub', 'snow', 'jungle'];

const breedEntries = breeds.map((b, i) => ({
  loc: `/breeds/${b.slug}`,
  changefreq: 'weekly',
  priority: '0.85',
  image: {
    loc: VERIFIED_TIGER_PHOTOS[i % VERIFIED_TIGER_PHOTOS.length],
    title: `${b.name} — Subspecies Profile & Photos`,
    caption: `Detailed facts, habitat, weight, bite force, and conservation status for ${b.name}.`,
  },
}));

const galleryEntries = Array.from({ length: 365 }, (_, index) => {
  const id = index + 1;
  const breed = breeds[index % breeds.length];
  const pose = poses[(index * 3 + Math.floor(index / 13)) % poses.length];
  const paddedDay = String(id).padStart(3, '0');
  const photoBase =
    VERIFIED_TIGER_PHOTOS[(index + (pose === 'snow' ? 1 : 0)) % VERIFIED_TIGER_PHOTOS.length];

  return {
    loc: `/gallery/day-${paddedDay}-${breed.slug}-${pose}`,
    changefreq: 'monthly',
    priority: '0.75',
    image: {
      loc: `${photoBase}&sig=${id}`,
      title: `${breed.name} (${pose}) — Type #${paddedDay}`,
      caption: `Day ${id} of 365: ${breed.name} photographed in ${pose} pose.`,
    },
  };
});

const allUrls = [...staticRoutes, ...breedEntries, ...galleryEntries];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allUrls
  .map((u) => {
    const imgBlock = u.image
      ? `
    <image:image>
      <image:loc>${escapeXml(u.image.loc)}</image:loc>
      <image:title>${escapeXml(u.image.title)}</image:title>
      <image:caption>${escapeXml(u.image.caption)}</image:caption>
    </image:image>`
      : '';
    return `  <url>
    <loc>${SITE}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${imgBlock}
  </url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.resolve('public/sitemap.xml'), xml, 'utf-8');
console.log(`Generated Google Image Sitemap public/sitemap.xml with ${allUrls.length} URLs.`);
