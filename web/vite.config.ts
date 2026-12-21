import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is published from the repository root (GitHub Pages: main / root),
// so `web/` holds the source app and the build writes index.html + assets/ one level up.
export default defineConfig({
  base: '/AquiraCraft-Homepage/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
  },
})
