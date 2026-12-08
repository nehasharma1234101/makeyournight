import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://makeurnight.com'),
  title: {
    default: 'Escorts in Delhi | Make Your Night — 30 Verified Russian, Independent & Celebrity Escorts',
    template: '%s',
  },
  description:
    'Explore 30 verified escorts in Delhi at makeurnight.com. Book Russian escorts in Delhi, independent escorts, celebrity models & 24/7 VIP call girls in Aerocity, Chanakyapuri, Noida & South Delhi.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: 'Make Your Night Delhi',
  },
  verification: {
    google: 'H-G6hNBEfp_i90MjWjhtqFIclAbuYU-Ws5oHRIjyxmo',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased selection:bg-pink-500/30 selection:text-pink-200 test">
        {children}
      </body>
    </html>
  );
}
