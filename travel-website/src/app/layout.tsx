import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'TravelExplorer - Discover Amazing Tours & Travel Experiences',
    template: '%s | TravelExplorer',
  },
  description: 'Discover the world with our expertly crafted tours and travel experiences. From adventure seekers to culture enthusiasts, we create unforgettable journeys.',
  keywords: ['travel', 'tours', 'vacation', 'adventure', 'cultural tours', 'safari', 'destinations'],
  authors: [{ name: 'TravelExplorer Team' }],
  creator: 'TravelExplorer',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://travelexplorer.com',
    title: 'TravelExplorer - Discover Amazing Tours & Travel Experiences',
    description: 'Discover the world with our expertly crafted tours and travel experiences. From adventure seekers to culture enthusiasts, we create unforgettable journeys.',
    siteName: 'TravelExplorer',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TravelExplorer - Discover Amazing Tours & Travel Experiences',
    description: 'Discover the world with our expertly crafted tours and travel experiences. From adventure seekers to culture enthusiasts, we create unforgettable journeys.',
    creator: '@travelexplorer',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}