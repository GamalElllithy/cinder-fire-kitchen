import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages serves the repo from a subfolder: /cinder-fire-kitchen/
  base: '/cinder-fire-kitchen/',
  plugins: [react(), tailwindcss()],
  build: { target: 'es2020', cssCodeSplit: true },
})
