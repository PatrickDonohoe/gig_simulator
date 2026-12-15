import { defineConfig, configDefaults } from 'vitest/config';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import sonda from 'sonda/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    sonda({ open: false }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    svgr(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Setlist Builder',
        short_name: 'Setlist',
        description: 'Add songs, plan setlists, and simulate gigs.',
        id: '/',
        start_url: '/',
        display: 'standalone',
        theme_color: '#0d0630',
        background_color: '#eef3f6',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        screenshots: [
          {
            src: '/screenshots/desktop-setlist.png',
            sizes: '2560x1440',
            type: 'image/png',
            form_factor: 'wide',
            label: 'Building a setlist on desktop',
          },
          {
            src: '/screenshots/desktop-perform.png',
            sizes: '2560x1440',
            type: 'image/png',
            form_factor: 'wide',
            label: 'Performance view on desktop',
          },
          {
            src: '/screenshots/mobile-setlist.png',
            sizes: '1500x2668',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'Building a setlist on mobile',
          },
          {
            src: '/screenshots/mobile-perform.png',
            sizes: '1500x2668',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'Performance view on mobile',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        globIgnores: ['screenshots/**'],
      },
    }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts', 'vitest-localstorage-mock'],
    exclude: [...configDefaults.exclude, 'src/**/*.cy.{ts,tsx}'],
  },
  optimizeDeps: {
    include: ['react-dom/client', 'react', 'react-dom'],
    rolldownOptions: {
      output: {
        minify: false,
      },
    },
  },
  build: {
    sourcemap: true,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
