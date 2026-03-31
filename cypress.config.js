const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    // baseUrl:'https://jsonplaceholder.typicode.com',
    baseUrl: 'https://jsonplaceholder.typicode.com',
    screenshotOnRunFailure:false,
    video:false
  },
});
