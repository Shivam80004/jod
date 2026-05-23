'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap/gsapConfig'

export function PageTransition() {
  const pathname = usePathname()
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!overlayRef.current) return

    const ctx = gsap.context(() => {
      const overlay = overlayRef.current!

      gsap.to(overlay, {
        scaleY: 1,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.to(overlay, {
            scaleY: 0,
            duration: 0.4,
            delay: 0.1,
            ease: 'power2.inOut',
            transformOrigin: 'top',
          })
        },
      })
    })

    return () => ctx.revert()
  }, [pathname])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-amber origin-top pointer-events-none z-50 scaleY-0"
      style={{ transformOrigin: 'top' }}
    />
  )
}
