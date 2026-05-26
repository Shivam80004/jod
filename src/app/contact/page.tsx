'use client'

import { useState } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Mail, Phone, MapPin } from 'lucide-react'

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
  const [error, setError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    setError(false)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(false)

    try {
      const formData = new FormData()

      // Add form fields
      formData.append('name', formState.name)
      formData.append('company', formState.company)
      formData.append('email', formState.email)
      formData.append('phone', formState.phone)
      formData.append('country', formState.country)
      formData.append('product', formState.product)
      formData.append('quantity', formState.quantity)
      formData.append('message', formState.message)

      // Add Web3Forms access key
      formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '')

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setSubmitted(true)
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
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(true)
        console.error('Form submission error:', data)
      }
    } catch (err) {
      setError(true)
      console.error('Form submission error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>

      {/* Hero */}
      <section className="bg-gradient-to-br !pt-[180px] from-emerald-dark via-emerald-dark to-gold-liquid/20 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream-matte mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-cream-matte/80">
            Let's discuss your requirements
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-9 md:py-24 bg-cream-matte">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className='order-2 md:order-1'>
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
                      Dhamnod, India 400001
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
                  <svg width="24px" height="24px" viewBox="0 0 24 24" role="img" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-amber flex-shrink-0 mt-1"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                  <div>
                    <h3 className="font-semibold text-ebony mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/9630083862"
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
            <div className='order-1'>
              <SectionLabel>Send Us an Enquiry</SectionLabel>
              <h2 className="font-display text-3xl font-bold text-ebony mt-3 mb-8">
                Enquiry Form
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
                  ✓ Thank you! Your enquiry has been sent. We'll contact you soon.
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                  ✗ Error submitting form. Please try again or contact us directly.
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
                      <option value="yellow-corn">Yellow Corn</option>
                      <option value="chickpeas">Chickpeas</option>
                      <option value="wheat">Wheat</option>
                      <option value="soya-bean">Soya Bean</option>
                      <option value="cotton">Cotton</option>
                      <option value="other">Other</option>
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

                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending...' : 'Send Enquiry'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
