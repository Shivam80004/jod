'use client'

import { useState } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    product: '',
    quantity: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send to an API
    console.log('Form submitted:', formState)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({
      name: '',
      company: '',
      email: '',
      phone: '',
      country: '',
      product: '',
      quantity: '',
      message: '',
    })
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-soil via-earth-mid to-amber/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-cream/80">
            Let's discuss your requirements
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24 bg-cream-matte">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <SectionLabel>Contact Information</SectionLabel>
              <h2 className="font-display text-3xl font-bold text-ebony mt-3 mb-8">
                Reach Out To Us
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-ebony mb-1">Office Address</h3>
                    <p className="text-ebony text-sm">
                      JOD Overseas<br />
                      Mumbai, India 400001
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-ebony mb-1">Phone</h3>
                    <a href="tel:+919876543210" className="text-amber hover:text-gold-liquid-warm transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-ebony mb-1">Email</h3>
                    <a href="mailto:info@jodoverseas.com" className="text-amber hover:text-gold-liquid-warm transition-colors">
                      info@jodoverseas.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MessageCircle className="w-6 h-6 text-amber flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-ebony mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber hover:text-gold-liquid-warm transition-colors"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-cream-matte-matte/95 rounded-lg border border-silver-muted/20">
                <h3 className="font-display text-xl font-bold text-ebony mb-4">Quick Response</h3>
                <p className="text-ebony text-sm">
                  We typically respond to enquiries within 24 hours. For urgent matters, please call or WhatsApp us directly.
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div>
              <SectionLabel>Send Us an Enquiry</SectionLabel>
              <h2 className="font-display text-3xl font-bold text-ebony mt-3 mb-8">
                Enquiry Form
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
                  ✓ Thank you! Your enquiry has been sent. We'll contact you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-ebony mb-1">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-ebony mb-1">Company Name *</label>
                  <input
                    type="text"
                    name="company"
                    value={formState.company}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-ebony mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ebony mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-ebony mb-1">Country *</label>
                    <input
                      type="text"
                      name="country"
                      value={formState.country}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ebony mb-1">Product Interest</label>
                    <select
                      name="product"
                      value={formState.product}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                    >
                      <option value="">Select product</option>
                      <option value="corn-grits">Corn Grits</option>
                      <option value="corn-meal">Corn Meal</option>
                      <option value="corn-flour">Corn Flour</option>
                      <option value="corn-bran">Corn Bran</option>
                      <option value="hominy-feed">Hominy Feed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ebony mb-1">Estimated Quantity</label>
                  <input
                    type="text"
                    name="quantity"
                    value={formState.quantity}
                    onChange={handleInputChange}
                    placeholder="e.g., 1000 MT annually"
                    className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-ebony mb-1">Message</label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-silver-muted rounded-lg focus:outline-none focus:border-gold-liquid focus:ring-1 focus:ring-amber"
                  />
                </div>

                <Button type="submit" size="lg" variant="primary" className="w-full">
                  Send Enquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
