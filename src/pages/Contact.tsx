import { useState } from 'react'
import { Alert, Box, Button, Container, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, Paper, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import XIcon from '@mui/icons-material/X'
import InstagramIcon from '@mui/icons-material/Instagram'
import FacebookIcon from '@mui/icons-material/Facebook'
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
import MailRoundedIcon from '@mui/icons-material/MailRounded'
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
import MapRoundedIcon from '@mui/icons-material/MapRounded'
import { sendContactMessage } from '../services/api'
import type { ContactFormValues } from '../types'

const socialLinks = [
  { icon: <LinkedInIcon />, href: 'https://www.linkedin.com' },
  { icon: <XIcon />, href: 'https://x.com' },
  { icon: <InstagramIcon />, href: 'https://www.instagram.com' },
  { icon: <FacebookIcon />, href: 'https://www.facebook.com' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    await sendContactMessage(values)
    setSubmitted(true)
    setDialogOpen(true)
    reset()
  }

  return (
    <Box>
      <Container maxWidth="xl">
        <Stack spacing={4}>
          <Box>
            <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
              Contact
            </Typography>
            <Typography variant="h2" sx={{ mt: 1 }}>
              Talk to the RealEstateAI team
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760, mt: 1.5 }}>
              Reach out for product questions, partnership discussions, or enterprise implementation details.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Paper sx={{ p: { xs: 3, md: 4 } }}>
                <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                  <Stack spacing={3}>
                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          label="Name"
                          fullWidth
                          error={Boolean(errors.name)}
                          helperText={errors.name?.message ?? 'Your full name.'}
                          {...register('name', { required: 'Name is required' })}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          label="Email"
                          type="email"
                          fullWidth
                          error={Boolean(errors.email)}
                          helperText={errors.email?.message ?? 'We will reply to this address.'}
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: 'Enter a valid email address',
                            },
                          })}
                        />
                      </Grid>
                    </Grid>

                    <TextField
                      label="Message"
                      fullWidth
                      multiline
                      minRows={6}
                      error={Boolean(errors.message)}
                      helperText={errors.message?.message ?? 'Tell us what you need.'}
                      {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'Please add a little more detail.' } })}
                    />

                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'stretch', sm: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        We respond within one business day.
                      </Typography>
                      <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </Stack>
                  </Stack>
                </Box>
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, lg: 5 }}>
              <Stack spacing={3}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Company Information
                  </Typography>
                  <Stack spacing={1.5} color="text.secondary">
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <LocationOnRoundedIcon fontSize="small" />
                      <Typography variant="body2">100 Market Street, New York, NY</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <MailRoundedIcon fontSize="small" />
                      <Typography variant="body2">hello@realestateai.com</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <PhoneRoundedIcon fontSize="small" />
                      <Typography variant="body2">+1 (212) 555-0188</Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ mt: 2.5 }}>
                    {socialLinks.map((item) => (
                      <IconButton key={item.href} component="a" href={item.href} target="_blank" rel="noreferrer" sx={{ bgcolor: 'rgba(15,23,42,0.04)' }}>
                        {item.icon}
                      </IconButton>
                    ))}
                  </Stack>
                </Paper>

                <Paper sx={{ p: 3 }}>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <MapRoundedIcon color="success" />
                      <Typography variant="h6">Google Maps Placeholder</Typography>
                    </Stack>
                    <Box
                      sx={{
                        minHeight: 260,
                        borderRadius: 4,
                        border: '1px solid rgba(15,23,42,0.08)',
                        background:
                          'linear-gradient(135deg, rgba(15,23,42,0.03) 25%, transparent 25%), linear-gradient(225deg, rgba(15,23,42,0.03) 25%, transparent 25%), linear-gradient(45deg, rgba(15,23,42,0.03) 25%, transparent 25%), linear-gradient(315deg, rgba(15,23,42,0.03) 25%, #FFFFFF 25%)',
                        backgroundSize: '32px 32px',
                        backgroundPosition: '0 0, 0 16px, 16px -16px, -16px 0px',
                        display: 'grid',
                        placeItems: 'center',
                        textAlign: 'center',
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Map embed placeholder for office location and regional coverage.
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Stack>
            </Grid>
          </Grid>

          {submitted ? <Alert severity="success">Your message was sent successfully.</Alert> : null}
        </Stack>
      </Container>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Message received</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Thank you for reaching out. The RealEstateAI team will review your request and respond shortly.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
