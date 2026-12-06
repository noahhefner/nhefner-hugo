import { test, expect } from "@playwright/test";

test.describe("accessibility", () => {
  test("provides a working skip link", async ({ page }) => {
    await page.goto("/");

    const skipLink = page.locator(".skip-link");
    await skipLink.focus();
    await expect(skipLink).toBeFocused();

    const box = await skipLink.boundingBox();
    expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
    expect(box?.y ?? -1).toBeGreaterThanOrEqual(0);
    await expect(skipLink).toHaveAttribute("href", "#main");
    await expect(page.locator("#main")).toHaveCount(1);
  });

  test("uses one h1, labelled navigation, and alt text on every image", async ({ page }) => {
    const pages = ["/", "/articles/", "/articles/getting-started/", "/articles/demo-shortcodes/"];

    for (const url of pages) {
      await page.goto(url);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("nav[aria-label]").first()).toBeVisible();
      await expect
        .poll(() =>
          page
            .locator("img")
            .evaluateAll((images) => images.every((img) => img.hasAttribute("alt"))),
        )
        .toBe(true);
    }
  });
});
