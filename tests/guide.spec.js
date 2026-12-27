const { test, expect } = require("@playwright/test");

test("first visit opens the chapter intro once, then Kiko follows the reader", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".introMark")).toHaveText(/Coding Ninjas\s*KIIT Chapter/i);
  await expect(page.locator(".entrance .shinobi")).toHaveCount(0);
  await expect(page.locator(".entrance canvas")).toBeVisible();
  await expect(page.locator(".entrance")).toHaveCount(0, { timeout: 6500 });
  const guide = page.getByRole("button", { name: /Kiko/ });
  await guide.click();
  await expect(page.locator(".bubble")).toContainText("mask");
  await page.keyboard.press("Escape");
  await expect(page.locator(".bubble")).toHaveCount(0);
  await page
    .locator(".explorer")
    .evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(page.locator(".guide")).toHaveAttribute("data-place", "rest");
  await guide.click();
  await expect(page.locator(".bubble")).toContainText("sparks");
  await page.reload();
  await expect(page.locator(".guide")).toHaveAttribute("data-place", /left|right|center/);
  await expect(page.locator(".entrance")).toHaveCount(0);
});
test("mobile guide uses each route's copy without an intro in reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [path, tip] of [
    ["/", "mask"],
    ["/members", "mentor"],
    ["/events", "gallery"],
    ["/contact", "email"],
    ["/about", "build"],
  ]) {
    await page.goto(path);
    await expect(page.locator(".guide")).toHaveAttribute("data-place", /right|center/);
    await expect(page.locator(".entrance")).toHaveCount(0);
    await page.getByRole("button", { name: /Kiko/ }).click();
    await expect(page.locator(".bubble")).toContainText(tip);
    const bounds = await page.locator(".bubble").boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(375);
  }
});

test("the mobile guide clears the last domain seal after scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".entrance").click();
  await page
    .locator(".explorer")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
  await expect(page.locator(".guide")).toHaveAttribute("data-place", "rest");
  await page.waitForTimeout(950);
  const kiko = await page.locator(".guide").boundingBox();
  const bar = await page.locator(".instruments").boundingBox();
  const copy = await page.locator(".selection").boundingBox();
  expect(kiko.y).toBeGreaterThanOrEqual(bar.y + bar.height);
  expect(kiko.y + kiko.height).toBeLessThanOrEqual(copy.y);
  const last = page.locator(".indexes button").last();
  await expect(last).toBeInViewport();
  await last.click({ timeout: 2000 });
  await expect(last).toHaveAttribute("aria-pressed", "true");
});
