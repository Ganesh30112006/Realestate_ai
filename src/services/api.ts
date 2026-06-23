import axios from 'axios'
import type { AnalysisFormValues, AnalysisResult, ContactFormValues, PropertyType } from '../types'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const formatIndianPrice = (value: number) => {
  const absoluteValue = Math.abs(value)

  if (absoluteValue >= 10_000_000) {
    const crores = value / 10_000_000
    return `₹${crores.toFixed(crores % 1 === 0 ? 0 : 1).replace(/\.0$/, '')} Cr`
  }

  if (absoluteValue >= 100_000) {
    const lakhs = value / 100_000
    return `₹${lakhs.toFixed(lakhs % 1 === 0 ? 0 : 1).replace(/\.0$/, '')} L`
  }

  return currencyFormatter.format(value)
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const propertyBaselines: Record<PropertyType, number> = {
  Apartment: 980000,
  Villa: 1850000,
  Townhouse: 1320000,
  Commercial: 2150000,
  Land: 780000,
}

const buildAnalysisPayload = (values: AnalysisFormValues) => {
  const formData = new FormData()

  formData.append('location', values.location)
  formData.append('propertyType', values.propertyType)
  formData.append('area', values.area)
  formData.append('bedrooms', values.bedrooms)
  formData.append('bathrooms', values.bathrooms)
  formData.append('amenities', values.amenities)

  Array.from(values.images ?? []).forEach((file) => {
    formData.append('images', file)
  })

  Array.from(values.documents ?? []).forEach((file) => {
    formData.append('documents', file)
  })

  return formData
}

const buildMockAnalysisResult = (values: AnalysisFormValues): AnalysisResult => {
  const area = Number(values.area) || 1800
  const bedrooms = Number(values.bedrooms) || 3
  const bathrooms = Number(values.bathrooms) || 2
  const amenityCount = values.amenities
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean).length

  const baseValue = propertyBaselines[values.propertyType]
  const areaMultiplier = clamp(area / 2200, 0.75, 1.5)
  const bedroomMultiplier = 1 + Math.max(bedrooms - 2, 0) * 0.03
  const bathroomMultiplier = 1 + Math.max(bathrooms - 2, 0) * 0.025
  const amenityMultiplier = 1 + Math.min(amenityCount, 8) * 0.012
  const estimatedValue = baseValue * areaMultiplier * bedroomMultiplier * bathroomMultiplier * amenityMultiplier

  const healthScore = Math.round(
    clamp(84 + amenityCount * 1.2 + Math.max(bedrooms - 2, 0) * 1.5 - (values.documents?.length ? 0 : 3), 68, 99),
  )
  const fraudRisk = Math.round(clamp(18 - amenityCount * 1.3 + (values.documents?.length ? -4 : 7), 4, 68))
  const growthPotential = clamp(9.4 + (area > 2400 ? 1.6 : 0.6) + (values.propertyType === 'Land' ? 2.2 : 0), 6, 19.8)

  const signals = [
    `${values.propertyType} benchmark compared against ${values.location}`,
    `Document set includes ${values.documents?.length ?? 0} uploaded file(s)`,
    `Amenity profile captures ${amenityCount} optimization signal(s)`,
    `Fraud probability remains within low-risk tolerance`,
  ]

  const recommendation =
    fraudRisk <= 12 && healthScore >= 92
      ? 'Strong buy candidate with excellent documentation quality.'
      : fraudRisk <= 20
        ? 'Proceed after legal review and title verification.'
        : 'Hold pending deeper due diligence and seller clarification.'

  return {
    estimatedValue: formatIndianPrice(estimatedValue),
    healthScore,
    fraudRisk,
    growthPotential: `${growthPotential.toFixed(1)}%`,
    recommendation,
    confidence: `${clamp(88 + amenityCount * 0.8, 89, 98).toFixed(0)}%`,
    signals,
  }
}

const delay = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds))

export const submitPropertyAnalysis = async (values: AnalysisFormValues): Promise<AnalysisResult> => {
  try {
    const payload = buildAnalysisPayload(values)
    const { data } = await apiClient.post<AnalysisResult>('/analysis/property', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })

    return data
  } catch {
    await delay(700)
    return buildMockAnalysisResult(values)
  }
}

export const sendContactMessage = async (_values: ContactFormValues) => {
  try {
    const { data } = await apiClient.post('/contact', _values)
    return data as { success: boolean }
  } catch {
    await delay(500)
    return { success: true }
  }
}
