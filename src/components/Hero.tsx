import { alpha, Box, Button, Chip, Paper, Stack, Typography } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded'
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import AuthDialog from './AuthDialog'
import { AUTH_CHANGE_EVENT, authStorage, type AuthUser } from '../services/auth'

const heroImage =
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80'

export default function Hero() {
  const [authOpen, setAuthOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authStorage.getUser())
  const navigate = useNavigate()

  useEffect(() => {
    const syncAuthState = () => {
      setCurrentUser(authStorage.getUser())
    }

    window.addEventListener(AUTH_CHANGE_EVENT, syncAuthState)
    window.addEventListener('storage', syncAuthState)

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuthState)
      window.removeEventListener('storage', syncAuthState)
    }
  }, [])

  const userInitial = useMemo(() => currentUser?.name?.charAt(0) ?? 'R', [currentUser])

  const handleAuthSuccess = () => {
    setAuthOpen(false)
    navigate('/dashboard')
  }

  return (
    <>
      <Paper
        sx={{
          p: { xs: 3, md: 4 },
          borderRadius: 6,
          overflow: 'hidden',
          background:
            'radial-gradient(circle at top left, rgba(16,185,129,0.08), transparent 36%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.02fr 0.98fr' },
            gap: { xs: 4, lg: 6 },
            alignItems: 'center',
          }}
        >
          <Stack spacing={3}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip icon={<AutoAwesomeRoundedIcon />} label="AI-powered diligence" color="success" variant="outlined" />
              <Chip icon={<SecurityRoundedIcon />} label="Fraud-aware workflow" variant="outlined" />
              <Chip icon={<TrendingUpRoundedIcon />} label="Growth forecasting" variant="outlined" />
            </Stack>

            <Box>
              <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
                RealEstateAI
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  mt: 1,
                  mb: 2,
                  fontSize: { xs: '2.6rem', sm: '3.6rem', lg: '4.6rem' },
                  maxWidth: 760,
                }}
              >
                Make Smarter Property Investments with AI
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 700 }}>
                Verify documents, detect fraud, estimate market value and predict future appreciation using Artificial Intelligence.
              </Typography>
            </Box>

            {currentUser ? (
              <Paper
                sx={{
                  p: 2.5,
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'rgba(16,185,129,0.06)',
                  maxWidth: 520,
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 46, height: 46, borderRadius: '50%', bgcolor: '#0F172A', display: 'grid', placeItems: 'center' }}>
                    <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700 }}>
                      {userInitial}
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 700, letterSpacing: 1.5 }}>
                      Signed in
                    </Typography>
                    <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
                      Welcome back, {currentUser.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Your property workspace is ready. Open the dashboard to continue.
                    </Typography>
                  </Box>
                  <HomeWorkRoundedIcon color="success" />
                </Stack>
              </Paper>
            ) : (
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained" size="large" onClick={() => setAuthOpen(true)}>
                  Get Started
                </Button>
                <Button
                  component={RouterLink}
                  to="/analyze"
                  variant="outlined"
                  endIcon={<ArrowForwardRoundedIcon />}
                  size="large"
                >
                  Analyze Property
                </Button>
                <Button component={RouterLink} to="/dashboard" variant="text" size="large">
                  View Dashboard
                </Button>
              </Stack>
            )}

            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              <Box sx={{ px: 2, py: 1.25, borderRadius: 999, bgcolor: alpha('#0F172A', 0.04) }}>
                <Typography variant="caption" color="text.secondary">
                  Document confidence
                </Typography>
                <Typography variant="h6">98.4%</Typography>
              </Box>
              <Box sx={{ px: 2, py: 1.25, borderRadius: 999, bgcolor: alpha('#10B981', 0.08) }}>
                <Typography variant="caption" color="text.secondary">
                  Fraud signal coverage
                </Typography>
                <Typography variant="h6">Low risk</Typography>
              </Box>
            </Stack>
          </Stack>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
          >
            <Paper
              sx={{
                overflow: 'hidden',
                borderRadius: 5,
                position: 'relative',
                minHeight: { xs: 320, sm: 420 },
                bgcolor: '#F8FAFC',
              }}
            >
              <Box
                component="img"
                src={heroImage}
                alt="Premium residential property"
                sx={{ width: '100%', height: { xs: 320, sm: 420 }, objectFit: 'cover' }}
              />

              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.25) 100%)',
                }}
              />

              <Box sx={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
                <Stack spacing={2}>
                  <Paper sx={{ p: 2.5, maxWidth: 360, bgcolor: alpha('#FFFFFF', 0.96) }}>
                    <Typography variant="overline" color="success.main" sx={{ letterSpacing: 2, fontWeight: 700 }}>
                      Live due diligence
                    </Typography>
                    <Typography variant="h5" sx={{ mt: 0.5 }}>
                      Verified documents, market fit, and growth outlook in one panel.
                    </Typography>
                  </Paper>

                  <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                    <Paper sx={{ px: 2, py: 1.5, borderRadius: 999, bgcolor: alpha('#FFFFFF', 0.92) }}>
                      <Typography variant="caption" color="text.secondary">
                        Asset score
                      </Typography>
                      <Typography variant="h6">92/100</Typography>
                    </Paper>
                    <Paper sx={{ px: 2, py: 1.5, borderRadius: 999, bgcolor: alpha('#FFFFFF', 0.92) }}>
                      <Typography variant="caption" color="text.secondary">
                        Appreciation forecast
                      </Typography>
                      <Typography variant="h6">18.4%</Typography>
                    </Paper>
                  </Stack>
                </Stack>
              </Box>
            </Paper>
          </motion.div>
        </Box>

      </Paper>
      <AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} onSuccess={handleAuthSuccess} />
    </>
  )
}
