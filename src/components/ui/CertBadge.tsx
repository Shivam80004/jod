import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

interface CertBadgeProps {
  name: string
  description: string
  logo: string
  className?: string
}

export function CertBadge({ name, description, logo, className }: CertBadgeProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3 p-4 md:p-6 bg-white rounded-lg border border-silver-muted/30 text-center', className)}>
      <div className="relative w-16 h-16 md:w-20 md:h-20">
        <Image
          src={logo}
          alt={name}
          fill
          className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
        />
      </div>
      <h3 className="font-display text-base md:text-lg font-semibold text-ebony">{name}</h3>
      <p className="text-xs md:text-sm text-ebony">{description}</p>
    </div>
  )
}
