import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4322";

export default defineConfig({
  testDir: "./tests",
  projects: [
    { name: "desktop-chromium", use: devices["Desktop Chrome"] },
    { name: "ipad-webkit", use: devices["iPad Pro 11 landscape"] },
  ],
  use: { baseURL },
  webServer: {
    command: "pnpm build && pnpm preview --host 127.0.0.1 --port 4322",
    url: baseURL,
  },
});
