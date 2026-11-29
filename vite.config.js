import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/auga_team/',
  plugins: [vue(), tailwindcss()],
  server: { host: '0.0.0.0', allowedHosts: true },
  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: { output: { manualChunks: { three: ['three'], animation: ['gsap'] } } }
  }
})
