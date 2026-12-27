import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const opener = (page) =>
  page.getByRole("contentinfo").getByRole("button", { name: "Privacy", exact: true });
const notice = (page) => page.getByRole("dialog", { name: "Privacy" });

for (const path of [
  "/",
  "/work/atizan-ledger",
  "/work/nexpay",
  "/work/digitalhub-lms",
  "/work/beyond-the-sky",
  "/work/3d-wardrobe",
  "/404.html",
]) {
  test(`${path} has the privacy notice in its footer, after Contact`, async ({ page }) => {
    await page.goto(path);
    const items = page.getByRole("navigation", { name: "Footer" }).locator("> *");
    await expect(items).toHaveText(["Work", "Experience", "About", "Contact", "Privacy"]);
    await expect(notice(page)).toBeHidden();

    await opener(page).click();
    await expect(notice(page)).toBeVisible();
    await expect(notice(page)).toContainText("Vercel Web Analytics");
    await expect(notice(page).getByRole("link")).toHaveAttribute(
      "href",
      "mailto:mahmoudnasermhmd@gmail.com",
    );
    await notice(page).getByRole("button", { name: "Close" }).click();
    await expect(notice(page)).toBeHidden();
    await expect(page).toHaveURL(path);
  });
}

test("the notice works by keyboard", async ({ page }) => {
  await page.goto("/404.html");
  for (const key of ["Enter", "Space"]) {
    await opener(page).focus();
    await page.keyboard.press(key);
    await expect(notice(page)).toBeVisible();
    await expect(notice(page).getByRole("button", { name: "Close" })).toBeFocused();

    // The page behind can't be reached. The browser's own controls, seen as the body, can.
    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const { activeElement, body } = document;
        return activeElement === body || activeElement.closest("dialog") !== null;
      });
      expect(inside).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(notice(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();
  }
});

test("a click outside closes the notice, a click or a drag from inside doesn't", async ({ page }) => {
  await page.goto("/404.html");
  await opener(page).click();
  const box = await notice(page).boundingBox();

  await page.mouse.click(box.x + 30, box.y + 8);
  await expect(notice(page)).toBeVisible();

  await page.mouse.move(box.x + 60, box.y + 120);
  await page.mouse.down();
  await page.mouse.move(4, 4);
  await page.mouse.up();
  await expect(notice(page)).toBeVisible();

  await page.mouse.click(4, 4);
  await expect(notice(page)).toBeHidden();
});

test("the notice and the footer fit every width", async ({ page }) => {
  const isPhone = test.info().project.name === "phone";
  for (const width of isPhone ? [320, 360, 390, 760] : [761, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 568 });
    await page.goto("/404.html");
    for (const item of await page.getByRole("contentinfo").locator("nav > *").all()) {
      const { x, width: own } = await item.boundingBox();
      expect(x + own, `footer at ${width}px`).toBeLessThanOrEqual(width - (isPhone ? 20 : 72));
    }

    await opener(page).click();
    const box = await notice(page).boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(568);
    // On a small screen the end of the notice can be scrolled to.
    const link = notice(page).getByRole("link");
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport();
  }
});

test("the open notice passes axe", async ({ page }) => {
  await page.goto("/404.html");
  await opener(page).click();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
