import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages el sitio vive en /Portafolio/
export default defineConfig({
  base: '/Portafolio/',
  plugins: [react()],
})
