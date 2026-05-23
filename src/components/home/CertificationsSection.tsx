'use client'

import { useEffect, useRef } from 'react'
import { certifications } from '@/lib/data/company'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CertBadge } from '@/components/ui/CertBadge'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'

export function CertificationsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const badges = containerRef.current?.querySelectorAll('.cert-badge')
      if (!badges) return

      gsap.from(badges, {
        scale: 0.8,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'back.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          once: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="py-16 md:py-24 bg-gold-light/10" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <SectionLabel>Trust & Compliance</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ebony mt-3">
            Certified for Excellence
          </h2>
          <p className="text-ebony max-w-2xl mx-auto mt-4">
            Our commitment to quality is backed by international certifications and rigorous testing protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div key={cert.name} className="cert-badge">
              <CertBadge {...cert} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
