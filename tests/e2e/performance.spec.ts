import { test, expect } from "@playwright/test";

test.describe("performance basics", () => {
  test("serves fingerprinted CSS, preloads the font, and ships no JavaScript", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator('link[rel="stylesheet"]')).toHaveAttribute(
      "href",
      /\/css\/site\.min\.[0-9a-f]+\.css$/,
    );

    await expect(page.locator('link[rel="preload"][as="font"]')).toHaveAttribute(
      "href",
      /CascadiaCode\.woff2$/,
    );

    await expect(page.locator('script[src]:not([src*="livereload"])')).toHaveCount(0);
    await expect(page.locator("script:not([src])")).toHaveCount(0);
  });

  test("anchors banner images to the top so banners are not cropped there", async ({ page }) => {
    await page.goto("/articles/getting-started/");
    await expect(page.locator(".article__banner img")).toHaveCSS("object-position", "50% 0%");

    await page.goto("/articles/");
    await expect(page.locator(".card__media img").first()).toHaveCSS("object-position", "50% 0%");
  });

  test("prioritises the article banner and lazy-loads cards", async ({ page }) => {
    await page.goto("/articles/getting-started/");
    await expect(page.locator(".article__banner img")).toHaveAttribute("loading", "eager");

    await page.goto("/articles/");
    const cardImages = page.locator(".card__media img");
    const count = await cardImages.count();
    for (let index = 0; index < count; index += 1) {
      await expect(cardImages.nth(index)).toHaveAttribute("loading", "lazy");
    }
  });

  test("reserves space for processed images with dimensions and srcset", async ({ page }) => {
    await page.goto("/articles/demo-shortcodes/");

    const image = page.locator("figure.image--left img");
    await expect(image).toHaveAttribute("width", /\d+/);
    await expect(image).toHaveAttribute("height", /\d+/);
    await expect(image).toHaveAttribute("srcset", /\d+w/);
  });
});
