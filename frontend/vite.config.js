import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/product': 'http://localhost:3000',
      '/auto-suggestion': 'http://localhost:3000',
      '/search': 'http://localhost:3000'
    }
  }
})
