import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | JOD Overseas',
  description: 'Contact JOD Overseas for bulk grain and agricultural commodity inquiries. Reach out to our team for quotations, samples, and export arrangements.',
  keywords: 'contact grain supplier, bulk order inquiry, agriculture export inquiry, commodity trading inquiry',
  openGraph: {
    title: 'Contact JOD Overseas | Bulk Grain Supplier',
    description: 'Get in touch with JOD Overseas for agricultural commodity inquiries and bulk orders.',
    images: [{ url: '/jod-logo-1.png' }],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
