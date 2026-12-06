import { test, expect } from "@playwright/test";

test.describe("article page", () => {
  test("renders banner, title, description, date, and body", async ({ page }) => {
    await page.goto("/articles/getting-started/");

    await expect(page).toHaveTitle(/Getting Started/);
    await expect(page.locator("h1.article__title")).toHaveText(
      "Getting Started with Cascadia Notes",
    );
    await expect(page.locator(".article__banner img")).toBeVisible();
    await expect(page.locator(".article__description")).toContainText("A short tour");
    await expect(page.locator(".article__meta time")).toHaveAttribute("datetime", "2026-11-18");
    await expect(page.locator(".article__body h2").first()).toBeVisible();
    await expect(page.locator(".article__back")).toHaveAttribute("href", "/");
    await expect(page.locator(".article__back")).toContainText("Back to articles");
  });

  test("omits containers for missing banner, description, and date", async ({ page }) => {
    await page.goto("/articles/minimal-note/");

    await expect(page.locator("h1.article__title")).toHaveText("A Minimal Note");
    await expect(page.locator(".article__banner")).toHaveCount(0);
    await expect(page.locator(".article__description")).toHaveCount(0);
    await expect(page.locator(".article__meta")).toHaveCount(0);
  });

  test("uses dark mode only with no toggle or JavaScript", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("theme", "light");
    });
    await page.goto("/articles/getting-started/");

    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("#theme-toggle")).toHaveCount(0);
    await expect(page.locator('script[src]:not([src*="livereload"])')).toHaveCount(0);
    await expect(page.locator("script:not([src])")).toHaveCount(0);
  });
});
