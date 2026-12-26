import { defineConfig, devices } from '@playwright/test'

const url = 'http://localhost:4173'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  use: { baseURL: url },
  projects: [
    // The two sizes the approved design was drawn at.
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: [
    {
      // Always tests a fresh build, the same files that would go live.
      command: 'npm run build && npm run preview -- --port 4173 --strictPort',
      url,
    },
    {
      // tests/layout.spec.js checks that the site looks the same while working on it. Yours can stay open.
      command: 'npm run dev -- --port 4174 --strictPort --bypass-lock',
      url: 'http://localhost:4174',
    },
  ],
})
