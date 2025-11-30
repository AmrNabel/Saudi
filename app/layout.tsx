import type { Metadata } from 'next';
import ThemeRegistry from '@/components/ThemeRegistry';
import { siteMetadata } from './metadata';
import './globals.css';

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <head>
        <link rel='canonical' href='https://alminia.com' />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Al Minia Company',
              url: 'https://alminia.com',
              logo: 'https://alminia.com/images/Container.png',
              description:
                'Business setup and premium residency services in Saudi Arabia',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'SA',
                addressLocality: 'Al-Qayyah',
                streetAddress: 'Makkah St.',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+966-55-036-8888',
                contactType: 'Customer Service',
                email: 'info@alminia.com',
              },
              sameAs: [
                'https://www.facebook.com',
                'https://www.twitter.com',
                'https://www.linkedin.com',
                'https://www.instagram.com',
              ],
            }),
          }}
        />
      </head>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
