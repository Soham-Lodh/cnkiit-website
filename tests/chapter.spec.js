const { test, expect } = require("@playwright/test");

test("brush paints a fading trail and scroll fully reveals the ninja", async ({ page }) => {
  await page.goto("/");
  await page.locator(".entrance").waitFor();
  await page.keyboard.press("Escape");
  await expect(page.locator(".waitingHero")).toBeHidden();
  await expect(page.locator("h1")).toHaveText(/coding ninjas\s*kiit chapter/i);
  await expect(page.locator(".hero canvas")).toHaveCount(1);
  const sample = () =>
    page
      .locator(".hero canvas")
      .evaluate((c) => c.getContext("2d").getImageData(c.width / 2, c.height / 2, 1, 1).data[3]);
  expect(await sample()).toBe(0);
  const box = await page.locator(".hero canvas").boundingBox();
  const y = box.y + box.height / 2;
  await page.mouse.move(390, y);
  await page.mouse.move(box.x + box.width / 2, y, { steps: 5 });
  const read = () =>
    page.locator(".hero canvas").evaluate((c) => {
      const ctx = c.getContext("2d");
      const pixel = (x, y) => Array.from(ctx.getImageData(c.width * x, c.height * y, 1, 1).data);
      return {
        center: pixel(0.5, 0.5),
        edge: pixel(0.87, 0.55),
        upper: pixel(0.5, 0.14),
        lower: pixel(0.5, 0.84),
      };
    });
  await expect.poll(sample).toBe(255);
  const brush = await read();
  expect(brush.edge[3]).toBe(0);
  expect(brush.upper[3]).toBe(0);
  await expect.poll(sample).toBe(0);
  await expect(page.locator(".landscape img")).toHaveCount(2);
  await expect(page.locator(".hiddenNinja")).toHaveAttribute("src", "/hero/vermilion.webp");
  await expect(page.locator(".hiddenNinja")).toHaveCSS("opacity", "0");
  await page.evaluate(() => scrollTo({ top: 180, behavior: "instant" }));
  await expect.poll(async () => (await read()).lower[3]).toBe(255);
  expect((await read()).upper[3]).toBe(0);
  await page.evaluate(() => scrollTo({ top: 500, behavior: "instant" }));
  await expect(page.locator(".hero :is(time, button, a)")).toHaveCount(0);
  await expect.poll(sample).toBe(255);
  const full = await read();
  expect(full.center).toEqual(brush.center);
  expect(full.edge[3]).toBe(255);
  await page.mouse.move(100, 250);
  await page.waitForTimeout(1200);
  expect(await read()).toEqual(full);
  await expect(page.locator(".scrollLink, .skip, .skipLink")).toHaveCount(0);
  await page.locator(".gallery").press("ArrowRight");
  await expect(page.locator(".gallery .micro")).toHaveText("02 / 04");
});

test("mobile event album navigates images without registration", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".cursorTrail")).toBeHidden();
  const open = page.getByRole("button", { name: "Open menu" });
  await open.click();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("navigation", { name: "Main" }).getByText("Events").click();
  await page.getByRole("link", { name: /Metron/i }).click();
  await expect(page).toHaveURL(/\/events\/metron$/);
  await expect(page.locator("main")).not.toContainText(/registration|register/i);
  await page.getByRole("button", { name: "Open image 1" }).click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog")).toContainText("2 / 2");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toBeHidden();
});

test("domain links open two-page profiles, with direct search and archived books", async ({
  page,
}) => {
  await page.goto("/members?domain=Web%20Development");
  const reader = page.getByRole("dialog");
  await expect(reader).toBeVisible();
  await expect(reader.locator(".paper")).toHaveCount(2);
  await page.getByLabel("Jump to member").selectOption({ label: "Soham Lodh" });
  await expect(reader.getByRole("heading", { name: "Soham Lodh" })).toBeVisible();
  await expect(reader.getByText("In my own words").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await page.getByLabel("Year", { exact: true }).selectOption("2025");
  await page.getByRole("button", { name: "Search by name" }).click();
  await page.getByRole("searchbox").fill("ayush srivastava");
  await expect(page.locator(".leaders h3")).toHaveText("Ayush Srivastava");
  await expect(reader).toBeHidden();
});

test("a phone shows the portrait and introduction on separate pages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/members");
  await page.getByRole("button", { name: /Web Development/ }).click();
  const reader = page.getByRole("dialog");
  await expect(reader.locator(".paper")).toHaveCount(1);
  await expect(reader.locator("h3")).toHaveText("Eshita Kapat");
  await reader.getByRole("button", { name: "Next page" }).click();
  await expect(reader.locator(".bio")).toContainText("Eshita Kapat");
  await expect(reader.locator(".leaf")).toHaveCount(0);
  await page.keyboard.press("ArrowRight");
  await expect(reader.locator("h3")).toHaveText("Sanskar Singh");
});
test("contact draft is copied locally and remains editable", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Test Student");
  await page.getByLabel("Email address").fill("student@example.com");
  await page.getByLabel("Message").fill("Event details?");
  await page.getByRole("button", { name: "Copy draft" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Draft copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Event details?");
  await expect(page.getByLabel("Message")).toHaveValue("Event details?");
});

test("retired pages return 404", async ({ request }) => {
  for (const path of ["/about", "/recruitment2025", "/recruitment2025Aug"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
});

test("narrow screens have no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  for (const path of ["/", "/events", "/events/cybersearch", "/members", "/join", "/contact"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(320);
  }
});

test.describe("touch motion preferences", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test("switching to reduced motion stops the idle brush and keeps scroll reveal", async ({
    page,
  }) => {
    await page.goto("/");
    const painted = () =>
      page.locator(".hero canvas").evaluate((canvas) => {
        const { width, height } = canvas;
        const pixels = canvas.getContext("2d").getImageData(0, 0, width, height).data;
        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] > 100) return true;
        }
        return false;
      });
    await expect.poll(painted, { timeout: 5500 }).toBe(true);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(painted, { timeout: 750 }).toBe(false);
    await page.evaluate(() => scrollTo({ top: 300, behavior: "instant" }));
    await expect.poll(painted).toBe(true);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await expect.poll(painted).toBe(false);
  });
});

test("the domain explorer rotates on drag and opens the selected team's book", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const area = page.getByRole("region", { name: "Explore domains" });
  const canvas = area.locator("canvas");
  await canvas.scrollIntoViewIfNeeded();
  const sample = () =>
    canvas.evaluate((c) => {
      const data = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      let score = 0;
      for (let i = 0; i < data.length; i += 16) score += data[i];
      return score;
    });
  const painted = () =>
    canvas.evaluate((c) => {
      const data = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      return data.some((v) => v !== 0);
    });
  await expect.poll(painted).toBe(true);
  const before = await sample();
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.4, { steps: 6 });
  await page.mouse.up();
  await expect.poll(sample).not.toEqual(before);
  await expect(area.getByText(/Tune particles|Hover or drag/)).toHaveCount(0);
  await expect(area.getByRole("slider")).toHaveCount(0);
  await expect(area.getByRole("heading")).toHaveText("Web Development");
  await area.getByRole("button", { name: "AI / Machine Learning" }).click();
  await expect(area.getByRole("heading")).toHaveText("AI / Machine Learning");
  await page.keyboard.press("ArrowLeft");
  await expect(area.getByRole("heading")).toHaveText("Web Development");
  await area.getByRole("button", { name: "App Development" }).click();
  await area.getByRole("link", { name: /Meet the team/ }).click();
  await expect(page.getByRole("dialog", { name: "App Development member book" })).toBeVisible();
});

test("only a visible gallery advances and manual input restarts the five seconds", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  const gallery = page.locator(".gallery");
  const position = gallery.locator(".micro");
  await expect(position).toHaveText("01 / 04");
  await expect(gallery).not.toBeInViewport();
  await page.clock.fastForward(6000);
  await expect(position).toHaveText("01 / 04");
  await gallery.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(gallery).toBeInViewport();
  await page.waitForTimeout(250);
  await page.clock.fastForward(5100);
  await expect(position).toHaveText("02 / 04");
  await page.waitForTimeout(500);
  await page.clock.fastForward(2000);
  await gallery.press("ArrowRight");
  await page.clock.fastForward(3500);
  await expect(position).toHaveText("03 / 04");
  await expect(gallery.getByRole("button", { name: /Pause|Resume/ })).toHaveCount(0);
  await page.clock.fastForward(5100);
  await expect(position).toHaveText("04 / 04");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(gallery).not.toBeInViewport();
  await page.waitForTimeout(200);
  await page.clock.fastForward(6000);
  await expect(position).toHaveText("04 / 04");
});
test("mentor and leadership have separate profiles before the domain books", async ({ page }) => {
  await page.goto("/members");
  await expect(page.locator(".mentor h3")).toHaveText(/Chittaranjan Pradhan/);
  await expect(page.locator(".mentor + .leaders .leaderGrid article")).toHaveCount(5);
  await expect(page.locator(".leaders + .domainShelf .volume")).toHaveCount(10);
  await expect(page.locator(".domainShelf")).not.toContainText("Leadership");
  await expect(page.locator("footer")).not.toContainText(/Site credits|certified/i);
  await page.getByLabel("Year", { exact: true }).selectOption("2025");
  await expect(page.locator(".leaderGrid article")).toHaveCount(2);
});
test("album frames shimmer until their own images load, without resizing", async ({ page }) => {
  let resume;
  const gate = new Promise((resolve) => (resume = resolve));
  await page.route("**/events/metron*.webp", async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto("/events/metron", { waitUntil: "domcontentloaded" });
  const first = page.locator(".photos button").first();
  await expect(first.locator(".shimmer")).toHaveCSS("animation-name", "shimmer");
  const before = await first.boundingBox();
  resume();
  await expect(first.locator(".loadedImage")).toBeVisible();
  await expect(first.locator(".shimmer")).toHaveCount(0);
  expect(await first.boundingBox()).toEqual(before);
});

for (const width of [390, 1280]) {
  test(
    "domain books turn in view, stay on screen and stop behind the reader at " + width + "px",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 820 });
      await page.clock.install();
      await page.goto("/members");
      const shelf = page.locator(".shelf");
      const active = shelf.locator(".volume.featured");
      await expect(shelf).not.toBeInViewport();
      await page.clock.fastForward(5600);
      await expect(active).toHaveAccessibleName("Web Development");
      await shelf.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect(shelf).toBeInViewport();
      await page.waitForTimeout(200);
      await page.clock.fastForward(5050);
      await expect(active).toHaveAccessibleName("AI / Machine Learning");
      await page.waitForTimeout(800);
      await expect(active.locator(".jacket")).toBeInViewport({ ratio: 0.98 });
      const rect = await active.locator(".jacket").boundingBox();
      expect(rect.width).toBeGreaterThan(220);
      await active.click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.clock.fastForward(5700);
      await expect(active).toHaveAccessibleName("AI / Machine Learning");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toBeHidden();
      await active.press("End");
      await expect(active).toHaveAccessibleName("Socials");
      await expect(active.locator(".jacket")).toBeInViewport({ ratio: 0.98 });
    },
  );
}

test("phone search opens, filters and restores the directory on Escape and close", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/members");
  const toggle = page.getByRole("button", { name: "Search by name" });
  const field = page.getByRole("searchbox");
  await toggle.click();
  await expect(field).toBeFocused();
  await field.fill("Soham Lodh");
  await expect(page.locator(".matches")).toContainText("Soham Lodh");
  await field.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.locator(".mentor")).toBeVisible();
  await toggle.click();
  await field.fill("Unknown test member");
  await expect(page.locator(".matches")).toContainText("No matching profiles");
  await page.locator(".searchDock").getByRole("button", { name: "Clear search" }).click();
  await expect(toggle).toBeVisible();
  await expect(page.locator(".matches")).toHaveCount(0);
});
test("mouse click throws sparks and the trail clears when idle", async ({ page }) => {
  await page.goto("/contact");
  const trail = page.locator(".cursorTrail");
  await expect.poll(() => trail.evaluate((c) => c.width)).toBeGreaterThan(640);
  const painted = () =>
    trail.evaluate((c) =>
      c
        .getContext("2d")
        .getImageData(520, 360, 240, 220)
        .data.some((n) => n > 0),
    );
  await page.mouse.click(640, 470);
  await expect.poll(painted).toBe(true);
  await expect.poll(painted).toBe(false);
});

test("each domain's particle silhouette follows its selector artwork", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const area = page.locator("#domains");
  const controls = area.locator(".indexes button");
  await area.scrollIntoViewIfNeeded();
  const count = await controls.count();
  expect(count).toBeGreaterThan(1);
  for (let i = 0; i < count; i++) {
    const button = controls.nth(i);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    // Compare against the selected SVG with room for perspective and spark size.
    const coverage = () =>
      area.evaluate((el) => {
        const canvas = el.querySelector("canvas");
        const path = el.querySelector('[aria-pressed="true"] path[transform]');
        const stencil = document.createElement("canvas");
        const size = (stencil.width = stencil.height = 200);
        const ink = stencil.getContext("2d");
        ink.translate(size / 2, size / 2);
        ink.scale((size * 0.86) / 76, (size * 0.86) / 76);
        ink.translate(-32, -32);
        const shape = new Path2D(path.getAttribute("d"));
        ink.fill(shape, path.getAttribute("fill-rule"));
        ink.lineWidth = 3;
        ink.stroke(shape);
        const mask = ink.getImageData(0, 0, size, size).data;
        ink.resetTransform();
        ink.clearRect(0, 0, size, size);
        ink.drawImage(canvas, 0, 0, size, size);
        const sparks = ink.getImageData(0, 0, size, size).data;
        let total = 0,
          inside = 0;
        for (let j = 0; j < mask.length; j += 4) {
          total += sparks[j];
          if (mask[j + 3]) inside += sparks[j];
        }
        return total ? inside / total : 0;
      });
    await expect.poll(coverage).toBeGreaterThan(0.7);
  }
});

test("a fast mouse sweep keeps the trail near the pointer", async ({ page }) => {
  await page.goto("/contact");
  const canvas = page.locator(".cursorTrail");
  await expect.poll(() => canvas.evaluate((c) => c.width)).toBeGreaterThan(640);
  await page.mouse.move(100, 350);
  await page.mouse.move(960, 350);
  const lit = () =>
    canvas.evaluate((el) => {
      const ctx = el.getContext("2d");
      const visible = (x, w) => ctx.getImageData(x, 330, w, 40).data.some((n) => n > 0);
      return [visible(80, 610), visible(880, 90)];
    });
  await expect.poll(lit).toEqual([false, true]);
});

test("chapter and next-step links lead to useful destinations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#chapter").getByRole("link", { name: /Explore past events/ }).click();
  await expect(page).toHaveURL(/\/events$/);
  await page.locator(".footCta").getByRole("link", { name: /Meet the team/ }).click();
  await expect(page).toHaveURL(/\/members$/);
  await page.goto("/join");
  await expect(page.locator(".pathBlock .textLink")).toHaveAttribute("href", "/events");
  await expect(page.locator(".joinBtn")).toHaveAttribute("href", "/contact");
  await expect(page.locator(".footCta a").first()).toHaveAttribute("href", "/contact");
});
