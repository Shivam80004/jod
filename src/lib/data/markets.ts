import type { MarketRegion } from '@/types'

export const marketRegions: MarketRegion[] = [
  {
    region: 'Southeast Asia',
    countries: ['Vietnam', 'Philippines', 'Indonesia', 'Thailand', 'Malaysia'],
    description: 'Primary export destination for corn grits (brewing) and corn meal (food processing). Strong demand from beverage and food manufacturing sectors.',
    keyProducts: ['Corn Grits', 'Corn Meal', 'De-germinated Corn Flour'],
  },
  {
    region: 'Middle East & GCC',
    countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman'],
    description: 'Halal-certified products for food manufacturers and distributors. Growing demand from bakery and functional food industries.',
    keyProducts: ['De-germinated Corn Flour', 'Corn Grits', 'Corn Bran'],
  },
  {
    region: 'East Africa',
    countries: ['Kenya', 'Tanzania', 'Ethiopia', 'Uganda'],
    description: 'Corn meal and hominy feed for food security and agricultural sectors. Significant opportunity in livestock feed market.',
    keyProducts: ['Corn Meal', 'Hominy Feed', 'Corn Grits'],
  },
  {
    region: 'South Asia',
    countries: ['Bangladesh', 'Sri Lanka', 'Nepal'],
    description: 'Food-grade products and feed-grade Hominy Feed for regional markets. Growing industrial food processing sector.',
    keyProducts: ['Corn Flour', 'Hominy Feed', 'Corn Bran'],
  },
  {
    region: 'Europe',
    countries: ['Netherlands', 'Belgium', 'Poland', 'Germany'],
    description: 'FSSC 22000-certified food ingredients for European food processing industry. Premium quality standards and sustainability focus.',
    keyProducts: ['Corn Grits', 'Corn Bran', 'De-germinated Corn Flour'],
  },
]
