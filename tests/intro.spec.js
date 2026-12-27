const { test, expect } = require("@playwright/test");
for (const width of [390, 1280]) {
  test("home replays the intro on reload at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/");
    const intro = page.locator(".entrance canvas");
    await expect(intro).toBeVisible();
    await expect(intro).toHaveText("Coding Ninjas KIIT Chapter");
    await page.keyboard.press("Escape");
    await expect(intro).toHaveCount(0);
    await page.evaluate(() => scrollTo({ top: 520, behavior: "instant" }));
    await page.reload();
    await expect(intro).toBeVisible();
    await expect(intro).toHaveCount(0, { timeout: 7500 });
    await page.reload();
    await expect(intro).toBeVisible();
    await page.mouse.wheel(0, 120);
    await expect(intro).toHaveCount(0);
    await expect(page.locator(".guide")).toHaveCount(0);
  });
}
test("reduced motion skips the intro and inner pages remain clear", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".introCover,.entrance").first()).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const route of ["/about", "/members", "/events", "/contact", "/join"]) {
    await page.goto(route);
    await expect(page.locator(".guide,.entrance")).toHaveCount(0);
  }
});
