import { Metadata } from 'next'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { marketRegions } from '@/lib/data/markets'
import { Globe, Anchor, Container } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Global Export Markets | JOD Overseas',
  description: 'JOD Overseas exports agricultural commodities to 45+ countries across Southeast Asia, Middle East, East Africa, South Asia, and Europe. Global grain supplier.',
  keywords: 'commodity export, international grain markets, export to Asia, export to Middle East, export to Africa, global agricultural supplier',
  openGraph: {
    title: 'Global Export Markets & Reach | JOD Overseas',
    description: 'Exporting premium agricultural commodities to 45+ countries worldwide. Southeast Asia, Middle East, Africa, South Asia, and Europe.',
    images: [{ url: '/jod-logo-1.png' }],
  },
}

export default function ExportMarketsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-soil via-earth-mid to-amber/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
            Global Export Markets
          </h1>
          <p className="text-lg text-cream/80">
            Serving 25+ countries across 5 continents
          </p>
        </div>
      </section>

      {/* Market Regions */}
      <section className="py-9 md:py-24 bg-cream-matte">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Presence</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            Regional Markets
          </h2>

          <div className="space-y-6">
            {marketRegions.map((region, idx) => (
              <div key={idx} className="p-8 bg-cream-matte-matte/95 rounded-lg border border-silver-muted/20 hover:shadow-md transition-shadow">
                <h3 className="font-display text-2xl font-bold text-ebony mb-3">{region.region}</h3>
                <p className="text-ebony mb-4 leading-relaxed">{region.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-silver-muted/30">
                  <div>
                    <p className="text-xs font-semibold text-amber tracking-widest uppercase mb-2">
                      Countries Served
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {region.countries.map((country) => (
                        <span
                          key={country}
                          className="inline-block bg-gold-liquid/10 text-ebony text-xs font-medium px-3 py-1 rounded-full"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber tracking-widest uppercase mb-2">
                      Key Products
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {region.keyProducts.map((product) => (
                        <span
                          key={product}
                          className="inline-block bg-sage/10 text-ebony text-xs font-medium px-3 py-1 rounded-full"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics */}
      <section className="py-9 md:py-24 bg-cream-matte-matte/95">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionLabel>Export Logistics</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            Efficient Global Shipping
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-lg border border-silver-muted/20">
              <Anchor className="w-8 h-8 text-amber mb-4" />
              <h3 className="font-display text-xl font-bold text-ebony mb-4">Ports of Export</h3>
              <ul className="space-y-2 text-sm text-ebony">
                <li>• JNPT Mumbai</li>
                <li>• Port of Kandla</li>
                <li>• Port of Mundra</li>
                <li>• Air freight available</li>
              </ul>
            </div>

            <div className="p-8 bg-white rounded-lg border border-silver-muted/20">
              <Container className="w-8 h-8 text-amber mb-4" />
              <h3 className="font-display text-xl font-bold text-ebony mb-4">Container Options</h3>
              <ul className="space-y-2 text-sm text-ebony">
                <li>• 20' Full Container (FCL)</li>
                <li>• 40' Full Container (FCL)</li>
                <li>• Less Than Container (LCL)</li>
                <li>• Bulk vessel loading</li>
              </ul>
            </div>

            <div className="p-8 bg-white rounded-lg border border-silver-muted/20">
              <Globe className="w-8 h-8 text-amber mb-4" />
              <h3 className="font-display text-xl font-bold text-ebony mb-4">Incoterms</h3>
              <ul className="space-y-2 text-sm text-ebony">
                <li>• FOB (Free on Board)</li>
                <li>• CIF (Cost, Insurance & Freight)</li>
                <li>• CNF (Cost & Freight)</li>
                <li>• Door-to-door delivery</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Supply Chain */}
      <section className="py-9 md:py-24 bg-cream-matte">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <SectionLabel>Our Promise</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-8">
            Reliable Global Supply
          </h2>
          <p className="text-lg text-ebony mb-8 leading-relaxed">
            With direct relationships with farmers, efficient logistics partners, and rigorous quality control,
            we ensure your orders arrive on time, every time. Your success is our success.
          </p>
        </div>
      </section>
    </>
  )
}
