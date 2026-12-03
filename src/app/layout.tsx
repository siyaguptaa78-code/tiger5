import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import '@/styles/theme.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tigerverse365.com'),
  title: {
    default: 'TigerVerse 365 — 365 Tiger Images, All Tiger Breeds & Complete Encyclopedia',
    template: '%s | TigerVerse 365',
  },
  description:
    'Discover 365 unique tiger images, all 9 tiger subspecies (Bengal, Siberian, Sumatran, Malayan, Indochinese, South China, Caspian, Javan, Bali), rare White & Golden tigers, habitats, and conservation facts.',
  keywords: [
    'tiger',
    '365 tiger images',
    'tiger breeds',
    'bengal tiger',
    'siberian tiger',
    'white tiger',
    'golden tabby tiger',
    'tiger encyclopedia',
    'tiger conservation',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'googlea1fefbd6f5454ead',
  },
  openGraph: {
    type: 'website',
    siteName: 'TigerVerse 365',
    locale: 'en_US',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=85',
        width: 1200,
        height: 630,
        alt: 'Royal Bengal Tiger — TigerVerse 365',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
