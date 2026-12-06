import { test, expect } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("renders article content in dark mode", async ({ page }) => {
    await page.goto("/articles/getting-started/");

    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("h1.article__title")).toHaveText(
      "Getting Started with Cascadia Notes",
    );
    await expect(page.locator(".article__body")).toContainText("readable");
  });
});
