import { SectionLabel } from '@/components/ui/SectionLabel'
import { timeline, teamMembers } from '@/lib/data/company'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-soil via-earth-mid to-amber/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
            About JOD Overseas
          </h1>
          <p className="text-lg text-cream/80">
            12+ years of expertise in global corn product export
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-cream-matte">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Story</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-8">
            Built on Trust & Quality
          </h2>
          <div className="prose prose-custom max-w-none">
            <p className="text-lg text-ebony mb-6 leading-relaxed">
              JOD Overseas was founded in 2012 with a single vision: to connect Indian farmers and manufacturers with global markets by offering premium, consistently high-quality corn and maize products. What started as a small export operation has grown into a trusted partner for food and feed manufacturers across five continents.
            </p>
            <p className="text-lg text-ebony mb-6 leading-relaxed">
              Our journey has been defined by unwavering commitment to quality, reliability, and customer satisfaction. We don't just export products; we build lasting partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-cream-matte-matte/95">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border-l-4 border-gold-liquid rounded-lg">
              <h3 className="font-display text-2xl font-bold text-ebony mb-4">Our Mission</h3>
              <p className="text-ebony leading-relaxed">
                To be the trusted global supplier of premium corn products, recognized for uncompromising quality, reliability, and customer-centric service.
              </p>
            </div>
            <div className="p-8 bg-white border-l-4 border-sage rounded-lg">
              <h3 className="font-display text-2xl font-bold text-ebony mb-4">Our Vision</h3>
              <p className="text-ebony leading-relaxed">
                To empower food and feed manufacturers worldwide with access to high-quality, sustainably sourced corn ingredients that meet the highest international standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-cream-matte">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Journey</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            Key Milestones
          </h2>
          <div className="space-y-6">
            {timeline.map((entry, idx) => (
              <div key={idx} className="flex gap-6 md:gap-12 pb-6 border-b border-silver-muted/30 last:border-0">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gold-liquid/10 flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-amber">{entry.year}</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="text-lg text-ebony font-medium">{entry.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-cream-matte-matte/95">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Team</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            Meet the People Behind JOD
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-48 bg-gradient-to-br from-amber/10 to-soil/10 flex items-center justify-center">
                  <div className="text-5xl font-display text-amber/20">{member.name.charAt(0)}</div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-ebony mb-1">{member.name}</h3>
                  <p className="text-sm text-amber font-semibold mb-3">{member.title}</p>
                  <p className="text-sm text-ebony">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
