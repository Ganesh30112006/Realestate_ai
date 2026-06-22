import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return undefined
          }

          if (id.includes('@mui') || id.includes('@emotion')) {
            return 'mui-vendor'
          }

          if (id.includes('react-router-dom')) {
            return 'router-vendor'
          }

          if (id.includes('framer-motion')) {
            return 'motion-vendor'
          }

          if (id.includes('recharts')) {
            return 'charts-vendor'
          }

          if (id.includes('react-hook-form')) {
            return 'form-vendor'
          }

          if (id.includes('axios')) {
            return 'http-vendor'
          }

          if (id.includes('react') || id.includes('react-dom')) {
            return 'react-vendor'
          }

          return 'vendor'
        },
      },
    },
  },
})
