const { defineConfig } = require("@playwright/test");

const baseURL = "http://127.0.0.1:3100";

module.exports = defineConfig({
  testDir: "./tests",
  webServer: { command: "npm run start -- -H 127.0.0.1 -p 3100", url: baseURL },
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
