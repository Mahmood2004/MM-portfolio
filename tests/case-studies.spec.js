import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const nexPayCode = "https://github.com/Mahmood2004/NexPay-Frontend";
const lmsCode = "https://github.com/Mahmood2004/LMS-Frontend";

const pages = [
  {
    path: "/work/atizan-ledger",
    name: "Atizan Ledger",
    facts: {
      "My role": "Full Stack Web Developer at RADIKAL",
      Period: "June–December 2026",
      "My focus": "Frontend, plus parts of the backend with the team",
      "Built with": "Angular, React Native, TypeScript, NestJS, Node.js, PostgreSQL",
    },
    headings: ["From harvest to stall", "Screen", "API", "Data", "Around the code"],
    pictures: 0,
    next: ["NexPay", "/work/nexpay"],
  },
  {
    path: "/work/nexpay",
    name: "NexPay",
    facts: {
      "My role": "Frontend, with some backend contribution",
      Team: "Backend and AI service are team work",
      Status: "Not finished",
      Code: "NexPay-Frontend on GitHub",
    },
    headings: ["Screen", "API", "Data", "AI"],
    pictures: 4,
    code: nexPayCode,
    next: ["DigitalHub LMS", "/work/digitalhub-lms"],
  },
  {
    path: "/work/digitalhub-lms",
    name: "DigitalHub LMS",
    facts: {
      "My role": "Frontend",
      Team: "Backend and AI service are team work",
      Status: "Not finished",
      Code: "LMS-Frontend on GitHub",
    },
    headings: ["Three dashboards, one app", "The part I built"],
    pictures: 5,
    code: lmsCode,
    next: ["Beyond the Sky", "/work/beyond-the-sky"],
  },
  {
    path: "/work/3d-wardrobe",
    name: "3D-wARdrobe",
    facts: {
      "My role": "Frontend Developer",
      Project: "Team project, 2024",
      "Built with": "React, Node.js, Express, MongoDB",
    },
    headings: ["Try it on first"],
    pictures: 1,
    next: ["Atizan Ledger", "/work/atizan-ledger"],
  },
];

const isPhone = () => test.info().project.name === "phone";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

for (const { path, name, facts, headings, pictures, code, next } of pages) {
  test.describe(name, () => {
    test("has the approved facts, sections and links", async ({ page, request }) => {
      const html = await (await request.get(path)).text();
      expect(html).toContain(`>${name}</h1>`);

      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
      await page.goto(path);

      await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
      await expect(page.locator("main dt")).toHaveText(Object.keys(facts));
      await expect(page.locator("main dd")).toHaveText(Object.values(facts));
      const titles = await page
        .locator("main h2")
        .filter({ visible: true })
        .evaluateAll((all) => all.map((heading) => heading.firstChild.textContent));
      expect(titles).toEqual(headings);

      const codeLinks = page.locator("main").getByRole("link", { name: /GitHub|View my/ });
      await expect(codeLinks).toHaveCount(code ? 2 : 0);
      for (const link of await codeLinks.all()) await expect(link).toHaveAttribute("href", code);

      expect(errors).toEqual([]);
      await page.getByRole("link", { name: next[0], exact: true }).click();
      await expect(page).toHaveURL(next[1]);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(next[0]);
    });

    test("loads every picture, each with a description", async ({ page }) => {
      await page.goto(path);
      const images = page.locator("main img");
      await expect(images).toHaveCount(pictures);
      for (const image of await images.all()) {
        await image.evaluate((element) => element.scrollIntoView({ block: "center" }));
        await expect
          .poll(() => image.evaluate((element) => element.naturalWidth))
          .toBeGreaterThan(0);
      }
      for (const image of await page.locator("main figure img").all()) {
        await expect(image).toHaveAttribute("alt", /\w+/);
      }
    });

    test("passes axe", async ({ page }) => {
      await page.goto(path);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });

    test("fits every width", async ({ page }) => {
      const widths = isPhone() ? [320, 390, 760] : [761, 999, 1000, 1179, 1180, 1279, 1380, 1920];
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const problems = await page.evaluate(() => {
          window.scrollTo(500, 0);
          const found = window.scrollX ? ["scrolls sideways"] : [];
          const boxes = [...document.querySelectorAll("main :is(h1, h2, h3, p, dd, li, button, figcaption)")]
            .filter((element) => element.getClientRects().length)
            .map((element) => {
              const range = document.createRange();
              range.selectNodeContents(element);
              return [element, range.getBoundingClientRect()];
            });
          for (const [element, a] of boxes) {
            const text = element.textContent.slice(0, 25);
            if (a.left < 0 || a.right > document.documentElement.clientWidth) {
              found.push(`off the page: ${text}`);
            }
            for (const [other, b] of boxes) {
              if (element === other || element.contains(other) || other.contains(element)) continue;
              if (
                a.left < b.right - 1 &&
                b.left < a.right - 1 &&
                a.top < b.bottom - 1 &&
                b.top < a.bottom - 1
              ) {
                found.push(`overlap: ${text} / ${other.textContent.slice(0, 25)}`);
              }
            }
          }
          return found;
        });
        expect(problems, `at ${width}px`).toEqual([]);
      }
    });
  });
}

test("the Atizan Ledger page shows its path in four places, and no product screens", async ({
  page,
}) => {
  await page.goto("/work/atizan-ledger");
  await expect(page.locator("main ol h3")).toHaveText([
    "Producer",
    "Processing facility",
    "Local point",
    "Vendor",
  ]);
  await expect(page.locator("main ol").getByRole("img")).toHaveCount(4);
  await expect(page.locator("main :is(img, a[href*='github'])")).toHaveCount(0);
});

test("the LMS layers explain themselves one at a time", async ({ page }) => {
  await page.goto("/work/digitalhub-lms");
  const section = page.getByRole("region", { name: "The four layers of DigitalHub LMS" });
  const buttons = section.getByRole("button");
  const seeThrough = () =>
    section
      .locator("[data-level]")
      .evaluateAll((layers) =>
        layers
          .filter((layer) => getComputedStyle(layer).backgroundColor === "rgba(0, 0, 0, 0)")
          .map((layer) => Number(layer.dataset.level))
          .sort(),
      );

  await expect(section.locator("[aria-pressed=true]")).toHaveCount(0);
  await expect(section.getByRole("heading")).toHaveText("Three dashboards, one app");
  expect(await seeThrough()).toEqual([]);

  const steps = [
    ["Screen", "Three dashboards, one app", []],
    ["API", "Every click is checked", [1]],
    ["Data", "What stays between visits", [1, 2]],
    ["AI", "Answers from course material", [1, 2, 3]],
  ];
  for (const [i, [name, title, outlines]] of steps.entries()) {
    await expect(buttons.nth(i)).toContainText(name);
    await buttons.nth(i).focus();
    await page.keyboard.press("Enter");
    await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true");
    await expect(section.locator("[aria-pressed=true]")).toHaveCount(1);
    await expect(section.getByRole("heading")).toHaveText(title);
    await expect.poll(seeThrough).toEqual(outlines);
  }
});
