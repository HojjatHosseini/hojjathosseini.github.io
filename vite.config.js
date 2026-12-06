import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configured for root GitHub Pages deployment at https://ithenoa.github.io
// Override via VITE_BASE_PATH=/subpath/ if deploying to a project subpath repository.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
})
