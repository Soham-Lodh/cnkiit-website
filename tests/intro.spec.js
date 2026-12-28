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

test("without WebGL the steel face still shows the chapter name and exits", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : getContext.call(this, type, ...args);
    };
  });
  const face = page.waitForResponse((response) => response.url().endsWith("/hero/steel.webp"));
  await page.goto("/");
  const intro = page.locator(".entrance canvas");
  await expect(intro).toBeVisible();
  expect((await face).ok()).toBe(true);
  // Both lines should have bright glyphs against the dark central steel.
  await expect
    .poll(
      () =>
        intro.evaluate((canvas) => {
          const ctx = canvas.getContext("2d");
          const x = canvas.width / 2;
          const y = canvas.height / 2;
          return [-7, 10].every((dy) => {
            const pixels = ctx.getImageData(x - 30, y + dy - 2, 60, 5).data;
            let lit = 0;
            for (let i = 0; i < pixels.length; i += 4) {
              if (pixels[i] > 185 && pixels[i + 1] > 125) lit++;
            }
            return lit > 12;
          });
        }),
      { timeout: 4100, intervals: [2100, 150] },
    )
    .toBe(true);
  await expect(intro).toHaveCount(0, { timeout: 5000 });
});

test("the runner advances through release without restarting the stride", async ({ page }) => {
  await page.addInitScript(() => {
    window.poses = [];
    const draw = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (image, ...args) {
      // Record the dominant pose in each blended frame, independent of display Hz.
      if (image.src?.endsWith("/hero/stride.webp") && this.globalAlpha >= 0.5) {
        const cell = image.width / 8;
        window.poses.push(Math.floor(args[1] / cell) * 8 + Math.floor(args[0] / cell));
      }
      return draw.call(this, image, ...args);
    };
  });
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => window.poses.at(-1) ?? -1)).toBeGreaterThan(54);
  const poses = await page.evaluate(() => window.poses);
  expect(poses[0]).toBe(0);
  expect(poses).toEqual([...poses].sort((a, b) => a - b));
});
