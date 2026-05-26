export type ProductCategory = 'all' | 'corn' | 'wheat' | 'soybean' | 'cotton' | 'chana' | 'cheakpea'

export interface PackagingOption {
  size: string
  unit: string
  description: string
  moq: string
  benefits: string[]
  icon?: string
}

export interface Product {
  slug: string
  name: string
  shortName: string
  category: ProductCategory
  tagline: string
  overview: string
  description: string
  uses: string[]
  specifications: { label: string; value: string }[]
  packagingOptions: PackagingOption[]
  image: string
  heroImage: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
  unit: string
}

export interface Certification {
  name: string
  description: string
  logo: string
}

export interface ProcessStep {
  step: number
  title: string
  description: string
}

export interface TimelineEntry {
  year: string
  event: string
}

export interface MarketRegion {
  region: string
  countries: string[]
  description: string
  keyProducts: string[]
}

export interface TeamMember {
  name: string
  title: string
  bio: string
  image: string
}
