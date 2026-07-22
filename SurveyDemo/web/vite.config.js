import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Прокси /api на локальный ASP.NET Core (порт из launchSettings — 5112).
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5112',
    },
  },
})
