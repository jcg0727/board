import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/boardList': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/vworld-api': {
        target: 'https://api.vworld.kr',  // vworld API 서버
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/vworld-api/, ''), // 프록시 경로 수정
      },
    },
  },
  plugins: [react(),tailwindcss()],
})
