import { expect, test } from "@playwright/test";

const paths = [
  "/",
  "/work/atizan-ledger",
  "/work/nexpay",
  "/work/digitalhub-lms",
  "/work/beyond-the-sky",
  "/work/3d-wardrobe",
  "/404.html",
];
const built = "http://localhost:4173";
const dev = "http://localhost:4174";

// These tests set their own sizes, so one of the two projects is enough.
test.skip(() => test.info().project.name === "phone");
test.use({ contextOptions: { reducedMotion: "reduce" } });

async function open(page, address, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(address);
  await page.evaluate(() => document.fonts.ready);
}

/** Where every heading, paragraph, picture, link and button stands. */
const positions = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("section, h1, h2, h3, p, img, a, button, li")].map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return `${element.tagName} ${[x, y, width, height].map(Math.round).join(" ")}`;
    }),
  );

for (const path of paths) {
  test(`${path} looks the same in "npm run dev" as when built`, async ({ page }) => {
    for (const width of [1440, 390]) {
      await open(page, built + path, width);
      const expected = await positions(page);
      await open(page, dev + path, width);
      // The development server adds its styles from a script.
      await expect.poll(() => positions(page)).toEqual(expected);
    }
  });

  test(`${path} keeps its text inside the page at every width`, async ({ page }) => {
    for (const width of [320, 360, 390, 480, 600, 760, 768, 900, 1024, 1240, 1440, 1920]) {
      await open(page, built + path, width);
      const outside = await page.evaluate(() => {
        const found = [];
        const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) {
          const element = texts.currentNode.parentElement;
          // The drawings have their own tests: they are tilted, and some reach past the page on purpose.
          if (!texts.currentNode.data.trim() || element.closest("[role=img], [aria-hidden=true]")) continue;
          if (!element.checkVisibility({ visibilityProperty: true })) continue;
          const range = document.createRange();
          range.selectNodeContents(texts.currentNode);
          const { left, right, width: size } = range.getBoundingClientRect();
          if (size > 1 && (left < 7 || right > innerWidth - 7)) found.push(texts.currentNode.data);
        }
        return found;
      });
      expect(outside, `at ${width}px`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test("the hero's object is never cut off", async ({ page }) => {
  // Lets the test read the picture after it is drawn.
  await page.addInitScript(() => {
    const { getContext } = HTMLCanvasElement.prototype;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      return getContext.call(this, type, { ...options, preserveDrawingBuffer: true });
    };
  });
  for (const width of [320, 390, 480, 600, 760, 820, 999, 1024, 1240, 1440]) {
    await open(page, built, width);
    const canvas = page.getByRole("img", { name: /^A solid object/ });
    /** Whether anything is drawn: anywhere, then along the top, the bottom, the left and the right. */
    const drawn = () =>
      canvas.evaluate((element) => {
        const copy = document.createElement("canvas");
        copy.width = element.width;
        copy.height = element.height;
        const context = copy.getContext("2d");
        context.drawImage(element, 0, 0);
        const { width, height } = copy;
        return [
          [0, 0, width, height],
          [0, 0, width, 1],
          [0, height - 1, width, 1],
          [0, 0, 1, height],
          [width - 1, 0, 1, height],
        ].map((part) => context.getImageData(...part).data.some(Boolean));
      });
    await expect.poll(async () => (await drawn())[0]).toBe(true);
    expect(await drawn(), `at ${width}px`).toEqual([true, false, false, false, false]);
  }
});

test("the names of the layers fit in their boxes", async ({ page }) => {
  for (const width of [320, 360, 390, 760, 820, 1024, 1440]) {
    await open(page, built, width);
    for (const name of ["Screen: Next.js", "API: Next.js", "Data: PostgreSQL"]) {
      const spare = await page
        .getByText(name, { exact: true })
        .evaluate((element) => element.clientWidth - element.scrollWidth);
      expect(spare, `${name} at ${width}px`).toBeGreaterThanOrEqual(0);
    }
  }
});

test("the corridor has its walls at every width", async ({ page }) => {
  for (const width of [390, 820, 1440]) {
    await open(page, built, width);
    const corridor = page.getByRole("img", { name: /^A corridor/ });
    await expect(corridor.locator("[class*=Wall]")).toHaveCount(2);
    for (const wall of await corridor.locator("[class*=Wall]").all()) await expect(wall).toBeVisible();
  }
});

test("only files whose names change with their content are kept for a year", async ({ page, request }) => {
  const files = new Set();
  page.on("response", (response) => files.add(new URL(response.url()).pathname));
  for (const path of paths) await page.goto(built + path, { waitUntil: "networkidle" });
  const assets = [...files].filter((file) => file.startsWith("/assets/"));
  expect(assets.length).toBeGreaterThan(20);

  for (const file of assets) {
    expect(file).toMatch(/-[\w-]{8}\.\w+$/);
    const { "cache-control": cache } = (await request.get(file)).headers();
    expect(cache, file).toBe("public, max-age=31536000, immutable");
  }
  for (const file of [
    ...paths,
    "/sitemap.xml",
    "/robots.txt",
    "/favicon.ico",
    "/link-preview.png",
    "/Mahmood-Mohamad_CV.pdf",
  ]) {
    const { "cache-control": cache } = (await request.get(file)).headers();
    expect(cache ?? "", file).not.toContain("immutable");
  }
});
