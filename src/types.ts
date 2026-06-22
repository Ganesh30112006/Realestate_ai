import type { ReactNode } from 'react'

export type PropertyType = 'Apartment' | 'Villa' | 'Townhouse' | 'Commercial' | 'Land'

export interface FeaturedProperty {
  id: string
  name: string
  location: string
  price: string
  healthScore: number
  appreciationScore: number
  beds: number
  baths: number
  area: string
  status: string
  image: string
}

export interface AnalysisHistoryItem {
  property: string
  location: string
  date: string
  healthScore: number
  fraudRisk: string
  outcome: string
}

export type ChartDataPoint = Record<string, number | string>

export interface FeatureStory {
  eyebrow: string
  title: string
  summary: string
  points: string[]
  metric: string
  accent: string
  reverse?: boolean
}

export interface RecommendationCard {
  title: string
  summary: string
  bullets: string[]
  confidence: string
  level: string
}

export interface PipelineStep {
  title: string
  description: string
}

export interface DashboardMetric {
  label: string
  value: string
  trend: string
  icon: ReactNode
}

export interface AnalysisResult {
  estimatedValue: string
  healthScore: number
  fraudRisk: number
  growthPotential: string
  recommendation: string
  confidence: string
  signals: string[]
}

export interface AnalysisFormValues {
  location: string
  propertyType: PropertyType
  area: string
  bedrooms: string
  bathrooms: string
  amenities: string
  images: FileList | null
  documents: FileList | null
}

export interface ContactFormValues {
  name: string
  email: string
  message: string
}
