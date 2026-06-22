import { Box, Container, Grid, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import StatsSection from '../components/StatsSection'
import PropertyCard from '../components/PropertyCard'
import { featuredProperties } from '../data/properties'

const featureCards = [
  {
    title: 'Property Price Predictor',
    description: 'Benchmarks your asset against market comps and trend signals to estimate a disciplined fair value.',
    icon: <TrendingUpRoundedIcon />,
    badge: 'Valuation',
    accent: '#0F172A',
  },
  {
    title: 'Smart Document Analyzer',
    description: 'OCR-driven verification surfaces missing records, inconsistencies, and coverage gaps before decisions are made.',
    icon: <DescriptionRoundedIcon />,
    badge: 'OCR + AI',
    accent: '#10B981',
  },
  {
    title: 'Fraud Detection Engine',
    description: 'Anomaly scoring across title, ownership, and valuation signals provides an early warning system for risk.',
    icon: <ShieldRoundedIcon />,
    badge: 'Risk',
    accent: '#0F172A',
  },
  {
    title: 'Appreciation Forecaster',
    description: 'Forecast future growth across multiple holding horizons with market-aware appreciation curves.',
    icon: <AutoAwesomeRoundedIcon />,
    badge: 'Forecast',
    accent: '#10B981',
  },
  {
    title: 'Property Health Score',
    description: 'A single composite score gives investors and analysts a clean signal for next-step decisions.',
    icon: <WorkspacePremiumRoundedIcon />,
    badge: 'Score',
    accent: '#0F172A',
  },
  {
    title: 'Fast Search & Review',
    description: 'Move from uploaded documents to actionable recommendations in a smooth, modern workflow.',
    icon: <SearchRoundedIcon />,
    badge: 'Workflow',
    accent: '#10B981',
  },
]

export default function Home() {
  return (
    <Box>
      <Container maxWidth="xl">
        <Stack spacing={10}>
          <Hero />

          <Box
            component={motion.section}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Stack spacing={2} sx={{ mb: 4 }}>
              <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
                Platform capabilities
              </Typography>
              <Typography variant="h2">Premium due diligence tools, designed as a bento grid</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760 }}>
                A modern PropTech + FinTech interface built for fast screening, clean analysis, and confident property decisions.
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              {featureCards.map((feature, index) => (
                <Grid key={feature.title} size={{ xs: 12, md: index === 0 ? 6 : 3 }}>
                  <FeatureCard {...feature} />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box
            component={motion.section}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <StatsSection />
          </Box>

          <Box
            component={motion.section}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Stack spacing={2} sx={{ mb: 4 }}>
              <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
                Featured properties
              </Typography>
              <Typography variant="h2">Curated assets with strong health and appreciation signals</Typography>
            </Stack>

            <Grid container spacing={3}>
              {featuredProperties.map((property) => (
                <Grid key={property.id} size={{ xs: 12, md: 6, lg: 3 }}>
                  <PropertyCard property={property} />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
