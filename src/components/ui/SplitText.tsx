'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap/gsapConfig'
import { cn } from '@/lib/utils/cn'

interface SplitTextProps {
  children: React.ReactNode
  className?: string
  onReady?: () => void
}

export function SplitText({ children, className, onReady }: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // If children is not a string, render it directly without splitting
  if (typeof children !== 'string') {
    return (
      <div ref={containerRef} className={cn('', className)}>
        {children}
      </div>
    )
  }

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const container = containerRef.current!
      const words = children.split(' ')

      container.innerHTML = words
        .map(
          (word) =>
            `<span class="inline-block overflow-hidden"><span class="inline-block">${word}</span></span>`
        )
        .join(' ')

      const wordSpans = container.querySelectorAll('span > span')

      gsap.from(wordSpans, {
        y: '100%',
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
        onComplete: onReady,
      })
    })

    return () => ctx.revert()
  }, [children, onReady])

  return (
    <div ref={containerRef} className={cn('', className)}>
      {children}
    </div>
  )
}
