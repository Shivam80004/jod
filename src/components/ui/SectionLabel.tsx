import { cn } from '@/lib/utils/cn'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p className={cn('text-xs tracking-[0.2em] uppercase font-semibold text-ebony-mid', className)}>
      {children}
    </p>
  )
}
