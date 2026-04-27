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

          user: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,   

          network: true,
          video: true,
          console: true,
        }
      }))}`
    }
  }
});