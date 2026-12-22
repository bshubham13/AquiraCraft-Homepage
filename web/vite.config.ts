import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is published from a GitHub Pages project sub-path, so `base` keeps
// every asset path under that sub-path. The build lands in web/dist, which the
// GitHub Actions workflow uploads as the Pages artifact.
export default defineConfig({
  base: '/AquiraCraft-Homepage/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
  },
})
