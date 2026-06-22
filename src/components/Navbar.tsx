import { useEffect, useMemo, useState } from 'react'
import {
  alpha,
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import Lottie from 'lottie-react/build/index.es.js'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import AuthDialog from './AuthDialog'
import { AUTH_CHANGE_EVENT, authStorage, type AuthUser } from '../services/auth'
import homeAnimation from '../../Home.json'
import logoutAnimation from '../../logout.json'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Analyze Property', to: '/analyze' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const isActivePath = (pathname: string, target: string) => {
  if (target === '/') {
    return pathname === '/'
  }

  return pathname === target || pathname.startsWith(`${target}/`)
}

export default function Navbar() {
  const location = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authStorage.getUser())

  const activePath = useMemo(() => location.pathname, [location.pathname])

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

  const handleAuthSuccess = () => {
    setCurrentUser(authStorage.getUser())
    setAuthOpen(false)
    setDrawerOpen(false)
  }

  const handleSignOut = () => {
    authStorage.clearUser()
    setCurrentUser(null)
    setAuthOpen(false)
    setDrawerOpen(false)
  }

  return (
    <AppBar position="fixed" elevation={0}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 72, md: 84 }, gap: 2 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flex: 1 }}>
            <Button
              component={RouterLink}
              to="/"
              color="inherit"
              sx={{
                p: 0,
                minWidth: 0,
                textTransform: 'none',
                '&:hover': { backgroundColor: 'transparent' },
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Box sx={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden', bgcolor: '#EAF2FF' }}>
                  <Lottie animationData={homeAnimation} loop autoplay />
                </Box>
                <Box sx={{ textAlign: 'left' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
                    RealEstateAI
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Intelligent due diligence
                  </Typography>
                </Box>
              </Stack>
            </Button>

            <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 0.75, ml: 3 }}>
              {navItems.map((item) => {
                const active = isActivePath(activePath, item.to)

                return (
                  <Button
                    key={item.to}
                    component={RouterLink}
                    to={item.to}
                    color="inherit"
                    sx={{
                      px: 2,
                      py: 1,
                      borderRadius: 999,
                      backgroundColor: active ? alpha('#10B981', 0.1) : 'transparent',
                      color: active ? '#0F172A' : 'text.secondary',
                      fontWeight: active ? 700 : 600,
                      '&:hover': {
                        backgroundColor: active ? alpha('#10B981', 0.14) : alpha('#0F172A', 0.04),
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                )
              })}
            </Box>
          </Stack>

          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 1 }}>
            {currentUser ? (
              <>
                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ pr: 1 }}>
                  <Avatar sx={{ bgcolor: '#0F172A', width: 34, height: 34 }}>
                    {currentUser.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ textAlign: 'left' }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
                      {currentUser.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Signed in
                    </Typography>
                  </Box>
                </Stack>
                <IconButton
                  onClick={handleSignOut}
                  aria-label="Sign Out"
                  title="Sign Out"
                  sx={{
                    width: 48,
                    height: 48,
                    p: 0.6,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 999,
                    bgcolor: 'background.paper',
                    boxShadow: 'none',
                    '&:hover': { bgcolor: 'rgba(15,23,42,0.04)' },
                  }}
                >
                  <Box sx={{ width: 32, height: 32 }}>
                    <Lottie animationData={logoutAnimation} loop autoplay />
                  </Box>
                </IconButton>
              </>
            ) : (
              <Button
                variant="contained"
                onClick={() => setAuthOpen(true)}
                sx={{ px: 3, py: 1.25, borderRadius: 999, boxShadow: 'none' }}
              >
                Get Started
              </Button>
            )}
          </Box>

          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { xs: 'inline-flex', lg: 'none' }, color: 'primary.main' }}
            aria-label="Open navigation"
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 320, p: 3 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden', bgcolor: '#EAF2FF' }}>
                <Lottie animationData={homeAnimation} loop autoplay />
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  RealEstateAI
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Navigation
                </Typography>
              </Box>
            </Stack>

            <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation">
              <CloseRoundedIcon />
            </IconButton>
          </Stack>

          <List disablePadding>
            {navItems.map((item) => {
              const active = isActivePath(activePath, item.to)

              return (
                <ListItemButton
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  selected={active}
                  sx={{ borderRadius: 3, mb: 0.75 }}
                >
                  {item.label}
                </ListItemButton>
              )
            })}
          </List>

          <Stack spacing={1.5} sx={{ mt: 4 }}>
            {currentUser ? (
              <Stack spacing={1.25}>
                <Box sx={{ px: 2, py: 1.5, borderRadius: 3, bgcolor: 'rgba(15,23,42,0.04)' }}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {currentUser.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Signed in
                  </Typography>
                </Box>
                <IconButton
                  onClick={handleSignOut}
                  aria-label="Sign Out"
                  title="Sign Out"
                  sx={{
                    alignSelf: 'center',
                    width: 56,
                    height: 56,
                    p: 0.85,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 999,
                    bgcolor: 'background.paper',
                    boxShadow: 'none',
                    '&:hover': { bgcolor: 'rgba(15,23,42,0.04)' },
                  }}
                >
                  <Box sx={{ width: 36, height: 36 }}>
                    <Lottie animationData={logoutAnimation} loop autoplay />
                  </Box>
                </IconButton>
              </Stack>
            ) : (
              <Button
                variant="contained"
                fullWidth
                sx={{ py: 1.25, borderRadius: 999, boxShadow: 'none' }}
                onClick={() => {
                  setDrawerOpen(false)
                  setAuthOpen(true)
                }}
              >
                Get Started
              </Button>
            )}
          </Stack>
        </Box>
      </Drawer>

      <AuthDialog
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </AppBar>
  )
}
