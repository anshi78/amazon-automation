const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  fullyParallel: true,
  workers: 2,
  timeout: 90000,

  use: {
    browserName: 'chromium',

    connectOptions: {
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
        browserName: 'pw-chromium',
        browserVersion: 'latest',
        'LT:Options': {
          platform: 'Windows 11',
          build: 'Amazon Automation',
          name: 'Parallel Execution',

          user: "anshikarastogi058",
          accessKey: "LT_k73N03fVFczqvVrp6tMMa9zsXmVqoaZ9fUVR33xoPs1rkly",

          network: true,
          video: true,
          console: true,
        }
      }))}`
    }
  }
});