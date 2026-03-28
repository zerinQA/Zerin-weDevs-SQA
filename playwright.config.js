const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    baseURL: 'http://ratul.staging.dokandev.com/',
    headless: false
  }
});