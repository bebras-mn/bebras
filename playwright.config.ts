import { defineConfig, devices } from "@playwright/test";

/*
 * Browser tests (e2e/). They run against the built site in out/, served by
 * Wrangler the way Cloudflare serves it, so run `npm run build` first:
 *
 *   npm run build && npm run test:e2e
 */

const port = 8790;
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx wrangler dev --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !ci,
    env: { WRANGLER_SEND_METRICS: "false" },
  },
});
