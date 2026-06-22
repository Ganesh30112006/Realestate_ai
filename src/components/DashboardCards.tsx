import { Avatar, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { DashboardMetric } from '../types'

interface DashboardCardsProps {
  metrics: DashboardMetric[]
}

export default function DashboardCards({ metrics }: DashboardCardsProps) {
  return (
    <Grid container spacing={3}>
      {metrics.map((metric) => (
        <Grid key={metric.label} size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Avatar sx={{ bgcolor: alpha('#0F172A', 0.06), color: '#0F172A' }}>{metric.icon}</Avatar>
                <div>
                  <Typography variant="body2" color="text.secondary">
                    {metric.label}
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 0.5 }}>
                    {metric.value}
                  </Typography>
                </div>
                <Typography variant="body2" color="success.main" sx={{ fontWeight: 600 }}>
                  {metric.trend}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
