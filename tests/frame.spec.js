import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const sections = ["Work", "Experience", "About", "Contact"];
const cv = "/Mahmood-Mohamad_CV.pdf";
const paths = ["/", "/work/nexpay", "/404.html"];

const isPhone = () => test.info().project.name === "phone";
const menuButton = (page) => page.getByRole("button", { name: "Main menu" });
const mainNav = (page) => page.getByRole("navigation", { name: "Main" });

for (const path of paths) {
  test(`${path} has the header and footer`, async ({ page }) => {
    await page.goto(path);
    if (isPhone()) await menuButton(page).click();

    const main = mainNav(page).getByRole("link");
    await expect(main).toHaveCount(5);
    for (const [i, label] of sections.entries()) {
      await expect(main.nth(i)).toContainText(label);
      await expect(main.nth(i)).toHaveAttribute("href", `/#${label.toLowerCase()}`);
    }
    await expect(main.nth(4)).toHaveAttribute("href", cv);
    if (isPhone()) await menuButton(page).click();

    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("© 2027 Mahmood Mohamad");
    for (const [name, href] of [
      ["Email", "mailto:mahmoudnasermhmd@gmail.com"],
      ["LinkedIn", "https://www.linkedin.com/in/mahmood-mohamad/"],
      ["GitHub", "https://github.com/Mahmood2004"],
      ["CV", cv],
      ...sections.map((label) => [label, `/#${label.toLowerCase()}`]),
    ]) {
      await expect(footer.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
    }
    for (const logo of await page.getByRole("link", { name: "Mahmood, home page" }).all()) {
      await expect(logo).toHaveAttribute("href", "/");
    }
  });

  test(`${path} never scrolls sideways`, async ({ page }) => {
    const widths = isPhone() ? [320, 390, 760] : [761, 768, 1000, 1024, 1270, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(500, 0));
      expect(await page.evaluate(() => window.scrollX), `at ${width}px`).toBe(0);
    }
  });
}

test("case studies mark Work as the current section", async ({ page }) => {
  test.skip(isPhone(), "The header's links are in the menu on phones.");
  await page.goto("/work/nexpay");
  await expect(mainNav(page).locator("[aria-current]")).toHaveText("Work");
  await page.goto("/");
  await expect(mainNav(page).locator("[aria-current]")).toHaveCount(0);
});

test("the page-not-found page keeps its text clear of the drawing", async ({ page }) => {
  test.skip(isPhone(), "The drawing is below the text on phones.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [768, 1000, 1024, 1270, 1366, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/404.html");
    await page.evaluate(() => document.fonts.ready);
    const overlaps = await page.evaluate(() => {
      const text = [...document.querySelectorAll("main h1, main h1 + p, main h1 ~ a")].map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getBoundingClientRect();
      });
      const layers = [...document.querySelectorAll("[data-level]")].map((el) =>
        el.getBoundingClientRect(),
      );
      return text.some((a) =>
        layers.some(
          (b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom,
        ),
      );
    });
    expect(overlaps, `at ${width}px`).toBe(false);
  }
});

test("nothing lies over a link or a button on any page", async ({ page }) => {
  for (const path of [
    "/",
    "/work/atizan-ledger",
    "/work/nexpay",
    "/work/digitalhub-lms",
    "/work/beyond-the-sky",
    "/work/3d-wardrobe",
    "/404.html",
  ]) {
    await page.goto(path);
    const covered = await page.evaluate(() =>
      [...document.querySelectorAll("a, button, input, textarea")]
        .filter((element) => element.checkVisibility({ visibilityProperty: true }))
        .filter((element) => {
          element.scrollIntoView({ block: "center", behavior: "instant" });
          const { x, y, width, height } = element.getBoundingClientRect();
          const top = document.elementFromPoint(x + width / 2, y + height / 2);
          return !top || !(element.contains(top) || top.contains(element));
        })
        .map((element) => element.textContent),
    );
    expect(covered, path).toEqual([]);
  }
});

test("pointing at the logo stands its slash up", async ({ page }) => {
  test.skip(isPhone(), "Phones have nothing to point with.");
  await page.goto("/404.html");
  const logo = page.getByRole("banner").getByRole("link", { name: "Mahmood, home page" });
  const slash = logo.locator("circle + path");
  await expect(slash).toHaveCSS("transform", "none");
  await logo.hover();
  await expect(slash).toHaveCSS("transform", /^matrix\(1, 0, 0\.26/);
  await page.mouse.move(700, 700);
  await expect(slash).toHaveCSS("transform", "none");
  await page.keyboard.press("Tab");
  await expect(logo).toBeFocused();
  await expect(slash).toHaveCSS("transform", /^matrix\(1, 0, 0\.26/);
});

test.describe("on a phone", () => {
  test.beforeEach(() => {
    test.skip(!isPhone());
  });

  test("the logo plays once, unless motion is reduced", async ({ page }) => {
    const running = () =>
      page
        .getByRole("banner")
        .locator("circle + path")
        .evaluate((el) =>
          el.getAnimations().map((animation) => animation.effect.getTiming().iterations),
        );
    await page.goto("/404.html");
    expect(await running()).toEqual([1]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload();
    expect(await running()).toEqual([]);
  });

  test("the menu works by keyboard", async ({ page }) => {
    await page.goto("/404.html");
    const button = menuButton(page);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(mainNav(page)).toBeHidden();

    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(mainNav(page)).toBeVisible();
    await expect(page.getByRole("main")).toBeHidden();

    await page.keyboard.press("Tab");
    await expect(mainNav(page).getByRole("link").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(mainNav(page)).toBeHidden();
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("main")).toBeVisible();
  });

  test("the open menu passes axe", async ({ page }) => {
    await page.goto("/404.html");
    await menuButton(page).click();
    // The open menu puts the page away, and its heading and main area with it.
    const results = await new AxeBuilder({ page })
      .disableRules(["landmark-one-main", "page-has-heading-one"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test("a menu link closes the menu and goes to its section", async ({ page }) => {
    await page.goto("/");
    await menuButton(page).click();
    await mainNav(page).getByRole("link", { name: "Experience" }).click();
    await expect(mainNav(page)).toBeHidden();
    await expect(page).toHaveURL(/\/#experience$/);
    await expect
      .poll(() =>
        page.evaluate(() =>
          Math.abs(document.getElementById("experience").getBoundingClientRect().top),
        ),
      )
      .toBeLessThan(2);
  });

  test("the menu reaches the home page from another page", async ({ page }) => {
    await page.goto("/work/nexpay");
    await menuButton(page).click();
    await mainNav(page).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/#about$/);
    await expect(page.locator("#about")).toBeInViewport();
  });
});
