import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Test directory
  testDir: './tests',

  // Match test files
  testMatch: ['**/*.spec.ts'],

  // Ignore specific files
  testIgnore: ['**/demo/**'],

  // Global timeout per test
  timeout: 60 * 1000,

  // Timeout for expect()
  expect: {
    timeout: 10000,
  },

  // Run tests in parallel
  fullyParallel: true,

  // Number of retries
  retries: process.env.CI ? 2 : 0,

  // Number of workers
  workers: process.env.CI ? 2 : undefined,

  // Fail after N failures
  maxFailures: process.env.CI ? 10 : undefined,

  // Forbid accidental .only() in CI
  forbidOnly: !!process.env.CI,

  // Global setup and teardown
  globalSetup: require.resolve('./global-setup'),
  globalTeardown: require.resolve('./global-teardown'),

  // Reporter configuration
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['json', { outputFile: 'reports/results.json' }],
    ['junit', { outputFile: 'reports/results.xml' }]
    // ['allure-playwright']
  ],

  // Shared configuration
  use: {

    // Base URL
    baseURL: 'https://example.com',

    // Browser mode
    headless: true,

    // Slow down execution (ms)
    launchOptions: {
      slowMo: 0,
      args: [
        '--start-maximized'
      ]
    },

    // Browser window size
    viewport: {
      width: 1920,
      height: 1080
    },

    // Ignore HTTPS errors
    ignoreHTTPSErrors: true,

    // Authentication
    httpCredentials: {
      username: '',
      password: ''
    },

    // Locale
    locale: 'en-US',

    // Timezone
    timezoneId: 'Asia/Kolkata',

    // Geolocation
    geolocation: {
      latitude: 17.3850,
      longitude: 78.4867
    },

    permissions: ['geolocation'],

    // Browser language
    extraHTTPHeaders: {
      Accept: 'application/json'
    },

    // Trace
    trace: 'on-first-retry',

    // Screenshot
    screenshot: 'only-on-failure',

    // Video
    video: 'retain-on-failure',

    // HAR
    recordHar: {
      path: 'artifacts/network.har'
    },

    // Record video location
    recordVideo: {
      dir: 'artifacts/videos'
    },

    // Browser context storage
    storageState: 'storageState.json',

    // Action timeout
    actionTimeout: 10000,

    // Navigation timeout
    navigationTimeout: 30000,

    // Accept downloads
    acceptDownloads: true,

    // Offline testing
    offline: false,

    // JavaScript enabled
    javaScriptEnabled: true,

    // Color scheme
    colorScheme: 'light',

    // User Agent
    userAgent: 'QA Automation',

    // Device scale
    deviceScaleFactor: 1,

    // Touch support
    hasTouch: false,

    // Mobile mode
    isMobile: false,
  },

  // Browser projects
  projects: [

    {
      name: 'Chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    },

    {
      name: 'Firefox',
      use: {
        ...devices['Desktop Firefox']
      }
    },

    {
      name: 'WebKit',
      use: {
        ...devices['Desktop Safari']
      }
    },

    {
      name: 'Microsoft Edge',
      use: {
        channel: 'msedge'
      }
    },

    {
      name: 'Google Chrome',
      use: {
        channel: 'chrome'
      }
    },

    {
      name: 'Pixel 7',
      use: {
        ...devices['Pixel 7']
      }
    },

    {
      name: 'iPhone 14',
      use: {
        ...devices['iPhone 14']
      }
    }
  ],

  // Output directory
  outputDir: 'test-results',

  // Folder for snapshots
  snapshotDir: '__snapshots__',

  // Metadata
  metadata: {
    project: 'Playwright Automation',
    environment: process.env.ENV || 'QA'
  },

  // Web server (optional)
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120000
  }
});