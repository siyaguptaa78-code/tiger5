import type { Metadata } from 'next';
import { BreedsClient } from '@/components/BreedsClient';
import { TIGER_BREEDS } from '@/data/tigerBreeds';

export const metadata: Metadata = {
  title: 'All 13 Tiger Breeds, Subspecies & Rare Coat Morphs',
  description:
    'Complete guide to every tiger breed: Bengal, Siberian, Sumatran, Malayan, Indochinese, South China, White Tiger, Golden Tabby, Black Tiger, Maltese, Caspian, Javan, and Bali.',
  alternates: { canonical: '/breeds' },
};

export default function BreedsPage() {
  return (
    <div className="page-wrapper container">
      <BreedsClient breeds={TIGER_BREEDS} />
    </div>
  );
}
