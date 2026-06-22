import { Box, Container, Grid, Paper, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import { pipelineSteps } from '../data/charts'

const benefits = [
  {
    title: 'Buyers',
    description: 'Identify strong homes, spot hidden risk, and move with more confidence during a competitive search.',
    icon: <HomeRoundedIcon />,
  },
  {
    title: 'Investors',
    description: 'Forecast appreciation, compare hold periods, and filter opportunities by risk-adjusted return.',
    icon: <TrendingUpRoundedIcon />,
  },
  {
    title: 'Industry teams',
    description: 'Create a faster workflow for underwriting, brokerage, lending, and portfolio oversight.',
    icon: <BusinessCenterRoundedIcon />,
  },
]

export default function About() {
  return (
    <Box>
      <Container maxWidth="xl">
        <Stack spacing={8}>
          <Box
            component={motion.section}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Stack spacing={2} sx={{ maxWidth: 900 }}>
              <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
                About RealEstateAI
              </Typography>
              <Typography variant="h2">A premium intelligence layer for property due diligence and growth prediction</Typography>
              <Typography variant="body1" color="text.secondary">
                RealEstateAI combines document verification, fraud detection, and market forecasting in a luxury minimalist experience designed for modern property teams.
              </Typography>
            </Stack>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: 3, height: '100%' }}>
                <Stack spacing={2}>
                  <VerifiedUserRoundedIcon color="success" />
                  <Typography variant="h5">Mission</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Make property investment decisions faster, cleaner, and more defensible with AI that presents the right signal at the right time.
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: 3, height: '100%' }}>
                <Stack spacing={2}>
                  <InsightsRoundedIcon color="success" />
                  <Typography variant="h5">Vision</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Become the trusted operating system for property diligence, helping the market screen, score, and forecast assets at scale.
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          <Paper sx={{ p: { xs: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h4">How RealEstateAI works</Typography>
                <Typography variant="body2" color="text.secondary">
                  A simple pipeline turns raw property input into investment-ready insight.
                </Typography>
              </Box>

              <Grid container spacing={2} alignItems="stretch">
                {pipelineSteps.map((step, index) => (
                  <Grid key={step.title} size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 2.5, height: '100%' }}>
                      <Stack spacing={1.5} sx={{ height: '100%' }}>
                        <Box sx={{ width: 48, height: 48, borderRadius: 999, display: 'grid', placeItems: 'center', bgcolor: 'rgba(16,185,129,0.08)', color: 'success.main' }}>
                          {index + 1}
                        </Box>
                        <Typography variant="h6">{step.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {step.description}
                        </Typography>
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
                <AutoAwesomeRoundedIcon color="success" />
                <Typography variant="body2" color="text.secondary">
                  Data ingestion, OCR extraction, anomaly scoring, and growth prediction work together in a single interface.
                </Typography>
                <ArrowForwardRoundedIcon color="success" />
              </Stack>
            </Stack>
          </Paper>

          <Box>
            <Typography variant="h4" sx={{ mb: 3 }}>
              Benefits by audience
            </Typography>

            <Grid container spacing={3}>
              {benefits.map((benefit) => (
                <Grid key={benefit.title} size={{ xs: 12, md: 4 }}>
                  <Paper sx={{ p: 3, height: '100%' }}>
                    <Stack spacing={2}>
                      {benefit.icon}
                      <Typography variant="h6">{benefit.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {benefit.description}
                      </Typography>
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
