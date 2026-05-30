import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { LenisScroll } from '@/components/layout/LenisScroll'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://jodoverseas.com'),
  title: 'JOD Overseas | Premium Agricultural Commodity Exporter from India',
  description: 'Premium agricultural commodities exporter from India. Yellow corn, chickpea, wheat, soybean, and cotton. FSSC 22000 certified. Export to 45+ countries.',
  keywords: ['export yellow corn from India', 'chickpea export from India', 'agricultural commodity exporter', 'bulk grain supplier', 'food-grade commodities'],
  verification: {
    google: 'NBXNSB1P7xRmGuEnUTc37zCFjCmMgiYWZYSor8Gfszw',
  },
  openGraph: {
    title: 'JOD Overseas | Global Agricultural Commodity Exporter',
    description: 'Premium corn, chickpea, wheat, soybean, and cotton export from India to 45+ countries worldwide.',
    url: 'https://jodoverseas.com',
    type: 'website',
    images: [{ url: '/jod-logo-1.png' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'JOD Overseas',
    url: 'https://jodoverseas.com',
    logo: 'https://jodoverseas.com/jod-logo-1.png',
    description: 'Premium agricultural commodities exporter from India',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      telephone: '+91-7000149641',
      email: 'marketing@dppindore.com',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pagara, fata, Dharampuri',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      postalCode: '454449',
      addressCountry: 'IN',
    },
    areaServed: ['IN', 'AE', 'SA', 'GB', 'AU', 'KE', 'VN', 'TH', 'PH', 'BD'],
    knowsAbout: ['corn export', 'chickpea export', 'soybean export', 'wheat export', 'agricultural commodities'],
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'JOD Overseas',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pagara, fata, Dharampuri',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      postalCode: '454449',
      addressCountry: 'IN',
    },
    telephone: '+91-7000149641',
    email: 'marketing@dppindore.com',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  }

  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="bg-cream-matte text-ebony font-manrope antialiased">
        <LenisScroll />
        <GrainOverlay />
        <Header />
        <main className="relative z-0">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
