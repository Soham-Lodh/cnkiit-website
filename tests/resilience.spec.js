const { test, expect } = require("@playwright/test");

test("server content remains visible when scripts fail to load", async ({ page }) => {
  await page.route("**/*.js*", (r) => r.abort());
  for (const path of ["/", "/contact", "/events", "/members", "/join"]) {
    await page.goto(path);
    await expect(page.locator(".preloader")).toHaveCount(0);
    const hidden = await page
      .locator("[data-reveal],[data-stagger] > *, main img:not(.hiddenNinja)")
      .evaluateAll((nodes) =>
        nodes.filter((n) => getComputedStyle(n).opacity === "0").map((n) => n.className),
      );
    expect(hidden, path).toEqual([]);
    if (path === "/members") {
      await expect(page.locator(".mentor h3")).toContainText("Chittaranjan");
      await expect(page.locator(".volume")).toHaveCount(10);
    }
    if (path === "/events") await expect(page.locator(".poster")).toHaveCount(3);
  }
});
test("each sitemap entry resolves to a canonical page with metadata and valid JSON-LD", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const locations = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]));
  expect(
    locations
      .map((url) => url.pathname)
      .filter((path) => !path.startsWith("/events/"))
      .sort(),
  ).toEqual(["/", "/contact", "/events", "/join", "/members"]);
  const titles = new Set();
  for (const url of locations) {
    const response = await request.get(url.pathname);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const canonical = new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]);
    expect(canonical.href).toEqual(url.href);
    expect(html).toContain('name="description"');
    const schemas = Array.from(
      html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
      (m) => JSON.parse(m[1]),
    );
    expect(schemas.length).toBeGreaterThan(0);
    if (url.pathname.startsWith("/events/"))
      expect(schemas.some((item) => item["@type"] === "ImageGallery")).toBeTruthy();
    titles.add(html.match(/<title>([^<]+)/)[1]);
  }
  expect(titles.size).toBe(locations.length);
});
