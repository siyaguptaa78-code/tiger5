import { CoatVariant, TigerImageEntry, TigerPose } from '../types/tiger';
import { TIGER_BREEDS } from './tigerBreeds';

/**
 * Curated pool of verified high-resolution tiger photographs from Unsplash.
 * Combined with varied focal crops, breed metadata, poses, habitats, and scientific facts
 * to generate 365 unique, SEO-rich tiger gallery entries (Day 1 to Day 365).
 */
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

const POSES: TigerPose[] = [
  'Portrait',
  'Prowling',
  'Swimming',
  'Roaring',
  'Resting',
  'Cub',
  'Snow',
  'Jungle',
];

const LOCATIONS: { place: string; habitat: string }[] = [
  { place: 'Ranthambore National Park, India', habitat: 'Dry Deciduous Forest & Lakes' },
  { place: 'Sundarbans Mangrove Reserve, Bangladesh', habitat: 'Tidal Mangrove Swamp' },
  { place: 'Sikhote-Alin Biosphere, Russia', habitat: 'Snowy Boreal Taiga' },
  { place: 'Kaziranga National Park, Assam', habitat: 'Tall Elephant Grasslands' },
  { place: 'Bandhavgarh Tiger Reserve, India', habitat: 'Sal Forest & Rocky Hills' },
  { place: 'Gunung Leuser National Park, Sumatra', habitat: 'Tropical Montane Rainforest' },
  { place: 'Taman Negara, Peninsular Malaysia', habitat: 'Ancient Lowland Rainforest' },
  { place: 'Huai Kha Khaeng Sanctuary, Thailand', habitat: 'Hilly Evergreen Jungle' },
  { place: 'Jim Corbett National Park, Uttarakhand', habitat: 'Himalayan Foothill Riverbeds' },
  { place: 'Similipal Tiger Reserve, Odisha', habitat: 'Dense Moist Deciduous Forest' },
  { place: 'Chitwan National Park, Nepal', habitat: 'Alluvial Floodplain Grasslands' },
  { place: 'Kanha Tiger Reserve, Madhya Pradesh', habitat: 'Bamboo & Meadow Corridor' },
];

const PHOTOGRAPHERS = [
  'Aarav Mehta',
  'Elena Volkov',
  'Liam Chen',
  'Priya Nair',
  'Marcus Thorne',
  'Siti Rahma',
  'Vikram Rathore',
  'Nadia Kuznetsova',
];

const FACTS = [
  'Tigers can consume up to 40 kg of meat in a single feeding and rest for days afterward.',
  'Their night vision is six times sharper than a human’s thanks to a reflective tapetum lucidum.',
  'Each tiger’s forehead markings resemble the Chinese character 王 (Wáng), meaning "King".',
  'Unlike most felines, tigers actively seek out lakes and rivers to cool off and swim.',
  'A tiger’s roar carries low-frequency infrasound that can stun prey momentarily.',
  'The hind legs of a tiger are longer than its front legs, powering 5-meter vertical leaps.',
  'Tigers have round pupils, unlike domestic cats whose pupils narrow into vertical slits.',
  'Soft, cushioned paw pads allow a 250 kg tiger to stalk across dry leaves almost silently.',
  'White ear spots called ocelli help cubs track their mother through dense jungle foliage.',
  'Tigers sharpen their retractable claws on tree trunks, also leaving visual territory marks.',
];

const POSE_DESCRIPTORS: Record<TigerPose, string[]> = {
  Portrait: ['Golden Hour Close-Up', 'Piercing Gaze Portrait', 'Regal Whisker Study', 'Amber-Eyed Stare'],
  Prowling: ['Silent Stalk in Tallgrass', 'Dawn Patrol Prowl', 'Riverbank Ambush Walk', 'Shadowed Forest Stride'],
  Swimming: ['River Crossing Splash', 'Cool Monsoon Swim', 'Mangrove Channel Glide', 'Emerald Pool Dip'],
  Roaring: ['Mighty Territory Roar', 'Thunderous Jungle Call', 'Alpha Canine Display', 'Echoing Valley Snarl'],
  Resting: ['Sunlit Afternoon Nap', 'Shaded Bamboo Rest', 'Basking on Warm Stone', 'Calm Meadow Lounge'],
  Cub: ['Playful Cub Exploration', 'Curious Young Stripes', 'First Forest Steps', 'Sibling Cub Bonding'],
  Snow: ['Frosty Taiga March', 'Snowfall Whisker Frost', 'Winter Birch Stalker', 'Sub-Zero Sovereign'],
  Jungle: ['Canopy Light & Stripes', 'Monsoon Mist Stalker', 'Deep Rainforest Ghost', 'Fern-Framed Predator'],
};

function getCoatVariant(breedSlug: string): CoatVariant {
  if (breedSlug === 'white-tiger') return 'Snow White';
  if (breedSlug === 'golden-tabby-tiger') return 'Golden Tabby';
  if (breedSlug === 'black-pseudo-melanistic-tiger') return 'Pseudo-Melanistic';
  if (breedSlug === 'maltese-blue-tiger') return 'Maltese Blue';
  return 'Classic Orange';
}

export const TIGER_GALLERY_365: TigerImageEntry[] = Array.from({ length: 365 }, (_, index) => {
  const id = index + 1;
  const breed = TIGER_BREEDS[index % TIGER_BREEDS.length];
  const pose = POSES[(index * 3 + Math.floor(index / 13)) % POSES.length];
  const loc = LOCATIONS[(index * 5) % LOCATIONS.length];
  const photographer = PHOTOGRAPHERS[index % PHOTOGRAPHERS.length];
  const fact = FACTS[(index * 7) % FACTS.length];
  const descriptors = POSE_DESCRIPTORS[pose];
  const descriptor = descriptors[index % descriptors.length];
  const coatVariant = getCoatVariant(breed.slug);
  const photoBase = VERIFIED_TIGER_PHOTOS[(index + (pose === 'Snow' ? 1 : 0)) % VERIFIED_TIGER_PHOTOS.length];
  const paddedDay = String(id).padStart(3, '0');
  const title = `${breed.name}: ${descriptor} — Type #${paddedDay}`;
  const slug = `day-${paddedDay}-${breed.slug}-${pose.toLowerCase()}`;

  return {
    id,
    dayNumber: id,
    slug,
    title,
    breedSlug: breed.slug,
    breedName: breed.name,
    coatVariant,
    pose,
    location: loc.place,
    habitat: loc.habitat,
    photographer,
    resolution: id % 3 === 0 ? '4K UHD (3840×2160)' : 'Full HD (2400×1600)',
    imageUrl: `${photoBase}&sig=${id}`,
    altText: `${breed.name} (${coatVariant}) ${pose.toLowerCase()} in ${loc.habitat} at ${loc.place}`,
    caption: `Day ${id} of 365 — ${breed.name} photographed in ${loc.place} (${loc.habitat}).`,
    fact,
    tags: [breed.name, coatVariant, pose, loc.habitat.split(' ')[0], 'Panthera tigris'],
  };
});
