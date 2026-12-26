import { gzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";

/** The most JavaScript the approved plan allows on the home page, compressed. */
const HOME_LIMIT = 90_000;

test("the home page stays under its JavaScript limit", async ({ page }) => {
  const scripts = [];
  page.on("response", (response) => {
    if (response.url().endsWith(".js")) scripts.push(response.body());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const sizes = (await Promise.all(scripts)).map((script) => gzipSync(script).length);
  const total = sizes.reduce((sum, size) => sum + size, 0);
  expect(total).toBeGreaterThan(0);
  expect(total).toBeLessThan(HOME_LIMIT);
});

for (const path of [
  "/",
  "/work/atizan-ledger",
  "/work/nexpay",
  "/work/digitalhub-lms",
  "/work/beyond-the-sky",
  "/work/3d-wardrobe",
  "/404.html",
]) {
  test(`${path} doesn't move while its fonts arrive`, async ({ page }) => {
    await page.addInitScript(() => {
      window.shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.shift += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(path, { waitUntil: "networkidle" });
    // The fonts that are asked for early have to be fonts the page uses.
    const preloaded = page.locator('link[rel="preload"][as="font"]');
    await expect(preloaded).toHaveCount(2);
    const used = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter(({ name }) => name.endsWith(".woff2"))
        .map(({ name }) => new URL(name).pathname),
    );
    for (const link of await preloaded.all()) {
      const href = await link.getAttribute("href");
      expect(used.filter((file) => file === href)).toHaveLength(1);
    }
    expect(await page.evaluate(() => window.shift)).toBeLessThan(0.02);
  });
}
