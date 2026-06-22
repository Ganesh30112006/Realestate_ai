import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export default function NotFound() {
  return (
    <Box>
      <Container maxWidth="lg">
        <Stack spacing={3} alignItems="flex-start" sx={{ py: { xs: 8, md: 12 } }}>
          <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
            404
          </Typography>
          <Typography variant="h2">The page you requested could not be found.</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640 }}>
            The route may have changed, or the address may be incorrect. Return to the main experience to continue exploring the platform.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={RouterLink} to="/" variant="contained">
              Go Home
            </Button>
            <Button component={RouterLink} to="/dashboard" variant="outlined">
              View Dashboard
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
