import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Relative addresses, so the site works at any address, including name.github.io/astronomy/
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    // Installable app that works offline: every file is cached on first visit.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'tasc-logo.png'],
      manifest: {
        name: 'Thanjavur Astronomy and Science Club - TASC',
        short_name: 'TASC',
        description: 'Interactive astronomy lessons for school and college students.',
        theme_color: '#05060f',
        background_color: '#05060f',
        display: 'standalone',
        orientation: 'any',
        start_url: './',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,ico,woff2,ttf}'],
        // The 3D Solar System chunk is ~1 MB; allow it to be cached too.
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
    }),
  ],
  // The 3D Solar System (three.js) is its own lazy-loaded chunk of ~1 MB.
  build: { chunkSizeWarningLimit: 1100 },
})
