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
  title: 'JOD Overseas | Corn & Maize Export',
  description: 'Premium corn products exported globally. Grits, meal, flour, bran, and hominy feed. FSSC 22000 certified. 25+ countries served.',
  keywords: ['corn export', 'maize products', 'corn grits', 'corn meal', 'food ingredients', 'agricultural export'],
  openGraph: {
    title: 'JOD Overseas | Global Corn Product Exporter',
    description: 'Quality corn and maize products for food and feed industries worldwide.',
    url: 'https://jodoverseas.com',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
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
