import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// vite.config.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
server: {
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:8000', // Laravel default port
      changeOrigin: true,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      }
    }
  }
}
})