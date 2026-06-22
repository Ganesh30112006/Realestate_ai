import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  LinearProgress,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import { submitPropertyAnalysis } from '../services/api'
import type { AnalysisFormValues, AnalysisResult } from '../types'

const propertyTypes = ['Apartment', 'Villa', 'Townhouse', 'Commercial', 'Land'] as const

const defaultValues: AnalysisFormValues = {
  location: 'SoHo, New York, NY',
  propertyType: 'Apartment',
  area: '2200',
  bedrooms: '3',
  bathrooms: '2',
  amenities: 'Smart lock, concierge, EV charging, rooftop access',
  images: null,
  documents: null,
}

export default function Analysis() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AnalysisFormValues>({ defaultValues })

  const onSubmit = async (values: AnalysisFormValues) => {
    setLoading(true)
    const analysis = await submitPropertyAnalysis(values)
    setResult(analysis)
    setLoading(false)
    setDialogOpen(true)
  }

  return (
    <Box>
      <Container maxWidth="xl">
        <Stack spacing={4}>
          <Box>
            <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
              Analyze property
            </Typography>
            <Typography variant="h2" sx={{ mt: 1 }}>
              Professional due diligence workflow with AI-backed output
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mt: 1.5 }}>
              Upload the property context, run the analysis, and review the estimated value, fraud risk, health score, and growth potential in one place.
            </Typography>
          </Box>

          <Paper sx={{ p: { xs: 3, md: 4 } }}>
            {loading ? <LinearProgress sx={{ mb: 3, borderRadius: 999 }} /> : null}

            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Location"
                      fullWidth
                      error={Boolean(errors.location)}
                      helperText={errors.location?.message ?? 'Enter the primary location or address.'}
                      {...register('location', { required: 'Location is required' })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Controller
                      control={control}
                      name="propertyType"
                      render={({ field }) => (
                        <TextField {...field} select label="Property Type" fullWidth>
                          {propertyTypes.map((type) => (
                            <MenuItem key={type} value={type}>
                              {type}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      label="Area (sq ft)"
                      type="number"
                      fullWidth
                      inputProps={{ min: 200, step: 50 }}
                      error={Boolean(errors.area)}
                      helperText={errors.area?.message ?? 'Approximate interior area.'}
                      {...register('area', { required: 'Area is required' })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField select label="Bedrooms" fullWidth {...register('bedrooms', { required: 'Bedrooms are required' })}>
                      {['1', '2', '3', '4', '5', '6+'].map((value) => (
                        <MenuItem key={value} value={value}>
                          {value}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField select label="Bathrooms" fullWidth {...register('bathrooms', { required: 'Bathrooms are required' })}>
                      {['1', '2', '3', '4', '5+'].map((value) => (
                        <MenuItem key={value} value={value}>
                          {value}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      label="Amenities"
                      fullWidth
                      multiline
                      minRows={3}
                      helperText="Comma-separated amenities improve the mock scoring engine."
                      {...register('amenities')}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Upload Property Images"
                      type="file"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ multiple: true, accept: 'image/*' }}
                      {...register('images')}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Upload Property Documents"
                      type="file"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ multiple: true, accept: '.pdf,.doc,.docx,image/*' }}
                      {...register('documents')}
                    />
                  </Grid>
                </Grid>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  justifyContent="space-between"
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                >
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip icon={<InsightsRoundedIcon />} label="Estimated Value" variant="outlined" />
                    <Chip icon={<ShieldRoundedIcon />} label="Health Score" variant="outlined" />
                    <Chip icon={<SecurityRoundedIcon />} label="Fraud Risk" variant="outlined" />
                    <Chip icon={<TrendingUpRoundedIcon />} label="Growth Potential" variant="outlined" />
                  </Stack>

                  <Button type="submit" variant="contained" size="large" disabled={loading}>
                    {loading ? 'Analyzing...' : 'Analyze Property'}
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </Paper>

          {result ? (
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Estimated Value
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1 }}>
                    {result.estimatedValue}
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Health Score
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1 }}>
                    {result.healthScore}/100
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Fraud Risk
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1 }}>
                    {result.fraudRisk}%
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Growth Potential
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1 }}>
                    {result.growthPotential}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          ) : (
            <Alert severity="info">Run an analysis to see the estimated value, score, fraud risk, and recommendation output.</Alert>
          )}
        </Stack>
      </Container>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Analysis complete</DialogTitle>
        <DialogContent>
          {result ? (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <Typography variant="body1">{result.recommendation}</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip label={`Estimated ${result.estimatedValue}`} color="success" />
                <Chip label={`Health ${result.healthScore}/100`} variant="outlined" />
                <Chip label={`Risk ${result.fraudRisk}%`} variant="outlined" />
                <Chip label={`Growth ${result.growthPotential}`} variant="outlined" />
                <Chip label={`Confidence ${result.confidence}`} variant="outlined" />
              </Stack>
              <Paper sx={{ p: 2.5, bgcolor: 'rgba(16,185,129,0.05)' }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Key signals
                </Typography>
                <Stack spacing={1}>
                  {result.signals.map((signal) => (
                    <Stack key={signal} direction="row" spacing={1} alignItems="flex-start">
                      <CheckCircleRoundedIcon color="success" fontSize="small" sx={{ mt: 0.4 }} />
                      <Typography variant="body2" color="text.secondary">
                        {signal}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
