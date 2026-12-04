import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base '/figma-to-react-landing-demo/' de deploy len GitHub Pages project site,
// giong mau emerald-bao-vinh (base '/emerald-bao-vinh/').
export default defineConfig({
  base: '/figma-to-react-landing-demo/',
  plugins: [react(), tailwindcss()],
})
