import { Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface StatItem {
  value: number
  suffix: string
  label: string
  description: string
}

const stats: StatItem[] = [
  {
    value: 95,
    suffix: '%',
    label: 'Fraud Detection Rate',
    description: 'High-signal anomaly detection across documents and ownership history.',
  },
  {
    value: 40,
    suffix: '%',
    label: 'Faster Decision Making',
    description: 'Compress due diligence cycles without sacrificing review quality.',
  },
  {
    value: 3,
    suffix: 'x',
    label: 'Higher Confidence',
    description: 'Cleaner insight for buyers, investors, and underwriting teams.',
  },
]

function AnimatedCounter({ value, suffix }: Pick<StatItem, 'value' | 'suffix'>) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1200, 1)
      setDisplayValue(value * progress)

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    frame = window.requestAnimationFrame(tick)

    return () => window.cancelAnimationFrame(frame)
  }, [value])

  if (suffix === 'x') {
    return <>{Math.round(displayValue)}x</>
  }

  return <>{Math.round(displayValue)}%</>
}

export default function StatsSection() {
  return (
    <Grid container spacing={3}>
      {stats.map((stat) => (
        <Grid key={stat.label} size={{ xs: 12, md: 4 }}>
          <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} style={{ height: '100%' }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Stack spacing={1.5}>
                  <Typography variant="h3" color="primary.main">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </Typography>
                  <Typography variant="h6">{stat.label}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stat.description}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  )
}
