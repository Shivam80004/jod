import Link from 'next/link'
import { Mail, Phone, MapPin, PhoneCall } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { certifications } from '@/lib/data/company'
import Image from 'next/image'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-emerald-dark text-cream-matte">
      {/* Phone Call FAB */}
      <a
        href="tel:+919630083862"
        className="fixed bottom-22 right-6 w-14 h-14 bg-white text-blue-900 hover:bg-amber-warm rounded-full flex items-center justify-center shadow-lg transition-all z-40"
        aria-label="Call us"
      >
        <PhoneCall className="w-6 h-6" />
      </a>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/9630083862"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all z-40"
        aria-label="WhatsApp"
      >
        <svg width="24px" height="24px" viewBox="0 0 24 24" role="img" fill='#fff' xmlns="http://www.w3.org/2000/svg"><title>WhatsApp icon</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Section */}
          <div>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-40 h-28 md:w-40 md:h-16 transform md:-translate-x-10 -translate-x-2 mb-2">
                <Image
                  src="/jod-logo-1.png"
                  alt="JOD Overseas"
                  fill
                  className="object-contain drop-shadow-md brightness-0 invert-100"
                  priority
                />
              </div>
            </Link>
            <p className="text-cream-matte/80 text-sm mb-4">
              Premium corn and maize products exporter
            </p>
            {/* <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gold-liquid/20 hover:bg-gold-liquid transition-colors flex items-center justify-center">
                <span className="text-xs">f</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gold-liquid/20 hover:bg-gold-liquid transition-colors flex items-center justify-center">
                <span className="text-xs">in</span>
              </a>
            </div> */}
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-cream-matte">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">About Us</Link></li>
              <li><Link href="/products" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Products</Link></li>
              <li><Link href="/contact" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          {/* <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-cream-matte">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <span className="text-cream-matte/80">Dhamnod, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="tel:+919876543210" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">
                  +91 9630083862
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="mailto:info@jodoverseas.com" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">
                  info@jodoverseas.com
                </a>
              </li>
            </ul>
          </div> */}

          {/* Corporate Office */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-cream-matte flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-liquid" />
              Factory Address
            </h3>
            <div className="space-y-3 text-sm">
              <p className="text-cream-matte/80 leading-relaxed">
                Eklara Khurd, Madhya Pradesh 454552
              </p>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="tel:+919876543210" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">
                  +91 9630083862
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="mailto:info@jodoverseas.com" className="text-cream-matte/80 hover:text-gold-liquid transition-colors break-all">
                  info@jodoverseas.com
                </a>
              </div>
            </div>
          </div>
          {/* Corporate Office */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-cream-matte flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-liquid" />
              Corporate Office
            </h3>
            <div className="space-y-3 text-sm">
              <p className="text-cream-matte/80 leading-relaxed">
                Pagara, fata, Dharampuri, Madhya Pradesh 454449
              </p>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="tel:+917000149641" className="text-cream-matte/80 hover:text-gold-liquid transition-colors">
                  +91 7000149641
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-gold-liquid" />
                <a href="mailto:info@jodoverseas.com" className="text-cream-matte/80 hover:text-gold-liquid transition-colors break-all">
                  info@jodoverseas.com
                </a>
              </div>
            </div>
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
