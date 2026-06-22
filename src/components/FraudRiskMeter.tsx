import { Box, Chip, Paper, Stack, Typography } from '@mui/material'
import { RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from 'recharts'

interface FraudRiskMeterProps {
  risk: number
}

const getRiskTone = (risk: number) => {
  if (risk <= 15) return { label: 'Low risk', color: '#10B981' }
  if (risk <= 35) return { label: 'Moderate risk', color: '#F59E0B' }
  return { label: 'Elevated risk', color: '#EF4444' }
}

export default function FraudRiskMeter({ risk }: FraudRiskMeterProps) {
  const tone = getRiskTone(risk)
  const data = [{ name: 'Risk', value: risk, fill: tone.color }]

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Stack spacing={2} sx={{ height: '100%' }}>
        <div>
          <Typography variant="h6">Fraud Risk Meter</Typography>
          <Typography variant="body2" color="text.secondary">
            Early warning score based on document quality and anomaly detection.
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
              {risk}%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              risk score
            </Typography>
          </Box>
        </Box>

        <Chip label={tone.label} sx={{ alignSelf: 'flex-start', color: tone.color, bgcolor: `${tone.color}14` }} />
      </Stack>
    </Paper>
  )
}
