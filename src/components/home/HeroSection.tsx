'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap/gsapConfig'
import { Button } from '@/components/ui/Button'
import { SplitText } from '@/components/ui/SplitText'
import Link from 'next/link'

export function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!bgRef.current || !subtitleRef.current || !ctaRef.current) return

    const ctx = gsap.context(() => {
      // Background scale-in
      gsap.from(bgRef.current, {
        scale: 1.08,
        duration: 1.8,
        ease: 'power2.out',
      })

      // Subtitle fade-up
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 1.0,
      })

      // CTA buttons fade-up
      gsap.from(ctaRef.current?.children || [], {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        delay: 1.4,
        duration: 0.7,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background image - right side */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-banner.jpg"
          alt="Corn fields - Global agricultural exports"
          fill
          className="object-cover object-right"
          priority
          quality={90}
        />
        {/* Gradient overlay - left side dark, fading to transparent */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-dark via-emerald-dark/70 to-transparent" />
        {/* Additional subtle overlay for better text contrast on left */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-dark/95 via-emerald-dark/50 to-transparent opacity-60" />
      </div>

      {/* Content - left side */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 w-full">
        <div className="max-w-2xl">

          <h1 className="font-display text-3xl tracking-wide md:text-4xl lg:text-6xl font-normal text-cream-matte md:mb-6 mb-3">
            <SplitText>Your Verified Partner for<span className='font-semibold'> Agri Products </span>exporter</SplitText>
          </h1>

          <div ref={subtitleRef} className="md:mb-10 mb-6">
            <p className="text-sm md:text-xl text-cream-matte/90 leading-relaxed">
              IEC registered corn and maize products exporter.
              Trusted by food and feed manufacturers worldwide.
            </p>
          </div>

          {/* Trust badges */}
          {/* <div className="mb-10 flex flex-col sm:flex-row gap-6 text-sm text-gold-light">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold-liquid rounded-full flex-shrink-0" />
              <span>FSSC 22000 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold-liquid rounded-full flex-shrink-0" />
              <span>25+ Countries Served</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold-liquid rounded-full flex-shrink-0" />
              <span>12+ Years Experience</span>
            </div>
          </div> */}

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <Button size="md" variant="primary">
                Get a Quote
              </Button>
            </Link>
            <Link href="/products">
              <Button size="md" variant="outline">
                Explore Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
