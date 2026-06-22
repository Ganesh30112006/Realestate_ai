import { Suspense, lazy } from 'react'
import { Box, CircularProgress, Stack, Typography } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

const Home = lazy(() => import('../pages/Home'))
const Features = lazy(() => import('../pages/Features'))
const Dashboard = lazy(() => import('../pages/Dashboard'))
const Analysis = lazy(() => import('../pages/Analysis'))
const About = lazy(() => import('../pages/About'))
const Contact = lazy(() => import('../pages/Contact'))
const NotFound = lazy(() => import('../pages/NotFound'))

function RouteFallback() {
  return (
    <Stack spacing={2} alignItems="center" sx={{ py: 10 }}>
      <CircularProgress color="success" />
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h6">Loading experience</Typography>
        <Typography variant="body2" color="text.secondary">
          Preparing the next view.
        </Typography>
      </Box>
    </Stack>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="features" element={<Features />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="analyze" element={<Analysis />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
