import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),

    // PWA: gera o manifest (dados para instalar o app) e o service worker
    // (guarda os arquivos do site para abrir mais rápido e funcionar offline).
    VitePWA({
      registerType: 'autoUpdate', // quando sai versão nova, atualiza sozinho
      includeAssets: ['favicon-forja-3d.png', 'brand-mark.svg', 'brand-wordmark.svg'],
      manifest: {
        name: 'FORJA — Roupas de treino',
        short_name: 'FORJA',
        description: 'Roupas de treino para quem leva o próximo treino a sério.',
        lang: 'pt-BR',
        start_url: '/',
        display: 'standalone', // abre em janela própria, sem a barra do navegador
        theme_color: '#0d1012',
        background_color: '#0d1012',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
