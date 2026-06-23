import { alpha, Box, Container, Divider, Grid, IconButton, Link, Stack, Typography } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import XIcon from '@mui/icons-material/X'
import InstagramIcon from '@mui/icons-material/Instagram'
import FacebookIcon from '@mui/icons-material/Facebook'
import { Link as RouterLink } from 'react-router-dom'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Analyze Property', to: '/analyze' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const socialLinks = [
  { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/in/ganesh2006/' },
  { icon: <XIcon />, href: 'https://x.com' },
  { icon: <InstagramIcon />, href: 'https://www.instagram.com' },
  { icon: <FacebookIcon />, href: 'https://www.facebook.com' },
]

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 8, bgcolor: '#FFFFFF' }}>
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="h5" sx={{ mb: 1 }}>
              RealEstateAI
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 520 }}>
              Luxury-grade due diligence and growth prediction tools for buyers, investors, and property teams.
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {socialLinks.map((item) => (
                <IconButton
                  key={item.href}
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  sx={{ bgcolor: alpha('#0F172A', 0.04) }}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Navigation
            </Typography>
            <Stack spacing={1.25}>
              {footerLinks.map((item) => (
                <Link key={item.to} component={RouterLink} to={item.to} underline="hover" color="text.secondary">
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Contact
            </Typography>
            <Stack spacing={1.25} color="text.secondary">
              <Typography variant="body2">chowdaryganesh659@gmail.com</Typography>
              <Typography variant="body2">9666450197</Typography>
              <Typography variant="body2">Vijayawada, Andhra Pradesh</Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={1}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} RealEstateAI. All rights reserved.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Intelligent Property Due Diligence & Growth Prediction Platform
          </Typography>
        </Stack>
      </Container>
    </Box>
  )
}
