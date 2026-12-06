import { test, expect } from "@playwright/test";

test.describe("responsive layout", () => {
  for (const width of [375, 768, 1280]) {
    test(`does not scroll horizontally at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/articles/demo-shortcodes/");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test("stacks floated images below the mobile breakpoint", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto("/articles/demo-shortcodes/");

    const float = await page
      .locator("figure.image--left")
      .evaluate((element) => getComputedStyle(element).float);
    expect(float).toBe("none");
  });
});
