import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://6810779s.github.io/outsource-portfolio/
export default defineConfig({
  base: '/outsource-portfolio/',
  plugins: [react()],
  build: {
    // keep hashed build output apart from the hand-made images in public/assets
    assetsDir: 'static',
  },
})
