import Image from 'next/image'
import { Metadata } from 'next'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { timeline, teamMembers } from '@/lib/data/company'
import { Zap, Filter, Wind, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About JOD Overseas | Indian Agricultural Exporter',
  description: 'JOD Overseas is a trusted Indian agricultural commodities exporter. FSSC 22000 certified supplier of corn, chickpea, wheat, soybean, and cotton. 12+ years in international trade.',
  keywords: 'Indian agricultural exporter, corn and chickpea supplier, food-grade commodities, FSSC 22000 certified, bulk grain supplier',
  openGraph: {
    title: 'About JOD Overseas | Premium Agricultural Supplier',
    description: 'Trusted exporter of premium agricultural commodities from India to 45+ countries globally.',
    images: [{ url: '/jod-logo-1.png' }],
  },
}

export default function AboutPage() {
  return (
    <>

      {/* Hero */}
      <section className="bg-gradient-to-br !pt-[180px] from-emerald-dark via-emerald-dark to-gold-liquid/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream-matte mb-4">
            About JOD Overseas
          </h1>
          <p className="text-lg text-cream-matte/80">
            Leading exporter of premium yellow corn, maize and chickpea from India
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="pt-9 md:pt-24 bg-cream-matte">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Story</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-8">
            Built on Trust & Quality
          </h2>
          <div className="prose prose-custom max-w-none">
            <p className="text-lg text-ebony mb-6 leading-relaxed">
              JOD Overseas has a vision to connect Indian farmers and manufacturers with global markets by offering premium, consistently high-quality corn and maize products. What started as a small export operation has grown into a trusted partner for food and feed manufacturers.
            </p>
            <p className="text-lg text-ebony mb-6 leading-relaxed">
              Our journey has been defined by unwavering commitment to quality, reliability, and customer satisfaction. We don't just export products; we build lasting partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-9 md:py-24 bg-cream-matte-matte/95">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border-1 border-gold-liquid rounded-lg">
              <h3 className="font-display text-2xl font-bold text-ebony mb-4">Our Mission</h3>
              <p className="text-ebony leading-relaxed">
                To be the trusted global supplier of premium corn products, recognized for uncompromising quality, reliability, and customer-centric service.
              </p>
            </div>
            <div className="p-8 bg-white border-1 border-gold-liquid rounded-lg">
              <h3 className="font-display text-2xl font-bold text-ebony mb-4">Our Vision</h3>
              <p className="text-ebony leading-relaxed">
                To empower food and feed manufacturers worldwide with access to high-quality, sustainably sourced corn ingredients that meet the highest international standards.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Timeline */}
      <section className="py-9 md:py-14 bg-cream-matte">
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

      {/* How We Do - Processing Section */}
      <section className="relative py-12 md:py-32 overflow-hidden bg-emerald-dark">
        {/* Parallax Background */}
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none z-0">
          <div className="absolute inset-0 h-full w-full will-change-transform">
            <Image
              src="/images/parallex-section-bg.jpeg"
              alt="Agricultural processing background"
              fill
              className="object-cover brightness-50 scale-105"
              priority
              quality={90}
            />
          </div>

          {/* Multi-layer luxury gradient overlay */}
          {/* <div className="absolute inset-0 bg-linear-to-b from-emerald-dark/95 via-emerald-dark/80 to-emerald-dark/95 backdrop-brightness-[0.60]" /> */}

          {/* Decorative glow elements */}
          <div className="absolute -bottom-48 left-1/4 w-[500px] h-[500px] bg-gold-liquid/8 rounded-full blur-[120px]" />
          <div className="absolute -top-48 right-1/4 w-[400px] h-[400px] bg-gold-liquid/5 rounded-full blur-[100px]" />
        </div>




        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="mb-16 text-center">
            <SectionLabel className="text-gold-light/95 tracking-[0.25em] uppercase font-semibold">
              Our Technology
            </SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream-matte mt-4 mb-4 tracking-tight leading-tight max-w-3xl mx-auto">
              How We Do It
            </h2>
            <p className="text-cream-matte/80 text-lg md:text-xl max-w-2xl mx-auto">
              State-of-the-art processing technology ensures every batch achieves premium, uniform quality
            </p>
          </div>



          {/* Glassmorphic Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pre Cleaner */}
            <div className="group h-full">
              <div className="relative h-full rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/10 border border-white/10 hover:border-gold-liquid/50 transition-all duration-500 overflow-hidden flex flex-col">
                {/* Grain overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:12px_12px] opacity-5 pointer-events-none" />

                {/* Glow on hover */}
                <div className="absolute -right-24 -top-24 w-48 h-48 bg-gold-liquid/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-gold-liquid/50 to-transparent group-hover:from-gold-liquid transition-colors duration-500" />

                {/* Icon */}
                <div className="w-14 h-14 bg-gold-liquid/20 rounded-2xl flex items-center justify-center mb-6 border border-gold-liquid/30 group-hover:scale-110 group-hover:bg-gold-liquid/30 transition-all duration-500 relative z-10">
                  <Filter className="w-7 h-7 text-gold-light group-hover:text-gold-liquid transition-colors" />
                </div>

                <h3 className="font-display text-2xl font-bold text-cream-matte mb-3 group-hover:text-gold-light transition-colors relative z-10">
                  Pre Cleaner
                </h3>
                <p className="text-cream-matte/80 text-sm leading-relaxed relative z-10 flex-1">
                  Removes stones and heavy debris to ensure only quality material moves forward
                </p>
              </div>
            </div>

            {/* Magnet */}
            <div className="group h-full">
              <div className="relative h-full rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/10 border border-white/10 hover:border-gold-liquid/50 transition-all duration-500 overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:12px_12px] opacity-5 pointer-events-none" />
                <div className="absolute -right-24 -top-24 w-48 h-48 bg-gold-liquid/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-gold-liquid/50 to-transparent group-hover:from-gold-liquid transition-colors duration-500" />

                <div className="w-14 h-14 bg-gold-liquid/20 rounded-2xl flex items-center justify-center mb-6 border border-gold-liquid/30 group-hover:scale-110 group-hover:bg-gold-liquid/30 transition-all duration-500 relative z-10">
                  <Zap className="w-7 h-7 text-gold-light group-hover:text-gold-liquid transition-colors" />
                </div>

                <h3 className="font-display text-2xl font-bold text-cream-matte mb-3 group-hover:text-gold-light transition-colors relative z-10">
                  Magnet
                </h3>
                <p className="text-cream-matte/80 text-sm leading-relaxed relative z-10 flex-1">
                  Removes ferrous materials and foreign particles, reducing defects significantly
                </p>
              </div>
            </div>

            {/* Gravity Cleaner */}
            <div className="group h-full">
              <div className="relative h-full rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/10 border border-white/10 hover:border-gold-liquid/50 transition-all duration-500 overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:12px_12px] opacity-5 pointer-events-none" />
                <div className="absolute -right-24 -top-24 w-48 h-48 bg-gold-liquid/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-gold-liquid/50 to-transparent group-hover:from-gold-liquid transition-colors duration-500" />

                <div className="w-14 h-14 bg-gold-liquid/20 rounded-2xl flex items-center justify-center mb-6 border border-gold-liquid/30 group-hover:scale-110 group-hover:bg-gold-liquid/30 transition-all duration-500 relative z-10">
                  <Wind className="w-7 h-7 text-gold-light group-hover:text-gold-liquid transition-colors" />
                </div>

                <h3 className="font-display text-2xl font-bold text-cream-matte mb-3 group-hover:text-gold-light transition-colors relative z-10">
                  Gravity Cleaner
                </h3>
                <p className="text-cream-matte/80 text-sm leading-relaxed relative z-10 flex-1">
                  Grades different sizes and removes lightweight materials through precise air flow
                </p>
              </div>
            </div>

            {/* Sortex */}
            <div className="group h-full">
              <div className="relative h-full rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/10 border border-white/10 hover:border-gold-liquid/50 transition-all duration-500 overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:12px_12px] opacity-5 pointer-events-none" />
                <div className="absolute -right-24 -top-24 w-48 h-48 bg-gold-liquid/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-gold-liquid/50 to-transparent group-hover:from-gold-liquid transition-colors duration-500" />

                <div className="w-14 h-14 bg-gold-liquid/20 rounded-2xl flex items-center justify-center mb-6 border border-gold-liquid/30 group-hover:scale-110 group-hover:bg-gold-liquid/30 transition-all duration-500 relative z-10">
                  <Sparkles className="w-7 h-7 text-gold-light group-hover:text-gold-liquid transition-colors" />
                </div>

                <h3 className="font-display text-2xl font-bold text-cream-matte mb-3 group-hover:text-gold-light transition-colors relative z-10">
                  Sortex
                </h3>
                <p className="text-cream-matte/80 text-sm leading-relaxed relative z-10 flex-1">
                  Premium color sorting removes all defects and impurities for uniform quality
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-9 md:py-24 bg-cream-matte-matte/95">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionLabel>Our Team</SectionLabel>
          <h2 className="font-display text-4xl font-bold text-ebony mt-3 mb-12">
            Meet the People Behind JOD
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-[65vh] w-full bg-gradient-to-br from-amber/10 to-soil/10 flex items-center justify-center">
                  <Image src={member.image} alt={member.name} width={200} height={200} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-ebony mb-1">{member.name}</h3>
                  <p className="text-sm text-amber font-bold mb-3">{member.title}</p>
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
