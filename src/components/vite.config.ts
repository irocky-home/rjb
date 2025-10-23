import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      filename: 'dist/stats.html',
    }),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true, // Enable PWA in development
      },
      manifest: {
        name: 'RJB TRANZ - Admin CRM System',
        short_name: 'RJB TRANZ',
        description: 'Professional money exchange and remittance CRM system',
        theme_color: '#20A4F3',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'https://i.ibb.co/6LY7bxR/rjb-logo.jpg',
            sizes: '192x192',
            type: 'image/jpeg',
          },
          {
            src: 'https://i.ibb.co/6LY7bxR/rjb-logo.jpg',
            sizes: '512x512',
            type: 'image/jpeg',
          },
        ],
      },
    }),
  ],
});
