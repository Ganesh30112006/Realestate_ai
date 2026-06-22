import { Box } from '@mui/material'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageTransition from '../components/PageTransition'

export default function MainLayout() {
  const location = useLocation()

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Navbar />

      <Box component="main" sx={{ flex: 1, pt: { xs: 11, md: 13 }, pb: { xs: 6, md: 8 } }}>
        <PageTransition pageKey={location.pathname}>
          <Outlet />
        </PageTransition>
      </Box>

      <Footer />
    </Box>
  )
}
