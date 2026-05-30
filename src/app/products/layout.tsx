import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agricultural Commodities | Bulk Grain Supplier | JOD Overseas',
  description: 'Premium agricultural commodities supplier: yellow corn, chickpea, wheat, soybean, cotton. Bulk grain supplier from India to 45+ countries. FSSC 22000 certified.',
  keywords: 'agricultural commodity supplier, bulk grain supplier, corn grits supplier, chickpea export, soybean export, wheat export, food-grade grains',
  openGraph: {
    title: 'Premium Agricultural Commodities | JOD Overseas',
    description: 'Bulk supplier of corn, chickpea, wheat, soybean, and cotton. Export-quality commodities from verified Indian farms.',
    images: [{ url: '/jod-logo-1.png' }],
  },
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children
}
