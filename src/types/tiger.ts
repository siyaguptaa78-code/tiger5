export type ConservationStatus =
  | 'Endangered'
  | 'Critically Endangered'
  | 'Extinct'
  | 'Rare Genetic Morph';

export interface TigerBreed {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  category: 'Extant Subspecies' | 'Extinct Subspecies' | 'Rare Coat Morph';
  status: ConservationStatus;
  population: string;
  nativeRegion: string;
  habitat: string;
  weightMale: string;
  weightFemale: string;
  length: string;
  topSpeed: string;
  biteForce: string;
  lifespan: string;
  diet: string;
  coatDescription: string;
  summary: string;
  detailedHistory: string;
  funFacts: string[];
  image: string;
  accentColor: string;
}

export type TigerPose =
  | 'Portrait'
  | 'Prowling'
  | 'Swimming'
  | 'Roaring'
  | 'Resting'
  | 'Cub'
  | 'Snow'
  | 'Jungle';

export type CoatVariant =
  | 'Classic Orange'
  | 'Snow White'
  | 'Golden Tabby'
  | 'Pseudo-Melanistic'
  | 'Maltese Blue';

export interface TigerImageEntry {
  id: number;
  dayNumber: number;
  slug: string;
  title: string;
  breedSlug: string;
  breedName: string;
  coatVariant: CoatVariant;
  pose: TigerPose;
  location: string;
  habitat: string;
  photographer: string;
  resolution: string;
  imageUrl: string;
  altText: string;
  caption: string;
  fact: string;
  tags: string[];
}

export interface EncyclopediaSection {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  highlights: { label: string; value: string }[];
  content: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}
