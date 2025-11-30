import { Metadata } from 'next';

export const siteMetadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://alminia.com'
  ),
  title:
    'Start Your Business in Saudi Arabia & Unlock Premium Residency | Al Minia',
  description:
    'Invest in Saudi Arabia, where technology meets limitless opportunity. Fast-track company setup in 48 hours, premium residency programs, and complete investor support.',
  keywords: [
    'Saudi Arabia business setup',
    'premium residency',
    'company formation',
    'investor support',
    'Saudi Arabia investment',
    'Vision 2030',
  ],
  authors: [{ name: 'Al Minia Company' }],
  creator: 'Al Minia Company',
  publisher: 'Al Minia Company',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://alminia.com',
    siteName: 'Al Minia Company',
    title: 'Start Your Business in Saudi Arabia & Unlock Premium Residency',
    description:
      'Invest in Saudi Arabia, where technology meets limitless opportunity. Fast-track company setup in 48 hours.',
    images: [
      {
        url: '/images/Container.png',
        width: 1200,
        height: 630,
        alt: 'Al Minia Company - Saudi Arabia Business Setup',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Start Your Business in Saudi Arabia & Unlock Premium Residency',
    description:
      'Invest in Saudi Arabia, where technology meets limitless opportunity. Fast-track company setup in 48 hours.',
    images: ['/images/Container.png'],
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
  verification: {
    // Add verification codes if available
  },
};
