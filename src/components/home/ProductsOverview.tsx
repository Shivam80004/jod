'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { products } from '@/lib/data/products'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
import { ChevronRight, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react'

// Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'
// Swiper modules
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

// Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export function ProductsOverview() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const header = containerRef.current?.querySelector('.products-header')
      const swiperContainer = containerRef.current?.querySelector('.product-swiper-container')

      if (header) {
        gsap.from(header, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            once: true,
          },
        })
      }

      if (swiperContainer) {
        gsap.from(swiperContainer, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: swiperContainer,
            start: 'top 80%',
            once: true,
          },
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="py-20 md:py-28 bg-cream-matte relative overflow-hidden" ref={containerRef}>
      {/* Subtle decorative gold/amber glowing ambient blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-liquid/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-dark/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Dynamic header with custom Swiper navigation */}
        <div className="products-header md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel className="text-amber">Our Product Portfolio</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ebony mt-3 mb-4 leading-tight">
              Premium products
            </h2>
            <p className="text-ebony/75 text-base md:text-lg leading-relaxed">
              Meticulously selected and sourced from prime regions and processed to conform with international quality benchmarks.
            </p>
          </div>
          <div className="flex items-center gap-4 self-start md:self-end">


            <Link href="/products" className="hidden sm:block">
              <Button size="md" variant="outline" className="group">
                View All Commodities
                <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className="product-swiper-container relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            className="w-full md:!pb-14"
          >
            {products.map((product) => (
              <SwiperSlide key={product.slug} className="!h-auto">
                <Link href={`/products/${product.slug}`} className="block h-full group">
                  <div className="product-card cursor-pointer h-full transition-all duration-500">
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden border border-gold-liquid/10 hover:border-gold-liquid/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)] group-hover:shadow-[0_20px_50px_rgba(202,155,0,0.12)] transition-all duration-500 h-full flex flex-col relative">

                      {/* Decorative grain cover for modern vintage feel */}
                      <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.02] pointer-events-none rounded-2xl" />

                      {/* Image container */}
                      <div className="relative w-full h-64 overflow-hidden bg-cream-matte">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          sizes="(max-w-640px) 100vw, 400px"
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

                        <h3 className="font-display text-2xl font-bold text-ebony mb-2 group-hover:text-gold-liquid transition-colors duration-300">
                          {product.name}
                        </h3>

                        <p className="text-sm text-ebony/70 leading-relaxed mb-6 flex-1">
                          {product.tagline}
                        </p>

                        {/* Spec badges grid - highly modern and informative */}
                        {/* <div className="mb-6 pt-5 border-t border-gold-liquid/10 grid grid-cols-2 gap-3">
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
                        </div> */}

                        {/* Card Footer Interaction */}
                        <div className="pt-4 border-t border-gold-liquid/10 flex items-center justify-between">
                          <span className="text-xs font-bold text-ebony/60 uppercase tracking-widest group-hover:text-gold-liquid transition-colors">
                            View Product Specifications
                          </span>
                          <div className="w-9 h-9 rounded-full bg-gold-liquid/10 flex items-center justify-center group-hover:bg-gold-liquid group-hover:text-cream-matte transition-all duration-300 shadow-sm">
                            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Prev & Next navigation buttons */}
          <div className="flex items-center gap-3 md:hidden justify-center pt-5">
            <button className="swiper-button-prev-custom w-12 h-12 rounded-full border border-gold-liquid/20 hover:border-gold-liquid/50 flex items-center justify-center text-gold-liquid hover:bg-gold-liquid hover:text-cream-matte transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="swiper-button-next-custom w-12 h-12 rounded-full border border-gold-liquid/20 hover:border-gold-liquid/50 flex items-center justify-center text-gold-liquid hover:bg-gold-liquid hover:text-cream-matte transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Custom swiper pagination container */}
          <div className="swiper-pagination-custom md:flex hidden justify-center mt-6 !bottom-0 relative z-20" />
        </div>

        {/* View All Button for smaller screens where the header button is hidden */}
        <div className="flex justify-center mt-6 sm:hidden">
          <Link href="/products" className="w-full">
            <Button size="lg" variant="primary" className="w-full">
              Explore All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
