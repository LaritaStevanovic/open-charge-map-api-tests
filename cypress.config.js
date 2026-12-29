require("dotenv").config();

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://api.openchargemap.io/v3/",
  },

  env: {
    apiKey: process.env.OCM_API_KEY,
  },
});