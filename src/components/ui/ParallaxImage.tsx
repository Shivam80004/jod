'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
import { cn } from '@/lib/utils/cn'

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  speed?: number
}

export function ParallaxImage({ src, alt, className, speed = -30 }: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const img = containerRef.current!.querySelector('img')
      if (!img) return

      gsap.to(img, {
        yPercent: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          markers: false,
        },
      })
    })

    return () => ctx.revert()
  }, [speed])

  return (
    <div ref={containerRef} className={cn('relative overflow-hidden', className)}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
    </div>
  )
}
