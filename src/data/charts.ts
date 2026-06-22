import type { ChartDataPoint, FeatureStory, PipelineStep, RecommendationCard } from '../types'

export const priceTrendData: ChartDataPoint[] = [
  { month: 'Jan', market: 1.76, benchmark: 1.69 },
  { month: 'Feb', market: 1.79, benchmark: 1.7 },
  { month: 'Mar', market: 1.83, benchmark: 1.72 },
  { month: 'Apr', market: 1.87, benchmark: 1.74 },
  { month: 'May', market: 1.91, benchmark: 1.76 },
  { month: 'Jun', market: 1.95, benchmark: 1.78 },
]

export const roiForecastData: ChartDataPoint[] = [
  { quarter: 'Q1', conservative: 8.2, balanced: 11.4, aggressive: 15.9 },
  { quarter: 'Q2', conservative: 8.9, balanced: 12.8, aggressive: 17.4 },
  { quarter: 'Q3', conservative: 9.5, balanced: 14.2, aggressive: 18.9 },
  { quarter: 'Q4', conservative: 10.1, balanced: 15.5, aggressive: 20.1 },
]

export const appreciationForecastData: ChartDataPoint[] = [
  { year: '2026', projected: 1.2, market: 1.08 },
  { year: '2027', projected: 1.31, market: 1.15 },
  { year: '2028', projected: 1.42, market: 1.22 },
  { year: '2029', projected: 1.55, market: 1.29 },
]

export const dashboardMetrics = [
  {
    label: 'Property Health Score',
    value: '92/100',
    trend: '+4.3 since last review',
  },
  {
    label: 'Estimated Market Value',
    value: '$4.2M',
    trend: '+6.8% YOY growth',
  },
  {
    label: 'Fraud Risk',
    value: 'Low',
    trend: '14% alert probability',
  },
  {
    label: 'Growth Potential',
    value: '18.4%',
    trend: 'Forecast through 2029',
  },
] satisfies Array<{ label: string; value: string; trend: string }>

export const featureStories: FeatureStory[] = [
  {
    eyebrow: 'Valuation intelligence',
    title: 'AI Price Prediction',
    summary:
      'RealEstateAI benchmarks the property against neighborhood comps, macro trends, and asset-specific signals to estimate a pricing band you can trust.',
    points: [
      'Neighborhood comps and demand velocity',
      'Macro signals, interest rate pressure, and seasonality',
      'Confidence band that adjusts for property quality',
    ],
    metric: '±2.8% median model error',
    accent: '#0F172A',
  },
  {
    eyebrow: 'Document assurance',
    title: 'OCR Document Verification',
    summary:
      'Upload title deeds, tax records, inspection reports, and permits. The platform extracts key entities and checks completeness before decision time.',
    points: [
      'Automated OCR and entity extraction',
      'Mismatch detection across key documents',
      'Coverage score for missing or ambiguous files',
    ],
    metric: '98% document coverage',
    accent: '#10B981',
    reverse: true,
  },
  {
    eyebrow: 'Risk intelligence',
    title: 'Fraud Detection Engine',
    summary:
      'Patterns across ownership history, valuation drift, and document anomalies are combined into a clean risk rating that highlights what needs a human review.',
    points: [
      'Ownership and title anomaly scoring',
      'Synthetic valuation and overpricing alerts',
      'Risk thresholds tailored for buyers and lenders',
    ],
    metric: '95% detection accuracy',
    accent: '#0F172A',
  },
  {
    eyebrow: 'Forward-looking insight',
    title: 'Growth Forecasting',
    summary:
      'Predict future appreciation with market-aware modeling that blends the property profile, district momentum, and portfolio goals.',
    points: [
      'Projected appreciation curves by horizon',
      'Investment scenarios for different hold periods',
      'Capital allocation guidance for investors',
    ],
    metric: '3-year outlook generated in seconds',
    accent: '#10B981',
    reverse: true,
  },
  {
    eyebrow: 'Decision support',
    title: 'Property Health Score',
    summary:
      'A single composite score translates technical due diligence into an intuitive signal for investors, buyers, and underwriting teams.',
    points: [
      'Weighted score across value, risk, and data quality',
      'Easy-to-read status labels',
      'Designed for fast stakeholder alignment',
    ],
    metric: '92/100 health score',
    accent: '#0F172A',
  },
]

export const dashboardRecommendation: RecommendationCard = {
  title: 'AI Recommendation',
  summary:
    'This asset is a strong acquisition candidate. Documents are consistent, the neighborhood fundamentals are improving, and the model projects above-market appreciation over the next 36 months.',
  bullets: [
    'Proceed to legal and title verification',
    'Negotiate with a value range centered near the current estimate',
    'Track rentability and refinance conditions if holding long term',
  ],
  confidence: '96% confidence',
  level: 'Buy with caution',
}

export const pipelineSteps: PipelineStep[] = [
  {
    title: 'Ingest property data',
    description: 'Gather listings, documents, photographs, and local market signals in one secure workflow.',
  },
  {
    title: 'Verify documents',
    description: 'OCR and rules-based checks surface missing information, mismatched records, and quality gaps.',
  },
  {
    title: 'Score risk and health',
    description: 'Each asset receives a composite score that blends fraud detection, document confidence, and asset quality.',
  },
  {
    title: 'Predict future growth',
    description: 'Forecast appreciation, ROI, and hold-period performance so teams can move faster with clarity.',
  },
]
