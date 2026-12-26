const { test, expect } = require("@playwright/test");

test("brush paints a fading trail and scroll fully reveals the ninja", async ({ page }) => {
  await page.goto("/");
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
  await expect.poll(sample).toBe(255);
  await expect.poll(sample).toBe(0);
  await expect(page.locator(".hoverScene")).toHaveAttribute("src", "/vermilion.webp");
  await expect(page.locator(".hoverScene")).toHaveCSS("opacity", "1");
  await page.mouse.wheel(0, 500);
  await expect(page.getByRole("button", { name: "Show title" })).toBeVisible();
  await expect.poll(sample).toBe(255);
  await page.locator(".scrollLink").click();
  await page.getByRole("button", { name: "Next photo" }).click();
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
  await page.goto("/about");
  await page.getByRole("link", { name: /Web Development/i }).click();
  const reader = page.getByRole("dialog");
  await expect(reader).toBeVisible();
  await expect(reader.locator(".paper")).toHaveCount(2);
  await page.getByLabel("Jump to member").selectOption({ label: "Soham Lodh" });
  await expect(reader.getByRole("heading", { name: "Soham Lodh" })).toBeVisible();
  await expect(reader.getByText("In my own words").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await page.getByLabel("Year", { exact: true }).selectOption("2025");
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

test("legacy recruitment bookmarks point to the current join page", async ({ page }) => {
  for (const path of ["/recruitment2025", "/recruitment2025Aug"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/join$/);
  }
});

test("narrow screens have no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  for (const path of [
    "/",
    "/events",
    "/events/cybersearch",
    "/about",
    "/members",
    "/join",
    "/contact",
  ]) {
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

  test("switching to reduced motion stops the idle brush and keeps tap reveal", async ({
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
    await expect(page.locator(".hoverScene")).toHaveCSS("opacity", "1", { timeout: 7800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".hoverScene")).toHaveCSS("opacity", "0");
    await expect.poll(painted, { timeout: 750 }).toBe(false);
    await page.getByRole("button", { name: "Reveal ninja" }).tap();
    await expect.poll(painted).toBe(true);
    await page.getByRole("button", { name: "Show title" }).tap();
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
  await area.getByText("Tune particles").click();
  const twist = area.getByRole("slider", { name: "Twist" });
  await twist.press("ArrowRight");
  await expect(twist).toHaveValue("0.1");
  await expect(area.getByRole("heading")).toHaveText("Web Development");
  await area.getByRole("button", { name: "Reset particles" }).click();
  await expect(twist).toHaveValue("0");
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
  await gallery.getByRole("button", { name: "Next photo" }).click();
  await page.clock.fastForward(3500);
  await expect(position).toHaveText("03 / 04");
  await gallery.getByRole("button", { name: "Pause chapter photos" }).click();
  await page.clock.fastForward(6000);
  await expect(position).toHaveText("03 / 04");
  await gallery.getByRole("button", { name: "Resume chapter photos" }).click();
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(gallery).not.toBeInViewport();
  await page.waitForTimeout(200);
  await page.clock.fastForward(6000);
  await expect(position).toHaveText("03 / 04");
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
  await page.route("**/_next/image**", async (route) => {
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
