import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': '/src',
      '@assets': '/src/assets',
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', '@tanstack/react-query'],
  },
  server: {
    proxy: {
      // proxy /api to Spring Boot when running locally
      '/api': 'http://localhost:8080',
    },
  },
})
