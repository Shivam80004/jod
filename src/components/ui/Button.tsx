import { cn } from '@/lib/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'font-sans font-semibold transition-all duration-300 inline-flex items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-liquid focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gold-liquid text-cream-matte hover:bg-gold active:scale-95',
    secondary: 'bg-emerald-dark text-cream-matte hover:bg-emerald-dark/90 active:scale-95',
    outline: 'border-2 border-gold-liquid text-gold-liquid hover:bg-gold-liquid/5',
    ghost: 'text-gold-liquid hover:bg-gold-liquid/10',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-base min-h-[48px]',
    lg: 'px-8 py-4 text-lg min-h-[56px]',
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className, "cursor-pointer")}
      {...props}
    >
      {children}
    </button>
  )
}
