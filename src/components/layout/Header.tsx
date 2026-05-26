'use client'

import { useState, useRef, useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { gsap } from '@/lib/gsap/gsapConfig'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const mobileLinksRef = useRef<HTMLDivElement>(null)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  // Mobile menu animation
  useLayoutEffect(() => {
    if (!mobileMenuRef.current || !mobileLinksRef.current) return

    const ctx = gsap.context(() => {
      if (isMobileMenuOpen) {
        // Menu open animation
        gsap.to(mobileMenuRef.current, {
          opacity: 1,
          pointerEvents: 'auto',
          duration: 0.3,
          ease: 'power2.out',
        })

        // Hamburger rotate
        if (menuButtonRef.current) {
          gsap.to(menuButtonRef.current, {
            rotate: 90,
            duration: 0.3,
            ease: 'power2.out',
          })
        }

        // Links stagger animation
        const links = mobileLinksRef.current?.querySelectorAll('a, button')
        if (links) {
          gsap.from(links, {
            y: -20,
            opacity: 0,
            stagger: 0.08,
            duration: 0.4,
            ease: 'power2.out',
          })
        }
      } else {
        // Menu close animation
        gsap.to(mobileMenuRef.current, {
          opacity: 0,
          pointerEvents: 'none',
          duration: 0.2,
          ease: 'power2.in',
        })

        if (menuButtonRef.current) {
          gsap.to(menuButtonRef.current, {
            rotate: 0,
            duration: 0.3,
            ease: 'power2.out',
          })
        }
      }
    })

    return () => ctx.revert()
  }, [isMobileMenuOpen])

  // Desktop nav link hover animation
  const handleLinkHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement
    if (underline) {
      gsap.to(underline, {
        width: '100%',
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }

  const handleLinkLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement
    if (underline) {
      gsap.to(underline, {
        width: '0%',
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }

  return (
    <>
      <header className="fixed bg-white rounded-xl md:max-w-[84%]  max-w-[93%] shadow-2xl mx-auto top-6 left-0 right-0 z-40  border-b border-gold-liquid/10">
        <nav className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-16 h-10 md:w-40 md:h-16">
              <Image
                src="/jod-logo-1.png"
                alt="JOD Overseas"
                fill
                className="object-contain drop-shadow-md"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn('relative text-base font-medium group transition-colors', active ? 'text-gold-liquid' : 'text-ebony')}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                >
                  {link.label}
                  <span
                    className="nav-underline absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-gold-liquid to-gold-light rounded-full"
                    style={{ width: active ? '100%' : '0%' }}
                  />
                </Link>
              )
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/contact">
              <Button size="md" variant="primary" className="hover:shadow-lg transition-all duration-300">
                Get a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            className="md:hidden p-2 hover:bg-gold-liquid/10 rounded-lg transition-colors duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-ebony" />
            ) : (
              <Menu className="w-6 h-6 text-ebony" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className={cn(
          'fixed inset-0 top-0 pt-24 bg-gradient-to-b from-emerald-dark to-emerald-dark/95 z-30 md:hidden',
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          ref={mobileLinksRef}
          className="flex flex-col gap-1 max-w-[93%] mx-auto overflow-y-auto max-h-[calc(100vh-68px)]"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'group relative px-4 py-3 text-lg font-medium text-center transition-colors duration-300 rounded-lg',
                  active
                    ? 'bg-gold-liquid text-white'
                    : 'bg-cream-matte text-emerald-dark hover:text-gold-liquid hover:bg-gold-liquid/10'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}

          <div className="pt-6 mt-4 border-t border-emerald-dark/50">
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button size="lg" variant="primary" className="w-full transition-all duration-300">
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
