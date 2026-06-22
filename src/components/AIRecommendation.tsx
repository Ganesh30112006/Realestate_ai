import { alpha, Box, Chip, List, ListItem, ListItemIcon, ListItemText, Paper, Stack, Typography } from '@mui/material'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import type { RecommendationCard } from '../types'

interface AIRecommendationProps {
  recommendation: RecommendationCard
}

export default function AIRecommendation({ recommendation }: AIRecommendationProps) {
  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Stack spacing={2}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box sx={{ p: 1.25, borderRadius: 2, bgcolor: alpha('#10B981', 0.1), color: '#10B981' }}>
            <AutoAwesomeRoundedIcon />
          </Box>
          <Box>
            <Typography variant="h6">{recommendation.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {recommendation.confidence}
            </Typography>
          </Box>
        </Stack>

        <Chip label={recommendation.level} color="success" variant="outlined" sx={{ alignSelf: 'flex-start' }} />

        <Typography variant="body2" color="text.secondary">
          {recommendation.summary}
        </Typography>

        <List disablePadding>
          {recommendation.bullets.map((bullet) => (
            <ListItem key={bullet} disableGutters sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <CheckCircleRoundedIcon color="success" fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={bullet} primaryTypographyProps={{ variant: 'body2' }} />
            </ListItem>
          ))}
        </List>
      </Stack>
    </Paper>
  )
}
