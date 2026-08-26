import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works when deployed under any
// GitHub Pages subpath (e.g. /<repo>/<branch>/) without a rebuild.
export default defineConfig({
  base: './',
  plugins: [react()],
});
