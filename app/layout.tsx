import type { Metadata } from 'next';
import '../src/index.css';

export const metadata: Metadata = {
  title: {
    default: 'Urban Stays Rwanda | Homes, Land, Lodging & Hospitality Services',
    template: '%s | Urban Stays Rwanda',
  },
  description: 'Urban Stays connects people with land, homes, rentals, lodges, hotels and restaurants across Rwanda. Find a house, book a stay, promote your property or connect with the right tenant.',
  keywords: [
    'houses for rent in Rwanda',
    'house hunting Kigali',
    'apartments in Kigali',
    'land for sale Rwanda',
    'lodges and hotels Rwanda',
    'short stay accommodation Rwanda',
    'property services Kigali',
    'Urban Stays Rwanda',
  ],
  openGraph: {
    title: 'Urban Stays Rwanda | Find your next place',
    description: 'Homes, land, rentals, lodging and hospitality support connected with a human touch.',
    type: 'website',
    locale: 'en_RW',
    siteName: 'Urban Stays Rwanda',
    images: [{ url: '/images/WhatsApp_Image_2026-10-29_at_18.38.27 copy 2.jpeg', width: 1024, height: 1024, alt: 'Urban Stays Rwanda logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Urban Stays Rwanda | Homes, Land & Stays',
    description: 'Find a home, land, rental, lodge, hotel or restaurant opportunity with Urban Stays.',
    images: ['/images/WhatsApp_Image_2026-10-29_at_18.38.27 copy 2.jpeg'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/images/WhatsApp_Image_2026-10-29_at_18.38.27 copy 2.jpeg' },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Urban Stays Rwanda',
  description: 'Property, accommodation and hospitality connections across Rwanda.',
  email: 'urbanstayrw@gmail.com',
  telephone: '+250798427718',
  areaServed: { '@type': 'Country', name: 'Rwanda' },
  sameAs: [
    'https://www.instagram.com/urbanstayz__?rpxt=MW9ndmh6cWxieGp3cA==',
    'https://www.tiktok.com/@urbanstayz?_r=1&_t=ZS-9BQk5vNrpp7',
  ],
  serviceType: [
    'House hunting',
    'Land and property connections',
    'House and apartment rentals',
    'Lodging and hotel reservations',
    'Hospitality marketing',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-RW">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
