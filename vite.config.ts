import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works when published under any subpath
// (this project's CI deploys each branch to its own GitHub Pages subdirectory).
export default defineConfig({
  plugins: [react()],
  base: './',
})
