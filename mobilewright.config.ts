import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: './tests',
  platform: 'android',

  bundleId: 'com.saucelabs.mydemoapp.android',
  deviceId: 'Pixel_8',
  

  workers: 1,
  timeout: 180_000,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', 
      environmentInfo: {Platform: 'Android', 
      Application: 'Sauce Labs Demo'} }],
  ],
});