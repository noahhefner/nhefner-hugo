import { test, expect } from "@playwright/test";

test.describe("home page", () => {
  test("renders the bio, photo, and social links beside the article cards", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Cascadia Notes/);
    await expect(page.locator("h1.bio__title")).toHaveText("Cascadia Notes");
    await expect(page.locator(".bio__photo")).toBeVisible();
    await expect(page.locator(".bio__text")).toContainText(/\S/);
    await expect(
      page.locator('.social-links__link[href^="https://www.linkedin.com/"]'),
    ).toBeVisible();
    await expect(page.locator('.social-links__link[href^="https://github.com/"]')).toBeVisible();
    await expect(page.locator(".article-grid .card")).toHaveCount(3);
  });

  test("removes the About and Articles links from the header", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(".site-header .site-nav")).toHaveCount(0);
    await expect(page.locator(".site-header .site-nav__link")).toHaveCount(0);
  });

  test("omits every optional profile element when the profile is empty", async ({ page }) => {
    await page.goto("http://127.0.0.1:1314/");

    await expect(page.locator("h1.bio__title")).toHaveText("Cascadia Notes");
    await expect(page.locator(".bio__photo")).toHaveCount(0);
    await expect(page.locator(".social-links")).toHaveCount(0);
    await expect(page.locator(".bio__text p").first()).toContainText(/\S/);
    await expect(page.locator(".article-grid .card").first()).toBeVisible();
  });

  test("serves the combined page at the root only", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(".home-layout")).toBeVisible();
    await expect(page.locator("footer")).toHaveCount(0);

    const response = await page.request.get("/about/");
    expect(response.status()).toBe(404);
  });
});
