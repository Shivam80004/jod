import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { MessageCircle } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-soil via-soil to-earth-mid">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">
          Ready to Source Premium Corn Products?
        </h2>
        <p className="text-cream/80 text-lg mb-10 max-w-2xl mx-auto">
          Let's discuss your requirements. Our team is ready to provide competitive quotes and reliable supply.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button size="lg" variant="primary">
              Get a Quote
            </Button>
          </Link>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg" variant="secondary" className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
