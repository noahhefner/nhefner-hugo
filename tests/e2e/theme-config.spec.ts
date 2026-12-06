import { test, expect } from "@playwright/test";

test.describe("configurable appearance", () => {
  test("applies the configured colors and font family", async ({ page }) => {
    await page.goto("/");

    const values = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      const body = getComputedStyle(document.body);
      return {
        primary: root.getPropertyValue("--color-primary").trim(),
        secondary: root.getPropertyValue("--color-secondary").trim(),
        dark: root.getPropertyValue("--color-dark").trim(),
        contentWidth: root.getPropertyValue("--content-width").trim(),
        fontFamily: body.fontFamily,
      };
    });

    expect(values.primary).toBe("#3a9d4a");
    expect(values.secondary).toBe("#d2691e");
    expect(values.dark).toBe("#1f1f1f");
    expect(values.contentWidth).toBe("72ch");
    expect(values.fontFamily).toContain("Cascadia Code");
  });

  test("uses the primary color for links and stays dark without a toggle", async ({ page }) => {
    await page.goto("/");

    const linkColor = await page.evaluate(() => {
      const probe = document.createElement("a");
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    expect(linkColor).toBe("rgb(58, 157, 74)");

    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("#theme-toggle")).toHaveCount(0);

    const background = await page.evaluate(() => {
      document.documentElement.setAttribute("data-theme", "light");
      return getComputedStyle(document.body).backgroundColor;
    });
    expect(background).toBe("rgb(31, 31, 31)");
  });

  test("keeps link text readable", async ({ page }) => {
    await page.goto("/");

    const contrast = await page.evaluate(() => {
      const parse = (value: string) => {
        const numbers = (value.match(/[\d.]+/g) ?? []).map(Number);
        if (value.startsWith("rgb")) {
          return numbers.slice(0, 3).map((part) => part / 255);
        }
        return numbers.slice(0, 3);
      };
      const luminance = (rgb: number[]) => {
        const [r, g, b] = rgb.map((value) =>
          value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
        );
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };

      const probe = document.createElement("a");
      document.body.append(probe);
      const foreground = parse(getComputedStyle(probe).color);
      const background = parse(getComputedStyle(document.body).backgroundColor);
      probe.remove();

      const lighter = Math.max(luminance(foreground), luminance(background));
      const darker = Math.min(luminance(foreground), luminance(background));
      return (lighter + 0.05) / (darker + 0.05);
    });

    expect(contrast).toBeGreaterThanOrEqual(4.5);
  });
});
