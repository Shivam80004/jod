'use client'

import { useEffect, useRef } from 'react'
import { processSteps } from '@/lib/data/company'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const steps = containerRef.current?.querySelectorAll('.process-step')
      if (!steps) return

      gsap.from(steps, {
        x: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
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
    <section className="py-16 md:py-24 bg-cream-matte-matte/95" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="mb-12">
          <SectionLabel>Our Process</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ebony mt-3">
            From Field to Export
          </h2>
        </div>

        {/* Mobile: Vertical stack */}
        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="process-step"
            >
              <div className="bg-white p-6 rounded-lg border-t-4 border-gold-liquid">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-amber flex items-center justify-center text-white font-semibold text-sm">
                    {step.step}
                  </div>
                  <h3 className="font-display font-semibold text-ebony text-sm">{step.title}</h3>
                </div>
                <p className="text-xs md:text-sm text-ebony leading-relaxed">{step.description}</p>
              </div>

              {/* Connector line (desktop only) */}
              {idx < processSteps.length - 1 && (
                <div className="hidden lg:block absolute left-full top-1/2 w-6 h-0.5 bg-amber/30 -translate-y-1/2 transform" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 md:p-8 bg-gold-liquid/5 border border-gold-liquid/20 rounded-lg">
          <p className="text-center text-ebony text-sm md:text-base">
            Each step is carefully monitored and documented to ensure consistent quality and compliance with international food safety standards.
          </p>
        </div>
      </div>
    </section>
  )
}
