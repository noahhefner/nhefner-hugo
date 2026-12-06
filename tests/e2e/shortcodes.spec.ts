import { test, expect } from "@playwright/test";

test.describe("shortcodes", () => {
  test("renders every alert type and falls back for unknown types", async ({ page }) => {
    await page.goto("/articles/demo-shortcodes/");

    for (const type of ["note", "tip", "important", "warning", "caution"]) {
      await expect(page.locator(`.alert.alert--${type}`).first()).toBeVisible();
    }

    await expect(page.locator(".alert")).toHaveCount(6);
    await expect(page.locator(".alert--note .alert__title").last()).toHaveText("Note");
    await expect(page.locator(".alert--important .alert__title")).toHaveText("Read this first");
    await expect(page.locator(".alert__body").first()).toContainText(/\S/);
  });

  test("renders image width, alignment, border, and caption variants", async ({ page }) => {
    await page.goto("/articles/demo-shortcodes/");

    await expect(page.locator("figure.image")).toHaveCount(4);
    await expect(page.locator("figure.image--full")).toHaveCount(2);
    await expect(page.locator("figure.image--left")).toHaveCount(1);
    await expect(page.locator("figure.image--right")).toHaveCount(1);
    await expect(page.locator("figure.image--bordered")).toHaveCount(2);
    await expect(page.locator("figcaption.image__caption").first()).toContainText(/\S/);

    const leftImage = page.locator("figure.image--left img");
    await expect(leftImage).toHaveAttribute("width", "360");
    await expect(leftImage).toHaveAttribute("srcset", /\d+w/);
  });

  test("clamps the article measure to the configured content width", async ({ page }) => {
    await page.goto("/articles/getting-started/");

    const { bodyWidth, viewportWidth, contentWidth } = await page.evaluate(() => {
      const body = document.querySelector(".article__body");
      return {
        bodyWidth: body ? body.getBoundingClientRect().width : 0,
        viewportWidth: document.documentElement.clientWidth,
        contentWidth: getComputedStyle(document.documentElement)
          .getPropertyValue("--content-width")
          .trim(),
      };
    });

    expect(contentWidth).toBe("72ch");
    expect(bodyWidth).toBeGreaterThan(0);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
  });
});
