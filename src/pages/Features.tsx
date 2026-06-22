import { Box, Chip, Container, Grid, Paper, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import { featureStories } from '../data/charts'

const iconMap = {
  'AI Price Prediction': <TrendingUpRoundedIcon fontSize="large" />,
  'OCR Document Verification': <DescriptionRoundedIcon fontSize="large" />,
  'Fraud Detection Engine': <SecurityRoundedIcon fontSize="large" />,
  'Growth Forecasting': <AutoAwesomeRoundedIcon fontSize="large" />,
  'Property Health Score': <WorkspacePremiumRoundedIcon fontSize="large" />,
}

export default function Features() {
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
            <Stack spacing={2} sx={{ maxWidth: 820 }}>
              <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
                Features
              </Typography>
              <Typography variant="h2">Purpose-built intelligence for property due diligence and growth forecasting</Typography>
              <Typography variant="body1" color="text.secondary">
                Each module is tuned for a premium workflow: clear decision support, minimal friction, and high trust across the review process.
              </Typography>
            </Stack>
          </Box>

          <Stack spacing={4}>
            {featureStories.map((story, index) => (
              <Grid
                key={story.title}
                container
                spacing={4}
                alignItems="center"
                direction={story.reverse ? 'row-reverse' : 'row'}
                component={motion.section}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
              >
                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper sx={{ p: { xs: 3, md: 4 }, height: '100%', minHeight: 320 }}>
                    <Stack spacing={3} sx={{ height: '100%' }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 72,
                            height: 72,
                            borderRadius: 4,
                            display: 'grid',
                            placeItems: 'center',
                            bgcolor: story.accent === '#10B981' ? 'rgba(16,185,129,0.12)' : 'rgba(15,23,42,0.06)',
                            color: story.accent,
                          }}
                        >
                          {iconMap[story.title as keyof typeof iconMap]}
                        </Box>
                        <Box>
                          <Typography variant="overline" color="success.main" sx={{ letterSpacing: 2, fontWeight: 700 }}>
                            {story.eyebrow}
                          </Typography>
                          <Typography variant="h4">{story.title}</Typography>
                        </Box>
                      </Stack>

                      <Typography variant="body1" color="text.secondary">
                        {story.summary}
                      </Typography>

                      <Stack spacing={1.5}>
                        {story.points.map((point) => (
                          <Stack key={point} direction="row" spacing={1.25} alignItems="flex-start">
                            <CheckCircleRoundedIcon color="success" fontSize="small" sx={{ mt: 0.35 }} />
                            <Typography variant="body2" color="text.secondary">
                              {point}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>

                      <Chip label={story.metric} color="success" variant="outlined" sx={{ alignSelf: 'flex-start' }} />
                    </Stack>
                  </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <Paper
                    sx={{
                      p: { xs: 3, md: 4 },
                      minHeight: 320,
                      bgcolor: story.accent === '#10B981' ? 'rgba(16,185,129,0.04)' : 'rgba(15,23,42,0.04)',
                    }}
                  >
                    <Stack spacing={2} sx={{ height: '100%' }}>
                      <Typography variant="h6">Operational summary</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Designed for confidence, the module exposes the signal mix that drives each recommendation.
                      </Typography>

                      <Stack spacing={1.5} sx={{ mt: 1 }}>
                        <Paper sx={{ p: 2, bgcolor: '#FFFFFF' }}>
                          <Typography variant="body2" color="text.secondary">
                            Signal strength
                          </Typography>
                          <Typography variant="h6">{story.metric}</Typography>
                        </Paper>
                        <Paper sx={{ p: 2, bgcolor: '#FFFFFF' }}>
                          <Typography variant="body2" color="text.secondary">
                            User benefit
                          </Typography>
                          <Typography variant="h6">Faster, cleaner, premium-grade property decisions</Typography>
                        </Paper>
                        <Paper sx={{ p: 2, bgcolor: '#FFFFFF' }}>
                          <Typography variant="body2" color="text.secondary">
                            Workflow impact
                          </Typography>
                          <Typography variant="h6">Lower review overhead and fewer missed risks</Typography>
                        </Paper>
                      </Stack>
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
