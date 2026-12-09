import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',   // GitHub Pages: BASE_PATH=/lakshmi-narayan-portfolio/
  server: { port: 5173 },
})
