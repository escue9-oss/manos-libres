import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/manos-libres-pwa/', // Cambia esto al nombre de tu repo en GitHub
  build: {
    outDir: 'docs'
  }
})