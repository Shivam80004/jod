import type { Stat, Certification, ProcessStep, TimelineEntry, TeamMember } from '@/types'

export const stats: Stat[] = [
  { value: 25000, suffix: '+', label: 'MT Exported Annually', unit: 'MT' },
  { value: 45, suffix: '+', label: 'Countries Served', unit: '' },
  { value: 12, suffix: '+', label: 'Years in Trade', unit: '' },
  { value: 99, suffix: '%', label: 'On-Time Shipment Rate', unit: '' },
]

export const certifications: Certification[] = [
  { name: 'FSSC 22000', description: 'Food Safety System Certification', logo: '/images/certs/fssc.svg' },
  { name: 'HACCP', description: 'Hazard Analysis Critical Control Points', logo: '/images/certs/haccp.svg' },
  { name: 'Halal', description: 'Halal Certified by Islamic Board', logo: '/images/certs/halal.svg' },
  { name: 'Kosher', description: 'Kosher Certified', logo: '/images/certs/kosher.svg' },
  { name: 'FSSAI', description: 'Food Safety Standards Authority of India', logo: '/images/certs/fssai.svg' },
  { name: 'APEDA', description: 'Agri Export Promotion Authority', logo: '/images/certs/apeda.svg' },
]

export const processSteps: ProcessStep[] = [
  { step: 1, title: 'Raw Maize Procurement', description: 'Sourced from verified farms across India — Maharashtra, MP, Rajasthan.' },
  { step: 2, title: 'Incoming Quality Check', description: 'Moisture, aflatoxin, and visual grading at reception.' },
  { step: 3, title: 'Cleaning & Conditioning', description: 'Multi-stage cleaning to remove dust, stones, and foreign matter.' },
  { step: 4, title: 'De-germing', description: 'Germ separation for low-fat, stable flour and grits.' },
  { step: 5, title: 'Milling & Sifting', description: 'Roller mills and sifters for precision particle sizing.' },
  { step: 6, title: 'Quality Control Lab', description: 'Physical and chemical testing to specification.' },
  { step: 7, title: 'Packaging', description: 'Automated filling in PP bags, paper bags, or bulk flexi bags.' },
  { step: 8, title: 'Export Dispatch', description: 'Container stuffing, fumigation, and documentation.' },
]

export const timeline: TimelineEntry[] = [
  { year: '2002', event: 'Established Raj Agro as a small-scale agriculture trade shop, serving local farmers and communities' },
  { year: '2008', event: 'Expanded operations across Madhya Pradesh, building strong supplier networks and agricultural expertise' },
  // { year: '2015', event: 'Achieved HACCP and FSSAI certification, establishing quality processing infrastructure' },
  { year: '2018', event: 'Expanded product range to include yellow corn, chickpea, soybean and serving accros india.' },
  // { year: '2020', event: 'Obtained FSSC 22000 + Halal + Kosher certifications, preparing for global market entry' },
  { year: '2023', event: 'JOD Overseas established and launched globally' },
  { year: '2024', event: 'Established corporate office in Dharampuri, scaled production and logistics capabilities worldwide' },
  { year: '2026', event: 'Working as a trusted global partner, delivering premium agricultural commodities to the world' },
]

export const teamMembers: TeamMember[] = [
  {
    name: 'Rajkamal Gupta',
    title: 'Founder & CEO',
    bio: 'With 25+ years in agro industries, built JOD Overseas on trust, quality and innovation.',
    image: '/images/per-2.png',
  },
  {
    name: 'Aishwary Gupta',
    title: 'Co-Founder & Managing Director',
    bio: 'Expert in food safety standards and international certifications. Ensures zero-defect operations.',
    image: '/images/per-1.png',
  },
]
