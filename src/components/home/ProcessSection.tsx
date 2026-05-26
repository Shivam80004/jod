'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
import { Play } from 'lucide-react'

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from('.process-heading', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      // Video container fade and scale
      gsap.from('.process-video-container', {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      // Description text stagger
      // gsap.from('.process-desc-item', {
      //   x: -30,
      //   opacity: 0,
      //   stagger: 0.12,
      //   duration: 0.7,
      //   ease: 'power3.out',
      //   scrollTrigger: {
      //     trigger: containerRef.current,
      //     start: 'top 70%',
      //     once: true,
      //   },
      // })
    })

    return () => ctx.revert()
  }, [])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }


  return (
    <section className="py-12 md:py-32 bg-linear-to-b from-cream-matte via-cream-matte to-cream-matte/95" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Heading */}
        <div className="mb-12 md:mb-16 process-heading">
          <SectionLabel>Our Process</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ebony mt-4">
            From Field to Export
          </h2>
          <p className="text-ebony/70 text-lg md:text-xl mt-4 max-w-2xl">
            Watch our meticulous process that ensures every batch meets our stringent quality standards
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Video Container */}
          <div className="lg:col-span-2">
            <div className="process-video-container relative group">
              {/* Premium shadow effect */}
              <div className="absolute inset-0 bg-linear-to-br from-gold-liquid/20 to-emerald-dark/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Video wrapper with premium border */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold-liquid/30 group-hover:border-gold-liquid/60 transition-colors duration-300 bg-black">
                <div className="relative w-full aspect-video bg-black">
                  {/* Video */}
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover scale-125"
                    poster="/images/process-poster.jpg"
                    autoPlay
                    loop
                    muted
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  >
                    <source src="/videos/process.webm" type="video/webm" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Play overlay - visible when not playing */}
                  {!isPlaying && (
                    <div
                      ref={overlayRef}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors duration-300"
                      onClick={togglePlay}
                    >
                      <div className="w-20 h-20 rounded-full bg-gold-liquid/90 flex items-center justify-center hover:bg-gold-liquid transition-all duration-300 transform hover:scale-110">
                        <Play className="w-10 h-10 text-cream-matte fill-cream-matte ml-1" />
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-gold-liquid/40 rounded-tr-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-gold-liquid/40 rounded-bl-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Process Steps - Right Column */}
          <div className="space-y-4 md:space-y-6">
            <div className="process-desc-item p-5 md:p-6 bg-white rounded-xl border border-gold-liquid/20 hover:border-gold-liquid/50 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-liquid/15 flex items-center justify-center shrink-0">
                  <span className="text-gold-liquid font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ebony text-base">Farm Selection</h3>
                  <p className="text-ebony/70 text-sm mt-1">Sourcing from certified, premium agricultural regions</p>
                </div>
              </div>
            </div>

            <div className="process-desc-item p-5 md:p-6 bg-white rounded-xl border border-gold-liquid/20 hover:border-gold-liquid/50 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-liquid/15 flex items-center justify-center shrink-0">
                  <span className="text-gold-liquid font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ebony text-base">Quality Testing</h3>
                  <p className="text-ebony/70 text-sm mt-1">Rigorous lab analysis at multiple checkpoints</p>
                </div>
              </div>
            </div>

            <div className="process-desc-item p-5 md:p-6 bg-white rounded-xl border border-gold-liquid/20 hover:border-gold-liquid/50 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-liquid/15 flex items-center justify-center shrink-0">
                  <span className="text-gold-liquid font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ebony text-base">Processing</h3>
                  <p className="text-ebony/70 text-sm mt-1">State-of-the-art machinery with precision control</p>
                </div>
              </div>
            </div>

            <div className="process-desc-item p-5 md:p-6 bg-white rounded-xl border border-gold-liquid/20 hover:border-gold-liquid/50 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-liquid/15 flex items-center justify-center shrink-0">
                  <span className="text-gold-liquid font-bold text-sm">4</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ebony text-base">Export Ready</h3>
                  <p className="text-ebony/70 text-sm mt-1">Certified packaging & documentation for global shipping</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
