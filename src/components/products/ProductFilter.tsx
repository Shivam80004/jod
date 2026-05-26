'use client'

import { cn } from '@/lib/utils/cn'

interface ProductFilterProps {
  activeFilter: 'all' | 'corn' | 'wheat' | 'soybean' | 'cotton' | 'chana'
  onFilterChange: (filter: 'all' | 'corn' | 'wheat' | 'soybean' | 'cotton' | 'chana') => void
}

const filters = [
  { value: 'all', label: 'All Products' },
  { value: 'corn', label: 'Corn' },
  // { value: 'wheat', label: 'Wheat' },
  // { value: 'soybean', label: 'Soybean' },
  { value: 'cotton', label: 'Cotton' },
  // { value: 'chana', label: 'Chickpea' },
]

export function ProductFilter({ activeFilter, onFilterChange }: ProductFilterProps) {
  return (
    <div className="flex gap-3 justify-center mb-8 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value as any)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
            activeFilter === filter.value
              ? 'bg-gold-liquid text-cream-matte'
              : 'bg-white text-ebony border border-silver-muted hover:border-gold-liquid'
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
