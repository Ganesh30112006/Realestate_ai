import type { ReactNode } from 'react'
import { alpha, Avatar, Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'

interface FeatureCardProps {
  title: string
  description: string
  icon: ReactNode
  accent?: string
  badge?: string
}

export default function FeatureCard({ title, description, icon, accent = '#0F172A', badge }: FeatureCardProps) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }} style={{ height: '100%' }}>
      <Card
        sx={{
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          borderTop: `3px solid ${accent}`,
        }}
      >
        <CardContent sx={{ p: 3, height: '100%' }}>
          <Stack spacing={2} sx={{ height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
              <Avatar sx={{ bgcolor: alpha(accent, 0.1), color: accent, width: 56, height: 56 }}>
                {icon}
              </Avatar>
              {badge ? <Chip label={badge} size="small" sx={{ bgcolor: alpha(accent, 0.08), color: accent }} /> : null}
            </Stack>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  )
}
