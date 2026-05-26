import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { ChevronRight, Sparkles } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden border border-gold-liquid/10 hover:border-gold-liquid/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)] group-hover:shadow-[0_20px_50px_rgba(202,155,0,0.12)] transition-all duration-500 h-full flex flex-col relative">
        
        {/* Decorative grain cover for modern vintage feel */}
        <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.02] pointer-events-none rounded-2xl" />

        {/* Image container */}
        <div className="relative w-full h-56 overflow-hidden bg-cream-matte">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="(max-w-768px) 100vw, 380px"
          />
          
          {/* Shadow overlay at bottom of image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

          {/* Grade category badge */}
          <div className="absolute top-4 left-4 bg-emerald-dark/90 backdrop-blur-md text-gold-light border border-gold-liquid/30 text-[10px] tracking-widest uppercase py-1.5 px-3 rounded-full font-bold shadow-md">
            Premium Grade
          </div>

          {/* Short name badge floating left */}
          <div className="absolute bottom-4 left-4 text-cream-matte font-display font-bold text-2xl drop-shadow-sm tracking-wide">
            {product.shortName}
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col relative z-10">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold-liquid" />
            <span className="text-xs font-bold text-gold-liquid uppercase tracking-widest">
              Premium Quality
            </span>
          </div>

          <h3 className="font-display text-xl md:text-2xl font-bold text-ebony mb-2 group-hover:text-gold-liquid transition-colors duration-300">
            {product.name}
          </h3>
          
          <p className="text-sm text-ebony/70 leading-relaxed mb-6 flex-1">
            {product.tagline}
          </p>

          {/* Spec badges grid - highly modern and informative */}
          <div className="mb-6 pt-5 border-t border-gold-liquid/10 grid grid-cols-2 gap-3">
            {product.specifications.slice(0, 2).map((spec, idx) => (
              <div key={idx} className="bg-cream-matte/60 rounded-xl p-2.5 border border-gold-liquid/5 hover:border-gold-liquid/10 transition-colors">
                <p className="text-[10px] text-silver-muted font-bold uppercase tracking-widest">
                  {spec.label}
                </p>
                <p className="text-xs font-bold text-ebony mt-0.5">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          {/* Card Footer Interaction */}
          <div className="pt-4 border-t border-gold-liquid/10 flex items-center justify-between">
            <span className="text-xs font-bold text-ebony/60 uppercase tracking-widest group-hover:text-gold-liquid transition-colors">
              View Specifications
            </span>
            <div className="w-9 h-9 rounded-full bg-gold-liquid/10 flex items-center justify-center group-hover:bg-gold-liquid group-hover:text-cream-matte transition-all duration-300 shadow-sm">
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
