import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

/**
 * Content security policy: the browser runs and loads only this site's own files. Set in the page because GitHub
 * Pages cannot send headers, and only in the built site, since the development server needs inline scripts.
 */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'none'"
const securityPolicy: Plugin = {
  name: 'security-policy',
  apply: 'build',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
}

export default defineConfig({
  // Relative addresses, so the site works at any address, including name.github.io/astronomy/
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    securityPolicy,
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
  build: { sourcemap: false, chunkSizeWarningLimit: 1100 },
})
