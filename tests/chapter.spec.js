const { test, expect } = require("@playwright/test");

test("homepage loads, advances on request and links to the chapter", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".curtain")).toBeHidden();
  await expect(page.locator("h1")).toHaveText(/Coding\s*Ninjas/i);
  await page.getByRole("button", { name: "Next highlight" }).click();
  await expect(page.locator("h1")).toHaveText(/Chapter\s*Events/i);
  await page.getByRole("button", { name: "Previous highlight" }).click();
  await page.locator(".scrollLink").click();
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.locator(".gallery .micro")).toHaveText("02 / 04");
});

test("mobile navigation and archived events work with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".curtain")).toBeHidden();
  const open = page.getByRole("button", { name: "Open menu" });
  await open.click();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("navigation", { name: "Main" }).getByText("Events").click();
  await page.getByRole("link", { name: /Metron/i }).click();
  await expect(page).toHaveURL(/\/events\/metron$/);
  await expect(page.getByText("Registration closed")).toBeVisible();
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
});

test("domain links filter the roster and both years are searchable", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: /Web Development/i }).click();
  await expect(page.locator(".team")).toHaveCount(1);
  const search = page.getByRole("searchbox");
  await search.fill("soham lodh");
  await expect(page.getByRole("heading", { name: "Soham Lodh" })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByLabel("Year", { exact: true }).selectOption("2025");
  await search.fill("ayush srivastava");
  await expect(page.getByRole("heading", { name: "Ayush Srivastava" })).toBeVisible();
  await search.fill("no such profile");
  await expect(page.getByText("No matching profiles")).toBeVisible();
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
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(
      320,
    );
  }
});
