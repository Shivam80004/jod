import Link from 'next/link'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { certifications } from '@/lib/data/company'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-emerald-dark text-cream-matte">
      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all z-40"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="font-display text-2xl font-bold text-gold-liquid">JOD</div>
              <div className="text-xs font-semibold text-gold-liquid tracking-widest">OVERSEAS</div>
            </div>
            <p className="text-cream-matte/80 text-sm mb-4">
              Premium corn and maize products exported to 25+ countries. FSSC 22000 certified.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gold-liquid/20 hover:bg-gold-liquid transition-colors flex items-center justify-center">
                <span className="text-xs">f</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gold-liquid/20 hover:bg-gold-liquid transition-colors flex items-center justify-center">
                <span className="text-xs">in</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-cream-matte">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">About Us</Link></li>
              <li><Link href="/products" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Products</Link></li>
              <li><Link href="/quality" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Quality</Link></li>
              <li><Link href="/export-markets" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Export Markets</Link></li>
              <li><Link href="/contact" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-cream-matte">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <span className="text-cream-matte/80">Mumbai, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="tel:+919876543210" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="mailto:info@jodoverseas.com" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">
                  info@jodoverseas.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications Strip */}
        <div className="border-t border-emerald-dark/30 pt-8 mb-8">
          <p className="text-xs font-semibold text-gold-liquid tracking-widest uppercase mb-4">Certifications</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 bg-emerald-dark/40 rounded flex items-center justify-center">
                  <span className="text-xs text-gold-liquid font-bold">{cert.name.substring(0, 2)}</span>
                </div>
                <span className="text-xs text-cream-matte/70 text-center">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-dark/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream-matte/70">
          <p>&copy; {currentYear} JOD Overseas. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gold-liquid transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold-liquid transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
