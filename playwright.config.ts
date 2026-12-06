import { defineConfig, devices } from "@playwright/test";

const mainURL = "http://127.0.0.1:1313";
const emptyProfileURL = "http://127.0.0.1:1314";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    baseURL: mainURL,
    trace: "on-first-retry",
  },
  webServer: [
    {
      command:
        "hugo server --source exampleSite --bind 127.0.0.1 --port 1313 --disableFastRender --renderToMemory",
      url: mainURL,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command:
        "hugo server --source exampleSite --bind 127.0.0.1 --port 1314 --disableFastRender --renderToMemory --config hugo.toml,../tests/fixtures/empty-profile.toml",
      url: emptyProfileURL,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
