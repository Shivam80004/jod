'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
import { Shield, Truck, Zap } from 'lucide-react'

const reasons = [
  {
    icon: Shield,
    title: 'Certified Quality',
    description: 'Every batch undergoes rigorous laboratory testing to exceed strict international quality benchmarks and food safety standards.',
  },
  {
    icon: Truck,
    title: 'Reliable Supply',
    description: 'Maintaining a 98% on-time delivery rate with unwavering quality consistency. From farm procurement to port dispatch, we ensure product integrity at every stage.',
  },
  {
    icon: Zap,
    title: 'Export Expertise',
    description: '12+ years of proven excellence in global trade. Deep expertise in import/export regulations, documentation, and logistics optimization.',
  },
]

export function WhyJODSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // 1. Smooth Hardware-Accelerated GSAP Parallax Background
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      }

      // 2. Premium Staggered Card Entrance with Lens-Focus Blur Fade-In
      const cards = containerRef.current?.querySelectorAll('.why-card')
      const grid = containerRef.current?.querySelector('.why-cards-grid')

      if (cards && cards.length > 0 && grid) {
        gsap.fromTo(
          cards,
          {
            y: 60,
            opacity: 0,
            filter: 'blur(8px)',
          },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.18,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-emerald-dark" ref={containerRef}>

      {/* 1. Parallax Background Image Container */}
      <div className="absolute inset-0 overflow-hidden select-none pointer-events-none z-0">
        <div ref={bgRef} className="absolute -inset-y-24 inset-x-0 h-[calc(100%+12rem)] w-full will-change-transform">
          <Image
            src="/images/parallex-bg-2.jpeg"
            alt="Immersive raw agricultural crop fields landscape"
            fill
            className="object-cover brightness-75 scale-105"
            priority
            quality={90}
          />
        </div>

        {/* Multi-stage Luxury Translucent Emerald/Charcoal Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark/95 via-emerald-dark/80 to-emerald-dark/95 backdrop-brightness-[0.70] opacity-50" />

        {/* Subtle decorative gold ambient glow blob */}
        <div className="absolute -bottom-48 right-1/4 w-[400px] h-[400px] bg-gold-liquid/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">

        {/* Centered cinematic header */}
        <div className="mb-20 text-center flex flex-col items-center">
          <SectionLabel className="text-gold-light/95 tracking-[0.25em] uppercase font-semibold">
            Why Choose JOD
          </SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream-matte mt-3 tracking-tight leading-tight max-w-3xl">
            What Sets Us Apart
          </h2>
        </div>

        {/* Glassmorphic reasons grid - Same styling as About page "How We Do" section */}
        <div className="why-cards-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon
            return (
              <div key={idx} className="why-card group h-full">
                <div className="relative h-full rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/10 border border-white/10 hover:border-gold-liquid/50 transition-all duration-500 overflow-hidden flex flex-col">
                  {/* Grain overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:12px_12px] opacity-5 pointer-events-none" />

                  {/* Glow on hover */}
                  <div className="absolute -right-24 -top-24 w-48 h-48 bg-gold-liquid/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-liquid/50 to-transparent group-hover:from-gold-liquid transition-colors duration-500" />

                  {/* Icon */}
                  <div className="w-14 h-14 bg-gold-liquid/20 rounded-2xl flex items-center justify-center mb-6 border border-gold-liquid/30 group-hover:scale-110 group-hover:bg-gold-liquid/30 transition-all duration-500 relative z-10">
                    <Icon className="w-7 h-7 text-gold-light group-hover:text-gold-liquid transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl font-bold text-cream-matte mb-3 group-hover:text-gold-light transition-colors relative z-10">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p className="text-cream-matte/80 text-sm leading-relaxed relative z-10 flex-1">
                    {reason.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
