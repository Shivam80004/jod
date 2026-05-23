import Link from 'next/link'
import { Product } from '@/types'
import { ChevronRight } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
        {/* Image placeholder */}
        <div className="relative w-full h-48 bg-gradient-to-br from-amber/10 to-soil/10 flex items-center justify-center overflow-hidden">
          <div className="text-4xl text-amber/20 font-display font-bold">{product.shortName}</div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <p className="text-xs font-semibold text-amber tracking-widest uppercase mb-2">
            {product.category === 'food-grade' ? 'Food Grade' : 'Feed Grade'}
          </p>
          <h3 className="font-display text-lg md:text-xl font-semibold text-ebony mb-2">
            {product.name}
          </h3>
          <p className="text-sm text-ebony mb-4 flex-1">{product.tagline}</p>
          <div className="flex items-center text-amber font-medium text-sm group-hover:gap-2 transition-all gap-1">
            View Details <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  )
}
