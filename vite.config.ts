import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// base './' — чтобы билд работал и на GitHub Pages, и при открытии file:// с диска
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Подготовка к ВИ «Экономика и управление»',
        short_name: 'Экономика и управление',
        description:
          'Тренажёр для подготовки к вступительному испытанию в магистратуру РЭУ им. Г.В. Плеханова: 29 тем, тесты, симулятор экзамена',
        lang: 'ru',
        start_url: './',
        scope: './',
        display: 'standalone',
        theme_color: '#1a3a6b',
        background_color: '#ffffff',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
  server: {
    port: 5173,
    host: true,
  },
});
