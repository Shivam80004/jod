'use client'

import { useEffect, useRef } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
import { Shield, Truck, Zap } from 'lucide-react'

const reasons = [
  {
    icon: Shield,
    title: 'Certified Quality',
    description: 'FSSC 22000, HACCP, Halal & Kosher certified. Every batch tested to international standards.',
  },
  {
    icon: Truck,
    title: 'Reliable Supply',
    description: '98% on-time delivery. Consistent quality from procurement to export dispatch.',
  },
  {
    icon: Zap,
    title: 'Export Expertise',
    description: '12+ years serving 25+ countries. Deep knowledge of global markets and requirements.',
  },
]

export function WhyJODSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('.why-card')
      if (!cards) return

      gsap.from(cards, {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          once: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="py-16 md:py-24 bg-cream-matte" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="mb-12">
          <SectionLabel>Why Choose JOD</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ebony mt-3">
            What Sets Us Apart
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon
            return (
              <div key={idx} className="why-card">
                <div className="bg-white p-8 rounded-lg border-l-4 border-gold-liquid shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gold-liquid/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-amber" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ebony mb-3">{reason.title}</h3>
                  <p className="text-ebony text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
