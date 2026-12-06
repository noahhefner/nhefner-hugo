import { test, expect } from "@playwright/test";

test.describe("about page", () => {
  test("renders the configured photo, bio, and social links at the site root", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/About Me/);
    await expect(page.locator("h1.about__title")).toHaveText("About Me");
    await expect(page.locator(".about__photo")).toBeVisible();
    await expect(page.locator(".about__bio")).toContainText(/\S/);
    await expect(
      page.locator('.social-links__link[href^="https://www.linkedin.com/"]'),
    ).toBeVisible();
    await expect(page.locator('.social-links__link[href^="https://github.com/"]')).toBeVisible();
    await expect(page.locator(".about__body p").first()).toContainText(/\S/);
  });

  test("omits every optional element when the profile is empty", async ({ page }) => {
    await page.goto("http://127.0.0.1:1314/");

    await expect(page.locator("h1.about__title")).toHaveText("About Me");
    await expect(page.locator(".about__photo")).toHaveCount(0);
    await expect(page.locator(".about__bio")).toHaveCount(0);
    await expect(page.locator(".social-links")).toHaveCount(0);
    await expect(page.locator(".about__body p").first()).toContainText(/\S/);
  });

  test("serves the About content at the root only", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator('.site-nav__link[href="/"]')).toContainText("About");
    await expect(page.locator("footer")).toHaveCount(0);

    const response = await page.request.get("/about/");
    expect(response.status()).toBe(404);
  });
});
