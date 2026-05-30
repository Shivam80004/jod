import { Metadata } from 'next'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CertBadge } from '@/components/ui/CertBadge'
import { certifications } from '@/lib/data/company'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Quality & Certifications | JOD Overseas',
  description: 'JOD Overseas holds FSSC 22000, HACCP, Halal, Kosher, FSSAI, and APEDA certifications. Rigorous testing and food safety standards for agricultural commodities.',
  keywords: 'food safety certifications, FSSC 22000, HACCP certified, agricultural quality standards, commodity testing, food-grade certification',
  openGraph: {
    title: 'Quality Assurance & Certifications | JOD Overseas',
    description: 'Global food safety certifications and rigorous quality testing for premium agricultural commodities.',
    images: [{ url: '/jod-logo-1.png' }],
  },
}

export default function QualityPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-soil via-earth-mid to-amber/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
            Quality Assurance
          </h1>
          <p className="text-lg text-cream/80">
            Rigorous testing and certification at every step
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-9 md:py-24 bg-cream-matte">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Certifications</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            Globally Recognized Standards
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <CertBadge key={cert.name} {...cert} />
            ))}
          </div>
        </div>
      </section>

      {/* Testing Process */}
      <section className="py-9 md:py-24 bg-cream-matte-matte/95">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionLabel>Quality Control Process</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            From Raw Material to Export
          </h2>

          <div className="space-y-6">
            {[
              {
                title: 'Incoming Inspection',
                description: 'All raw materials are tested for moisture, impurities, and contamination before acceptance.',
              },
              {
                title: 'In-Process Testing',
                description: 'Continuous monitoring during milling, grinding, and sifting to ensure consistency.',
              },
              {
                title: 'Final Product Analysis',
                description: 'Comprehensive testing of particle size, protein, fat, moisture, and microbiological safety.',
              },
              {
                title: 'Documentation & Traceability',
                description: 'Complete batch records and certificates of analysis provided with every shipment.',
              },
            ].map((step, idx) => (
              <div key={idx} className="flex gap-4 md:gap-6 p-6 bg-white rounded-lg border border-silver-muted/20">
                <div className="flex-shrink-0">
                  <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-amber" />
                </div>
                <div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-ebony mb-2">
                    {step.title}
                  </h3>
                  <p className="text-ebony text-sm md:text-base">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-9 md:py-24 bg-cream-matte">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionLabel>International Standards</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            We Comply With
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Food Safety Standards', items: ['FSSC 22000', 'FSSAI (India)', 'FDA (USA)', 'EU regulations'] },
              {
                title: 'Quality & Safety',
                items: ['HACCP certification', 'ISO 9001:2015', 'Halal certified', 'Kosher certified'],
              },
              {
                title: 'Export Requirements',
                items: ['APEDA registration', 'IEC approved', 'Phytosanitary certificates', 'Health certificates'],
              },
              {
                title: 'Industry Best Practices',
                items: ['GMP compliance', 'Supplier audits', 'Continuous improvement', 'Third-party testing'],
              },
            ].map((category, idx) => (
              <div key={idx} className="p-8 bg-cream-matte-matte/95 rounded-lg border-2 border-silver-muted/30">
                <h3 className="font-display text-xl font-bold text-ebony mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-ebony">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
