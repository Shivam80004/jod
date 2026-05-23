import { products } from '@/lib/data/products'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

interface ProductDetailPageProps {
  params: { slug: string }
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = products.find((p) => p.slug === params.slug)

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-ebony">Product not found</h1>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] bg-gradient-to-br from-soil via-earth-mid to-amber/20 flex items-center justify-center py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <SectionLabel className="text-amber/70">Product Details</SectionLabel>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mt-4 mb-4">{product.name}</h1>
          <p className="text-xl text-cream/80">{product.tagline}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-cream-matte">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          {/* Overview */}
          <div className="mb-12 pb-12 border-b border-silver-muted/30">
            <h2 className="font-display text-3xl font-bold text-ebony mb-4">About This Product</h2>
            <p className="text-lg text-ebony leading-relaxed">{product.description}</p>
          </div>

          {/* Two Column: Specs and Uses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 pb-12 border-b border-silver-muted/30">
            {/* Specifications */}
            <div>
              <h3 className="font-display text-2xl font-bold text-ebony mb-6">Specifications</h3>
              <div className="space-y-3">
                {product.specifications.map((spec, idx) => (
                  <div key={idx} className="flex justify-between items-start py-2 border-b border-silver-muted/10">
                    <span className="text-ebony font-medium">{spec.label}</span>
                    <span className="text-ebony text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Uses */}
            <div>
              <h3 className="font-display text-2xl font-bold text-ebony mb-6">Primary Uses</h3>
              <ul className="space-y-3">
                {product.uses.map((use, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="inline-block w-2 h-2 rounded-full bg-amber mt-2 flex-shrink-0" />
                    <span className="text-ebony">{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Packaging */}
          <div className="mb-12 pb-12 border-b border-silver-muted/30">
            <h3 className="font-display text-2xl font-bold text-ebony mb-6">Available Packaging</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.packagingOptions.map((option, idx) => (
                <div key={idx} className="bg-cream-matte-matte/95 p-4 rounded-lg border border-silver-muted/20">
                  <p className="text-ebony font-medium">{option}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-soil via-soil to-earth-mid rounded-lg p-8 md:p-12 text-center">
            <h2 className="font-display text-3xl font-bold text-cream mb-4">
              Ready to Order {product.name}?
            </h2>
            <p className="text-cream/80 mb-8 max-w-2xl mx-auto">
              Contact us for competitive pricing, bulk discounts, and customized delivery schedules.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" variant="primary">
                  Request a Quote
                </Button>
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="secondary" className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Back to Products */}
          <div className="mt-12 text-center">
            <Link href="/products" className="text-amber font-medium hover:text-gold-liquid-warm transition-colors">
              ← Back to Products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
