'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'

interface AnimatedCounterProps {
  target: number
  suffix: string
  label: string
}

export function AnimatedCounter({ target, suffix, label }: AnimatedCounterProps) {
  const counterRef = useRef<HTMLDivElement>(null)
  const valueRef = useRef({ val: 0 })

  useEffect(() => {
    if (!counterRef.current) return

    const ctx = gsap.context(() => {
      const counter = counterRef.current!

      gsap.to(valueRef.current, {
        val: target,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 80%',
          once: true,
        },
        onUpdate: () => {
          const rounded = Math.floor(valueRef.current.val)
          counter.textContent = rounded + suffix
        },
      })
    })

    return () => ctx.revert()
  }, [target, suffix])

  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={counterRef} className="text-5xl md:text-6xl font-display font-bold text-gold-liquid">
        0{suffix}
      </div>
      <p className="text-sm md:text-base text-cream-matte text-center">{label}</p>
    </div>
  )
}
