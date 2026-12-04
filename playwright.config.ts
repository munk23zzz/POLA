import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:15287",
    headless: true,
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args: ["--no-sandbox"],
    },
  },
  webServer: {
    command: "node_modules/.bin/vite --host 127.0.0.1 --port 15287 --strictPort",
    url: "http://127.0.0.1:15287",
    reuseExistingServer: false,
  },
  reporter: "list",
  workers: 1,
});
