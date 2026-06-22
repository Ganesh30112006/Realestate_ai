import { alpha, Avatar, Box, Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material'
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
import BedRoundedIcon from '@mui/icons-material/BedRounded'
import BathtubRoundedIcon from '@mui/icons-material/BathtubRounded'
import SquareFootRoundedIcon from '@mui/icons-material/SquareFootRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import type { FeaturedProperty } from '../types'

interface PropertyCardProps {
  property: FeaturedProperty
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card sx={{ height: '100%', overflow: 'hidden' }}>
      <CardMedia component="img" height="240" image={property.image} alt={property.name} />
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
            <Box>
              <Typography variant="h6">{property.name}</Typography>
              <Stack direction="row" spacing={0.75} alignItems="center" color="text.secondary" sx={{ mt: 0.5 }}>
                <LocationOnRoundedIcon fontSize="small" />
                <Typography variant="body2">{property.location}</Typography>
              </Stack>
            </Box>
            <Chip label={property.status} color="success" variant="outlined" />
          </Stack>

          <Typography variant="h4" color="primary.main">
            {property.price}
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip icon={<ShieldRoundedIcon />} label={`${property.healthScore}/100 Health`} />
            <Chip icon={<TrendingUpRoundedIcon />} label={`${property.appreciationScore}% Growth`} />
          </Stack>

          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <Stack direction="row" spacing={0.75} alignItems="center" color="text.secondary">
              <Avatar sx={{ width: 28, height: 28, bgcolor: alpha('#0F172A', 0.05), color: '#0F172A' }}>
                <BedRoundedIcon fontSize="small" />
              </Avatar>
              <Typography variant="body2">{property.beds} beds</Typography>
            </Stack>
            <Stack direction="row" spacing={0.75} alignItems="center" color="text.secondary">
              <Avatar sx={{ width: 28, height: 28, bgcolor: alpha('#0F172A', 0.05), color: '#0F172A' }}>
                <BathtubRoundedIcon fontSize="small" />
              </Avatar>
              <Typography variant="body2">{property.baths} baths</Typography>
            </Stack>
            <Stack direction="row" spacing={0.75} alignItems="center" color="text.secondary">
              <Avatar sx={{ width: 28, height: 28, bgcolor: alpha('#0F172A', 0.05), color: '#0F172A' }}>
                <SquareFootRoundedIcon fontSize="small" />
              </Avatar>
              <Typography variant="body2">{property.area}</Typography>
            </Stack>
          </Stack>

          <Button variant="outlined" fullWidth>
            View Analysis
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}
