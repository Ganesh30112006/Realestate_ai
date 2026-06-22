import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material'
import type { SyntheticEvent } from 'react'
import Lottie from 'lottie-react/build/index.es.js'
import { useForm } from 'react-hook-form'
import { authStorage, type AuthMode } from '../services/auth'
import homeAnimation from '../../Home.json'

type AuthValues = {
  name: string
  email: string
  password: string
}

interface AuthDialogProps {
  open: boolean
  onClose: () => void
  initialMode?: AuthMode
  onSuccess?: (userName: string) => void
}

export default function AuthDialog({ open, onClose, initialMode = 'login', onSuccess }: AuthDialogProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [submitted, setSubmitted] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<AuthValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  const closeDialog = () => {
    onClose()
    setSubmitted(false)
    setSuccessMessage('')
    setMode(initialMode)
    reset()
  }

  const handleModeChange = (_event: SyntheticEvent, nextMode: AuthMode) => {
    setMode(nextMode)
    setSubmitted(false)
    setSuccessMessage('')
    reset()
  }

  const onSubmit = async (values: AuthValues) => {
    await new Promise((resolve) => window.setTimeout(resolve, 650))
    setSubmitted(true)
    const userName = mode === 'signup' ? values.name.trim() || values.email.split('@')[0] : values.email.split('@')[0]
    const normalizedName = userName.charAt(0).toUpperCase() + userName.slice(1)

    authStorage.setUser({
      name: normalizedName,
      email: values.email.trim().toLowerCase(),
      mode,
    })

    setSuccessMessage(
      mode === 'login'
        ? `Welcome back, ${normalizedName}. Your dashboard is ready.`
        : `Account created for ${normalizedName}. You are signed in now.`,
    )

    onSuccess?.(normalizedName)
  }

  return (
    <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
      <DialogTitle sx={{ pb: 1.5 }}>
        <Stack spacing={0.75}>
          <Typography variant="h5">Get Started</Typography>
          <Typography variant="body2" color="text.secondary">
            Log in or create an account to begin analyzing properties instantly.
          </Typography>
        </Stack>
      </DialogTitle>
      <DialogContent sx={{ pt: 1 }}>
        <Box
          sx={{
            mb: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            p: 1.5,
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'rgba(16, 185, 129, 0.06)',
          }}
        >
          <Box sx={{ width: 42, height: 42, flexShrink: 0, borderRadius: '50%', overflow: 'hidden' }}>
            <Lottie animationData={homeAnimation} loop autoplay />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Tabs value={mode} onChange={handleModeChange} variant="fullWidth" sx={{ minHeight: 42 }}>
              <Tab value="login" label="Login" />
              <Tab value="signup" label="Sign Up" />
            </Tabs>
          </Box>
        </Box>

        <Stack component="form" spacing={2.25} onSubmit={handleSubmit(onSubmit)}>
          {mode === 'signup' ? (
            <TextField
              label="Full Name"
              fullWidth
              autoComplete="name"
              {...register('name', { required: mode === 'signup' })}
            />
          ) : null}
          <TextField label="Email" type="email" fullWidth autoComplete="email" {...register('email', { required: true })} />
          <TextField
            label="Password"
            type="password"
            fullWidth
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            {...register('password', { required: true, minLength: 8 })}
          />

          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
            {mode === 'login' ? 'Login' : 'Create Account'}
          </Button>

          {submitted ? (
            <Alert severity="success">
              {successMessage}
            </Alert>
          ) : null}

          <Divider />

          <Box>
            <Typography variant="body2" color="text.secondary">
              {mode === 'login'
                ? 'New here? Switch to Sign Up to create a workspace account.'
                : 'Already have an account? Switch to Login to continue.'}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}
