'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { products } from '@/lib/data/products'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { HorizontalScrollReel } from '@/components/ui/HorizontalScrollReel'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
import { ChevronRight } from 'lucide-react'

export function ProductsOverview() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('.product-card')
      if (!cards) return

      gsap.from(cards, {
        x: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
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
          <SectionLabel>Our Products</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ebony mt-3 mb-4">
            Premium Corn Products
          </h2>
          <p className="text-ebony max-w-2xl">
            Carefully milled and processed corn fractions for food and feed industries.
          </p>
        </div>

        <HorizontalScrollReel>
          {products.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`} className="flex-shrink-0 w-full sm:w-80 md:w-96">
              <div className="product-card group cursor-pointer h-full">
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
                  {/* Placeholder for image */}
                  <div className="relative w-full h-48 bg-gradient-to-br from-amber/10 to-soil/10 flex items-center justify-center overflow-hidden">
                    <div className="text-4xl text-amber/20 font-display font-bold">{product.shortName}</div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs font-semibold text-amber tracking-widest uppercase mb-2">
                      {product.category === 'food-grade' ? 'Food Grade' : 'Feed Grade'}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-ebony mb-2">{product.name}</h3>
                    <p className="text-sm text-ebony mb-4 flex-1">{product.tagline}</p>
                    <div className="flex items-center text-amber font-medium text-sm group-hover:gap-2 transition-all gap-1">
                      View Details <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </HorizontalScrollReel>

        <div className="flex justify-center mt-10">
          <Link href="/products">
            <Button size="lg" variant="primary">
              Explore All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
