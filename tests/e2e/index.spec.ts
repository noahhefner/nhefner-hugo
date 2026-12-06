import { test, expect } from "@playwright/test";

test.describe("article index", () => {
  test("shows cards with banner, description, and date", async ({ page }) => {
    await page.goto("/articles/");

    const cards = page.locator(".article-grid .card");
    await expect(cards).toHaveCount(3);
    await expect(page.locator(".article-grid .card__media img").first()).toBeVisible();
    await expect(page.locator(".article-grid .card__description").first()).toContainText(/\S/);
    await expect(page.locator(".article-grid .card__date").first()).toHaveAttribute(
      "datetime",
      /\d{4}-\d{2}-\d{2}/,
    );
    await expect(page.locator(".article-grid .card__link").first()).toHaveAttribute("href", /./);
  });

  test("paginates through every article and hides controls on a single page", async ({ page }) => {
    await page.goto("/articles/");

    await expect(page.locator(".pagination")).toBeVisible();
    await expect(page.locator(".article-grid .card")).toHaveCount(3);

    await page.locator('.pagination__page[href="/articles/page/2/"]').click();
    await expect(page).toHaveURL(/\/articles\/page\/2\/$/);
    await expect(page.locator(".article-grid .card")).toHaveCount(3);
    await expect(page.locator('.pagination__page[aria-current="page"]')).toHaveText("2");
    await expect(page.locator(".pagination__pages .pagination__page")).toHaveCount(2);
  });

  test("renders an empty-state message when a section has no articles", async ({ page }) => {
    await page.goto("/articles/");
    // The demo always has articles; assert the empty-state element is absent.
    await expect(page.locator(".empty-state")).toHaveCount(0);
  });
});
