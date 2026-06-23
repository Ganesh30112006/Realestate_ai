import type { AnalysisHistoryItem, FeaturedProperty } from '../types'

export const featuredProperties: FeaturedProperty[] = [
  {
    id: 'soho-glass-residence',
    name: 'SoHo Glass Residence',
    location: 'Hyderabad, India',
    price: '₹42 L',
    healthScore: 94,
    appreciationScore: 18,
    beds: 4,
    baths: 3,
    area: '3,420 sq ft',
    status: 'Strong demand',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pacific-heights-villa',
    name: 'Pacific Heights Villa',
    location: 'Bangalore, India',
    price: '₹38 L',
    healthScore: 91,
    appreciationScore: 15,
    beds: 5,
    baths: 4,
    area: '3,980 sq ft',
    status: 'Verified docs',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'austin-lakehouse',
    name: 'Austin Lakehouse',
    location: 'Vijayawada, India',
    price: '₹26 L',
    healthScore: 89,
    appreciationScore: 21,
    beds: 4,
    baths: 4,
    area: '3,150 sq ft',
    status: 'High appreciation',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'boston-modern-loft',
    name: 'Boston Modern Loft',
    location: 'Vizag, India',
    price: '₹19 L',
    healthScore: 87,
    appreciationScore: 13,
    beds: 3,
    baths: 2,
    area: '2,080 sq ft',
    status: 'Low risk',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  },
]

export const recentAnalyses: AnalysisHistoryItem[] = [
  {
    property: 'SoHo Glass Residence',
    location: 'Hyderabad, India',
    date: 'Today',
    healthScore: 94,
    fraudRisk: 'Low',
    outcome: 'Proceed',
  },
  {
    property: 'Pacific Heights Villa',
    location: 'Bangalore, India',
    date: 'Yesterday',
    healthScore: 91,
    fraudRisk: 'Very low',
    outcome: 'High confidence',
  },
  {
    property: 'Austin Lakehouse',
    location: 'Vijayawada, India',
    date: '2 days ago',
    healthScore: 89,
    fraudRisk: 'Moderate',
    outcome: 'Review',
  },
  {
    property: 'Boston Modern Loft',
    location: 'Vizag, India',
    date: '3 days ago',
    healthScore: 87,
    fraudRisk: 'Low',
    outcome: 'Proceed',
  },
]
