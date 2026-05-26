'use client'

import { useState } from 'react'
import { products } from '@/lib/data/products'
import { ProductFilter } from '@/components/products/ProductFilter'
import { ProductGrid } from '@/components/products/ProductGrid'

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'corn' | 'wheat' | 'soybean' | 'cotton' | 'chana'>('all')

  const filteredProducts = activeFilter === 'all' ? products : products.filter((p) => p.category === activeFilter)

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br !pt-[180px] from-emerald-dark via-emerald-dark to-gold-liquid/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream-matte mb-4">
            Our Products
          </h1>
          <p className="text-lg text-cream-matte/80">
            Premium quality agricultural commodities exported globally
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-9 md:py-24 bg-cream-matte">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* <ProductFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} /> */}
          <ProductGrid products={filteredProducts} />
        </div>
      </section>
    </>
  )
}
