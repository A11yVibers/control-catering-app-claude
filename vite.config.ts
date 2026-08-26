import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works from any subpath (GitHub Pages
// publishes builds under nested version folders).
export default defineConfig({
  base: './',
  plugins: [react()],
})
