import { Metadata } from 'next'
import { products } from '@/lib/data/products'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle2, Package, Zap } from 'lucide-react'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return {
      title: 'Product Not Found | JOD Overseas',
      description: 'The product you are looking for does not exist.',
    }
  }

  return {
    title: `${product.name} Export from India | Premium Grade | JOD Overseas`,
    description: `Premium ${product.name} sourced from verified Indian farms. Export-quality ${product.shortName} for food and feed. FSSC 22000 certified. Bulk supplier to 45+ countries.`,
    keywords: `${product.shortName} export from India, ${product.shortName} supplier, bulk ${product.shortName}, food-grade ${product.shortName}, ${product.category} supplier`,
    openGraph: {
      title: `${product.name} | Premium Agricultural Commodity Exporter`,
      description: `High-quality ${product.name} export from India. Premium bulk supplier to global markets.`,
      images: [{ url: product.image || '/jod-logo-1.png' }],
    },
  }
}

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)
  const relatedProducts = products.filter((p) => p.slug !== slug).slice(0, 3)

  if (!product) {
    return (
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-ebony mb-4">Product Not Found</h1>
          <p className="text-lg text-ebony/70 mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <Button size="lg" variant="primary">
              Back to Products
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  // Product schema for rich snippets
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'JOD Overseas',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'JOD Overseas',
      url: 'https://jodoverseas.com',
    },
    image: product.heroImage,
    offers: {
      '@type': 'AggregateOffer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'USD',
      priceRange: 'Contact for pricing',
      seller: {
        '@type': 'Organization',
        name: 'JOD Overseas',
      },
    },
  }

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://jodoverseas.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: 'https://jodoverseas.com/products',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `https://jodoverseas.com/products/${product.slug}`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-dark via-emerald-dark to-emerald-dark/80 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-4">
            <Link href="/products" className="text-gold-light hover:text-gold-liquid transition-colors text-sm font-medium">
              ← Back to Products
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Product Image */}
            <div className="order-1 md:order-1">
              <div className="relative aspect-square bg-gradient-to-br md:w-[90%] mt-8 from-cream-matte/20 to-gold-liquid/10 rounded-2xl border border-gold-liquid/20 overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <Image
                  src={product.heroImage}
                  alt={product.name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="order-1 md:order-2">
              <div className="mb-4 inline-block">
                <span className="text-gold-light text-xs font-semibold tracking-widest uppercase bg-emerald-dark/50 py-2 rounded-full">
                  Premium Commodity
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-matte mb-3 leading-tight">
                {product.name}
              </h1>

              <p className="text-xl text-gold-light mb-6 font-medium">{product.tagline}</p>

              <p className="text-cream-matte/90 text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Quick Stats */}
              {/* <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-emerald-dark/50 rounded-lg p-4 border border-gold-liquid/20">
                  <p className="text-gold-liquid text-sm font-semibold uppercase tracking-wide mb-1">Category</p>
                  <p className="text-cream-matte font-bold text-lg capitalize">
                    {product.category}
                  </p>
                </div>
                <div className="bg-emerald-dark/50 rounded-lg p-4 border border-gold-liquid/20">
                  <p className="text-gold-liquid text-sm font-semibold uppercase tracking-wide mb-1">Variants</p>
                  <p className="text-cream-matte font-bold text-lg">{product.packagingOptions.length} Options</p>
                </div>
              </div> */}

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="flex-1">
                  <Button size="lg" variant="primary" className="w-full">
                    Request Quote
                  </Button>
                </Link>
                <a href="https://wa.me/9630083862" target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button size="lg" variant="secondary" className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600">
                    <svg width="20px" height="20px" viewBox="0 0 24 24" role="img" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20 bg-cream-matte">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Product Overview */}
          <div className="mb-16 pb-16 border-b border-silver-muted/20">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ebony mb-6">Product Overview</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <p className="text-lg text-ebony/80 leading-relaxed mb-6">{product.overview}</p>
                <p className="text-base text-ebony/70 leading-relaxed">{product.description}</p>
              </div>
              <div className="bg-gradient-to-br from-gold-liquid/10 to-emerald-dark/5 rounded-2xl p-6 border border-gold-liquid/20">
                <h3 className="font-display text-xl font-bold text-ebony mb-4">Key Information</h3>
                <ul className="space-y-3 text-sm text-ebony/80">
                  <li className="flex items-start gap-3">
                    <span className="text-gold-liquid font-bold mt-1">•</span>
                    <span><strong>Category:</strong> {product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-liquid font-bold mt-1">•</span>
                    <span><strong>Uses:</strong> {product.uses.length} primary applications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold-liquid font-bold mt-1">•</span>
                    <span><strong>Packaging:</strong> {product.packagingOptions.length} options available</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {/* <div className="mb-16 pb-16 border-b border-silver-muted/20">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ebony mb-8">Technical Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.specifications.map((spec, idx) => (
                <div key={idx} className="bg-gradient-to-br from-white to-cream-matte/50 rounded-xl p-6 border border-silver-muted/10 hover:border-gold-liquid/30 transition-colors">
                  <p className="text-sm text-gold-liquid font-semibold uppercase tracking-wide mb-2">{spec.label}</p>
                  <p className="font-display text-2xl font-bold text-ebony">{spec.value}</p>
                </div>
              ))}
            </div>
          </div> */}

          {/* Uses & Applications */}
          <div className="mb-16 pb-16 border-b border-silver-muted/20">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ebony mb-8">Primary Uses & Applications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {product.uses.map((use, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-white border border-silver-muted/10 hover:border-gold-liquid/20 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-gold-liquid flex-shrink-0 mt-0.5" />
                  <span className="text-ebony font-medium">{use}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging Options */}
          <div className="mb-16 pb-16 border-b border-silver-muted/20">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ebony mb-8">Packaging Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.packagingOptions.map((option, idx) => (
                <div
                  key={idx}
                  className="flex flex-col p-6 rounded-xl bg-linear-to-br from-white to-cream-matte/30 border border-gold-liquid/20 hover:border-gold-liquid/50 transition-all hover:shadow-lg"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <Package className="w-10 h-10 text-gold-liquid shrink-0" />
                    <div>
                      <p className="text-gold-liquid text-sm font-semibold uppercase tracking-wide mb-1">Size</p>
                      <p className="font-display text-2xl font-bold text-ebony">
                        {option.size} <span className="text-lg font-normal text-ebony/70">{option.unit}</span>
                      </p>
                    </div>
                  </div>

                  <p className="text-ebony/80 mb-4 text-sm">{option.description}</p>

                  <div className="mb-4 p-3 bg-gold-liquid/5 rounded-lg">
                    <p className="text-xs font-semibold text-gold-liquid uppercase tracking-wide mb-1">Min. Order Qty</p>
                    <p className="font-bold text-ebony">{option.moq}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-ebony/70 uppercase tracking-wide">Key Benefits</p>
                    <ul className="space-y-1">
                      {option.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex items-start gap-2 text-sm text-ebony/80">
                          <span className="w-1.5 h-1.5 bg-gold-liquid rounded-full shrink-0 mt-1.5" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Packaging CTA */}
            <div className="mt-12 p-8 bg-parchment rounded-xl border-2 border-gold-liquid/30 text-center">
              <h3 className="font-display text-2xl font-bold text-ebony mb-3">Need Custom Packaging?</h3>
              <p className="text-ebony/80 mb-6 max-w-2xl mx-auto">
                We offer flexible customization options for large bulk orders, including custom branding, specialized packaging materials, and tailored delivery schedules.
              </p>
              <Link href="/contact">
                <Button size="lg" variant="primary">
                  Request Custom Quote
                </Button>
              </Link>
            </div>
          </div>

          {/* Quality Assurance */}
          <div className="mb-16 pb-16 border-b border-silver-muted/20">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ebony mb-8">Quality Assurance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <Zap className="w-8 h-8 text-gold-liquid flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-ebony mb-2 text-lg">IEC registered</h3>
                  <p className="text-ebony/70">Government-recognized for export-import trade with DGFT approval</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Zap className="w-8 h-8 text-gold-liquid flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-ebony mb-2 text-lg">Lab Tested</h3>
                  <p className="text-ebony/70">Complete physical and chemical testing for every batch</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Zap className="w-8 h-8 text-gold-liquid flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-ebony mb-2 text-lg">Global Standards</h3>
                  <p className="text-ebony/70">Meets international food quality and export standards</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Zap className="w-8 h-8 text-gold-liquid flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-ebony mb-2 text-lg">Traceability</h3>
                  <p className="text-ebony/70">Complete supply chain tracking from source to delivery</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-emerald-dark to-emerald-dark/90 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-cream-matte mb-4">
              Ready to Order {product.shortName}?
            </h2>
            <p className="text-cream-matte/80 mb-8 max-w-2xl mx-auto text-lg">
              Get competitive pricing, bulk discounts, and customized delivery schedules. Contact our team today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="primary">
                  Request a Quote
                </Button>
              </Link>
              <a href="https://wa.me/9630083862" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="flex items-center gap-2 bg-green-500 hover:bg-green-600">
                  <svg width="20px" height="20px" viewBox="0 0 24 24" role="img" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-9 mb-10 md:py-4 bg-cream-matte/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ebony mb-8 text-center">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((prod) => (
                <Link key={prod.slug} href={`/products/${prod.slug}`}>
                  <div className="group cursor-pointer">
                    <div className="relative aspect-square bg-gradient-to-br from-emerald-dark/10 to-gold-liquid/10 rounded-xl border border-silver-muted/20 group-hover:border-gold-liquid/40 transition-all mb-4 flex items-center justify-center">
                      <Image src={prod.image} alt={prod.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500 rounded-xl" sizes="(max-width: 768px) 100vw, 50vw" priority />
                      {/* <Package className="w-16 h-16 text-gold-liquid/30 group-hover:text-gold-liquid/60 transition-colors" /> */}
                    </div>
                    <h3 className="font-display text-xl font-bold text-ebony mb-2 group-hover:text-gold-liquid transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-ebony/70 text-sm">{prod.tagline}</p>
                    <span className="inline-block text-gold-liquid font-semibold text-sm group-hover:translate-x-2 transition-transform">
                      View Details →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
