const { test, expect } = require("@playwright/test");

// Block Next route requests from the very first prefetch. Compare layout
// with entrance transforms disabled so only the final layout is measured.
const samples = {
  "/about": [".pageHeading", ".viewport"],
  "/contact": [".pageHeading", ".compose", "textarea", ".actions"],
  "/join": [".pageHeading", ".joinPhoto", ".actions"],
  "/members": [".pageHeading", ".mentor", ".leaderGrid", ".volume", ".shelf", ".shelfTools"],
  "/events": [".pageHeading", ".poster", ".posters"],
  "/events/metron": ["h1", ".photos", ".photos button"],
  "/": [".hero h1", ".landscape"],
};
for (const width of [390, 1280]) {
  test.describe("route layouts at " + width + "px", () => {
    test.use({ viewport: { width, height: 820 }, reducedMotion: "reduce" });
    for (const [path, selectors] of Object.entries(samples)) {
      test(path + " reserves its content dimensions", async ({ page }) => {
        let release;
        const blocked = new Promise((resolve) => (release = resolve));
        await page.route("**/*", async (route) => {
          if (route.request().url().includes("_rsc=")) await blocked;
          await route.continue();
        });
        const measure = (root) =>
          page.locator(root).evaluate(
            (el, selectors) =>
              selectors.map((selector) => {
                const r = el.querySelector(selector).getBoundingClientRect();
                return [r.x, r.y, r.width, r.height].map(Math.round);
              }),
            selectors,
          );
        await page.goto(path === "/events/metron" ? "/events" : path === "/" ? "/about" : "/");
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(350);
        let before;
        try {
          await page
            .locator('a[href="' + path + '"]:visible')
            .first()
            .evaluate((el) => el.click());
          await expect(page.locator(".pendingRoute")).toBeVisible();
          before = await measure(".pendingRoute");
        } finally {
          release();
        }
        await page.waitForURL("**" + path);
        await expect(page.locator(".skeleton")).toHaveCount(0);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await expect.poll(() => measure("main")).toEqual(before);
      });
    }
  });
}
