'use client'

import { useEffect, useRef } from 'react'
import { Product } from '@/types'
import { ProductCard } from './ProductCard'
import { gsap } from '@/lib/gsap/gsapConfig'

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('.product-grid-item')
      if (!cards || cards.length === 0) return

      gsap.from(cards, {
        y: 30,
        opacity: 0,
        stagger: 0.07,
        duration: 0.5,
        ease: 'power2.out',
      })
    })

    return () => ctx.revert()
  }, [products])

  return (
    <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.slug} className="product-grid-item">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  )
}
