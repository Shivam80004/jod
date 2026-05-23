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
  { year: '2012', event: 'JOD Overseas founded in Mumbai with focus on corn product export' },
  { year: '2014', event: 'First international shipment to Southeast Asia — Vietnam' },
  { year: '2016', event: 'HACCP and FSSAI certification achieved' },
  { year: '2018', event: 'Expanded product range to 5 corn fractions' },
  { year: '2020', event: 'FSSC 22000 + Halal + Kosher certifications' },
  { year: '2022', event: 'Crossed 10,000 MT annual export milestone' },
  { year: '2024', event: '25+ countries served across 5 continents' },
]

export const teamMembers: TeamMember[] = [
  {
    name: 'Rajesh Kumar',
    title: 'Founder & CEO',
    bio: 'With 15+ years in agro-export, Rajesh built JOD Overseas on trust, quality, and innovation.',
    image: '/images/team/rajesh.jpg',
  },
  {
    name: 'Priya Sharma',
    title: 'Director, Quality & Compliance',
    bio: 'Expert in food safety standards and international certifications. Ensures zero-defect operations.',
    image: '/images/team/priya.jpg',
  },
  {
    name: 'Amit Patel',
    title: 'Head of Export & Logistics',
    bio: 'Manages global supply chain with precision. 10+ years coordinating cross-border shipments.',
    image: '/images/team/amit.jpg',
  },
]
