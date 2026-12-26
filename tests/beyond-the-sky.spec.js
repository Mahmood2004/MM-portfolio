import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const path = "/work/beyond-the-sky";
const code = "https://github.com/Mahmood2004/beyond-the-sky";
const captions = {
  parts: "Beyond the Sky, a site I built on my own, laid out like a kit.",
  cabinet: "First the cabinet",
  checks: "Then the checks.",
  interface: "The interface goes on last",
  whole: "One site. Turn it around",
};

const isPhone = () => test.info().project.name === "phone";
const stage = (page) => page.locator("[data-mode]");
const canvas = (page) => stage(page).locator("canvas");
const slider = (page) => page.getByRole("slider", { name: "How much of the site is put together" });
const caption = (page) => page.locator("main [aria-live]");
const still = (page) => stage(page).locator("img");
const expectMode = (page, mode) =>
  expect(stage(page)).toHaveAttribute("data-mode", mode, { timeout: 15_000 });

/** The file with three.js in it. */
const isScene = (url) => /\/kitScene-[^/]+\.js$/.test(url);

const turnOffWebgl = (page) =>
  page.addInitScript(() => {
    const { getContext } = HTMLCanvasElement.prototype;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return /webgl/.test(type) ? null : getContext.call(this, type, ...rest);
    };
  });

const watchDrawing = (page) =>
  page.addInitScript(() => {
    window.drawn = 0;
    const { clear } = WebGL2RenderingContext.prototype;
    WebGL2RenderingContext.prototype.clear = function (...rest) {
      window.drawn++;
      return clear.apply(this, rest);
    };
  });

function collectErrors(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  return errors;
}

test("has the approved facts, sections and links", async ({ page, request }) => {
  const html = await (await request.get(path)).text();
  expect(html).toContain(">Beyond the Sky</h1>");
  const errors = collectErrors(page);
  await page.goto(path);
  const main = page.getByRole("main");
  await expect(main.locator("dt")).toHaveText(["My role", "Built with", "Code"]);
  await expect(main.locator("dd")).toHaveText([
    "All layers",
    "Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL",
    "beyond-the-sky on GitHub",
  ]);
  await expect(main.locator("ol strong")).toHaveText(["Request", "Signed in?", "Allowed?", "Saved"]);
  const codeLinks = main.getByRole("link", { name: /View the code|GitHub/ });
  await expect(codeLinks).toHaveCount(3);
  for (const link of await codeLinks.all()) await expect(link).toHaveAttribute("href", code);

  await main.getByRole("link", { name: "How access works" }).click();
  await expect(page.getByRole("heading", { name: /What happens when an admin/ })).toBeInViewport();
  await expectMode(page, "live");
  expect(errors).toEqual([]);

  await main.getByRole("link", { name: "3D-wARdrobe" }).click();
  await expect(page).toHaveURL("/work/3d-wardrobe");
});

test("three.js is loaded on this page only", async ({ page, request }) => {
  const scenes = [];
  page.on("request", (entry) => isScene(entry.url()) && scenes.push(entry.url()));
  for (const other of [
    "/",
    "/work/atizan-ledger",
    "/work/nexpay",
    "/work/digitalhub-lms",
    "/work/3d-wardrobe",
    "/404.html",
  ]) {
    await page.goto(other, { waitUntil: "networkidle" });
    expect(scenes, other).toEqual([]);
    expect(await (await request.get(other)).text()).not.toContain("kitScene");
  }
  await page.goto(path);
  await expectMode(page, "live");
  expect(scenes).toHaveLength(1);
  expect(await (await request.get(scenes[0])).text()).toContain("WebGLRenderer");
});

test("a still picture holds the place until the kit is drawn", async ({ page }) => {
  let release;
  const held = new Promise((resolve) => {
    release = resolve;
  });
  await page.route(isScene, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto(path);
  await expectMode(page, "loading");
  await expect(still(page)).toBeVisible();
  await expect.poll(() => still(page).evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);

  // What the visitor does in the meantime counts.
  await page.getByRole("button", { name: "Put together" }).click();
  release();
  await expectMode(page, "live");
  await expect(still(page)).toBeHidden();
  await expect(canvas(page)).toBeVisible();
  await expect(caption(page)).toContainText(captions.whole);
});

test("without WebGL the still picture stays, and three.js is not downloaded", async ({ page }) => {
  await turnOffWebgl(page);
  const errors = collectErrors(page);
  const scenes = [];
  page.on("request", (entry) => isScene(entry.url()) && scenes.push(entry.url()));
  await page.goto(path, { waitUntil: "networkidle" });
  await expectMode(page, "still");
  await expect(still(page)).toBeVisible();
  await expect.poll(() => still(page).evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(canvas(page)).toHaveCount(0);
  await expect(caption(page)).toHaveText(captions.parts);
  await expect(slider(page)).toBeHidden();
  expect(scenes).toEqual([]);
  expect(errors).toEqual([]);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("the still picture also stays when three.js can't be loaded", async ({ page }) => {
  await page.route(isScene, (route) => route.abort());
  await page.goto(path);
  await expectMode(page, "still");
  await expect(still(page)).toBeVisible();
  await expect(slider(page)).toBeHidden();
});

test("the still picture steps in when the graphics card is taken away", async ({ page }) => {
  await page.goto(path);
  await expectMode(page, "live");
  await canvas(page).evaluate((element) => {
    window.graphics = element.getContext("webgl2").getExtension("WEBGL_lose_context");
    window.graphics.loseContext();
  });
  await expectMode(page, "still");
  await expect(still(page)).toBeVisible();
  await page.evaluate(() => window.graphics.restoreContext());
  await expectMode(page, "live");
});

test("the slider builds the site step by step, also by keyboard", async ({ page }) => {
  await page.goto(path);
  await expectMode(page, "live");
  await expect(caption(page)).toHaveText(
    `${captions.parts} Slide to put it together, or drag to look behind it.`,
  );
  const steps = [
    [20, captions.cabinet],
    [40, captions.checks],
    [70, captions.interface],
    [99, captions.whole],
  ];
  for (const [value, text] of steps) {
    await slider(page).fill(String(value));
    await expect(caption(page)).toContainText(text);
  }
  await slider(page).focus();
  await page.keyboard.press("Home");
  await expect(slider(page)).toHaveValue("0");
  await expect(caption(page)).toContainText(captions.parts);
  await page.keyboard.press("End");
  await expect(caption(page)).toContainText(captions.whole);
});

test("the buttons build the site and take it apart, moving the slider along", async ({ page }) => {
  await page.goto(path);
  await expectMode(page, "live");
  await page.getByRole("button", { name: "Put together" }).click();
  await expect(caption(page)).toContainText(captions.checks, { timeout: 15_000 });
  await expect(caption(page)).toContainText(captions.whole, { timeout: 15_000 });
  await expect(slider(page)).toHaveValue("100");
  await page.getByRole("button", { name: "In parts" }).click();
  await expect(slider(page)).toHaveValue("0", { timeout: 15_000 });
  await expect(caption(page)).toContainText(captions.parts);
});

test("nothing is drawn off screen or at rest", async ({ page }) => {
  // Short enough for the kit to leave the screen completely.
  await page.setViewportSize({ ...page.viewportSize(), height: 600 });
  await watchDrawing(page);
  await page.goto(path);
  await expectMode(page, "live");
  await page.waitForTimeout(800);
  const before = await page.evaluate(() => window.drawn);
  expect(before).toBeGreaterThan(0);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.drawn)).toBe(before);

  await page.getByRole("button", { name: "Put together" }).click();
  await page.evaluate(() => window.scrollTo({ top: 99_999, behavior: "instant" }));
  await expect(stage(page)).not.toBeInViewport();
  await page.waitForTimeout(300);
  const away = await page.evaluate(() => window.drawn);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.drawn)).toBe(away);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(caption(page)).toContainText(captions.whole, { timeout: 15_000 });
});

test("with reduced motion the kit jumps to where it is sent", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await watchDrawing(page);
  await page.goto(path);
  await expectMode(page, "live");
  await page.waitForTimeout(500);
  const before = await page.evaluate(() => window.drawn);
  await page.getByRole("button", { name: "Put together" }).click();
  await expect(caption(page)).toContainText(captions.whole);
  await expect(slider(page)).toHaveValue("100");
  await page.waitForTimeout(300);
  expect((await page.evaluate(() => window.drawn)) - before).toBeLessThanOrEqual(2);
});

test("passes axe", async ({ page }) => {
  await page.goto(path);
  await expectMode(page, "live");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("fits every width, with the kit clear of the text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const widths = isPhone() ? [320, 390, 760] : [761, 999, 1000, 1024, 1240, 1241, 1440, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    await expectMode(page, "live");
    const problems = await page.evaluate(() => {
      window.scrollTo(500, 0);
      const found = window.scrollX ? ["scrolls sideways"] : [];
      const box = (element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect();
      };
      const all = [...document.querySelectorAll("main :is(h1, h2, p, dd, li, button, input)")];
      for (const element of all) {
        const { left, right } = box(element);
        if (left < 0 || right > document.documentElement.clientWidth) {
          found.push(`off the page: ${element.textContent.slice(0, 25)}`);
        }
      }
      // The interface's name stands at the kit's left end.
      const [first, second, third] = [...document.querySelectorAll("[data-mode] > span")].map(box);
      for (const text of document.querySelectorAll("main > section:first-child :is(h1, p)")) {
        const { right, bottom, top } = box(text);
        if (first.left < right && first.top < bottom && first.bottom > top) {
          found.push(`under the text: ${text.textContent.slice(0, 25)}`);
        }
      }
      if (second.right > third.left && second.bottom > third.top && second.top < third.bottom) {
        found.push("two names overlap");
      }
      return found;
    });
    expect(problems, `at ${width}px`).toEqual([]);
  }
});

test("dragging turns the kit", async ({ page }) => {
  test.skip(isPhone());
  await page.goto(path);
  await expectMode(page, "live");
  const place = () =>
    stage(page)
      .locator("span")
      .first()
      .evaluate((label) => label.style.transform);
  const before = await place();
  await page.mouse.move(1000, 450);
  await page.mouse.down();
  await page.mouse.move(850, 480, { steps: 5 });
  await page.mouse.up();
  await expect.poll(place).not.toBe(before);
});

test("the arrow keys turn the kit too", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  await expectMode(page, "live");
  const kit = page.getByRole("application", { name: "The kit in 3D. The arrow keys turn it." });
  const place = () =>
    stage(page)
      .locator("span")
      .first()
      .evaluate((label) => label.style.transform);
  await page.getByRole("link", { name: "How access works" }).focus();
  await page.keyboard.press("Tab");
  await expect(kit).toBeFocused();
  await expect(kit).toHaveCSS("outline-style", "solid");

  const start = await place();
  for (const [there, back] of [
    ["ArrowRight", "ArrowLeft"],
    ["ArrowDown", "ArrowUp"],
  ]) {
    await page.keyboard.press(there);
    await expect.poll(place).not.toBe(start);
    await page.keyboard.press(back);
    await expect.poll(place).toBe(start);
  }
  // The page itself stays where it is.
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.keyboard.press("Tab");
  await expect(slider(page)).toBeFocused();
});

test("on a phone the title comes first, and swiping up over the kit scrolls the page", async ({
  page,
}) => {
  test.skip(!isPhone());
  await page.goto(path);
  await expectMode(page, "live");
  const [title, kit, controls] = await Promise.all(
    [page.getByRole("heading", { level: 1 }), stage(page), slider(page)].map((part) =>
      part.boundingBox(),
    ),
  );
  expect(title.y + title.height).toBeLessThan(kit.y);
  expect(kit.y + kit.height).toBeLessThanOrEqual(controls.y);

  const client = await page.context().newCDPSession(page);
  const send = (type, point) =>
    client.send("Input.dispatchTouchEvent", { type, touchPoints: point ? [point] : [] });
  await send("touchStart", { x: 200, y: 700 });
  for (let i = 1; i <= 8; i++) await send("touchMove", { x: 200 + i, y: 700 - i * 45 });
  await send("touchEnd");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
});
