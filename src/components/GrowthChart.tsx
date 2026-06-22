import { Paper, Stack, Typography } from '@mui/material'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ChartDataPoint } from '../types'

interface GrowthChartSeries {
  dataKey: string
  name: string
  color: string
}

interface GrowthChartProps {
  title: string
  subtitle: string
  data: ChartDataPoint[]
  xKey: string
  series: GrowthChartSeries[]
}

export default function GrowthChart({ title, subtitle, data, xKey, series }: GrowthChartProps) {
  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Stack spacing={2} sx={{ height: '100%' }}>
        <div>
          <Typography variant="h6">{title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey={xKey} axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: 16,
                border: '1px solid rgba(15, 23, 42, 0.08)',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.12)',
              }}
            />
            <Legend />
            {series.map((item) => (
              <Line
                key={item.dataKey}
                type="monotone"
                dataKey={item.dataKey}
                name={item.name}
                stroke={item.color}
                strokeWidth={2.5}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </Stack>
    </Paper>
  )
}
