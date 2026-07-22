import { defineConfig } from '@playwright/test'

// E2E против уже запущенного приложения (Vite на 5173 + API на 5112).
// Используем системный Chrome (channel), т.к. загрузка Chromium заблокирована корпоративным SSL.
export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  expect: { timeout: 7000 },
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:5173',
    channel: 'chrome',
    headless: true,
    trace: 'off',
  },
})
