import { Box, Chip, Paper, Stack, Typography } from '@mui/material'
import { RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from 'recharts'

interface HealthScoreGaugeProps {
  score: number
}

const getLabel = (score: number) => {
  if (score >= 90) return 'Excellent'
  if (score >= 80) return 'Healthy'
  return 'Watchlist'
}

export default function HealthScoreGauge({ score }: HealthScoreGaugeProps) {
  const data = [{ name: 'Health', value: score, fill: '#10B981' }]

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Stack spacing={2} sx={{ height: '100%' }}>
        <div>
          <Typography variant="h6">Property Health Score</Typography>
          <Typography variant="body2" color="text.secondary">
            Composite diligence score with risk-adjusted confidence.
          </Typography>
        </div>

        <Box sx={{ position: 'relative', minHeight: 240 }}>
          <ResponsiveContainer width="100%" height={240}>
            <RadialBarChart innerRadius="72%" outerRadius="100%" data={data} startAngle={90} endAngle={-270}>
              <Tooltip cursor={false} />
              <RadialBar dataKey="value" cornerRadius={99} background />
            </RadialBarChart>
          </ResponsiveContainer>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              pointerEvents: 'none',
            }}
          >
            <Typography variant="h3" color="primary.main">
              {score}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              / 100 score
            </Typography>
          </Box>
        </Box>

        <Chip label={getLabel(score)} color="success" variant="outlined" sx={{ alignSelf: 'flex-start' }} />
      </Stack>
    </Paper>
  )
}
