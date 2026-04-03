import { defineConfig } from 'vitest/config'
import { config } from 'dotenv'

export default defineConfig({
  test: {
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 30000,
  },
})
