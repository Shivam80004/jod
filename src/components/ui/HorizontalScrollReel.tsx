'use client'

import { cn } from '@/lib/utils/cn'

interface HorizontalScrollReelProps {
  children: React.ReactNode
  className?: string
}

export function HorizontalScrollReel({ children, className }: HorizontalScrollReelProps) {
  return (
    <div
      className={cn(
        'flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth',
        'md:gap-6 md:overflow-visible md:snap-none',
        'pb-2 md:pb-0',
        '[&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-cream-matte-matte/95 [&::-webkit-scrollbar-thumb]:bg-amber [&::-webkit-scrollbar-thumb]:rounded-full',
        className
      )}
    >
      {children}
    </div>
  )
}
