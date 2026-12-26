import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const projects = [
  { name: "Atizan Ledger", path: "/work/atizan-ledger" },
  { name: "NexPay", path: "/work/nexpay" },
  { name: "DigitalHub LMS", path: "/work/digitalhub-lms" },
  { name: "Beyond the Sky", path: "/work/beyond-the-sky" },
  { name: "3D-wARdrobe", path: "/work/3d-wardrobe" },
];

const isPhone = () => test.info().project.name === "phone";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // The hero's canvas gets its size when the page's scripts are running.
  await expect
    .poll(() => page.locator("canvas").evaluate((canvas) => canvas.width >= canvas.clientWidth))
    .toBe(true);
});

test("the sections come in the approved order", async ({ page }) => {
  await expect(page.locator("main h1")).toHaveText(["Mahmood Mohamad"]);
  await expect(page.locator("main h2").filter({ visible: true })).toHaveText([
    "NexPay",
    "More projects",
    "Experience",
    "People meet the product. Never the code.",
    "What I work with",
    /^You bring the top\.\s+I’ll build what holds it\sup\.$/,
  ]);
});

test("the corridor walks to each project", async ({ page }) => {
  const work = page.locator("#work");
  const floor = page.getByRole("img", { name: /^A corridor/ }).locator("> div").first();
  const places = new Set();
  for (const { name, path } of projects) {
    const button = work.getByRole("button", { name });
    await button.click();
    await expect(work.locator("[aria-pressed=true]")).toHaveText([name]);
    await expect(work.getByRole("heading")).toHaveText([name]);
    await expect(work.getByRole("link")).toHaveAttribute("href", path);
    places.add(await floor.evaluate((element) => getComputedStyle(element).transform));
  }
  expect(places.size).toBe(projects.length);
});

test("every case study is linked in the page's HTML and opens", async ({ page, request }) => {
  const html = await (await request.get("/")).text();
  for (const { name, path } of projects) {
    expect(html).toContain(`href="${path}"`);
    expect((await request.get(path)).status()).toBe(200);
    await expect(page.locator(`#work a[href="${path}"]`), name).toHaveCount(1);
  }
});

test("every picture loads", async ({ page }) => {
  for (const image of await page.locator("main img").all()) {
    await image.evaluate((element) => element.scrollIntoView({ block: "center" }));
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }
});

test("the experience has the confirmed facts", async ({ page }) => {
  const section = page.locator("#experience");
  await expect(section.locator("h3")).toHaveText([
    "RADIKALFull Stack Web Developer",
    "The Digital HubFull Stack Web Development Intern",
    "Self-employedFreelance Web Developer",
    "StoreZonWeb Developer (Frontend and Backend)",
  ]);
  await expect(section).not.toContainText("(Internship)");
  await expect(section).toContainText("September–November 2025");
  await expect(section).toContainText("more than 50% faster page loading");
  await expect(section).toContainText("frontend unit and E2E tests");
  await expect(section).toContainText("Express, NestJS and Django");
});

test("each skills button raises its layer", async ({ page }) => {
  const layers = {
    Screen: ["React.js", "Next.js", "Angular", "Vue.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "HTML"],
    Server: ["Node.js", "Express.js", "NestJS", "Fastify", "Django", "FastAPI", "Python"],
    Data: ["PostgreSQL", "MongoDB", "Prisma"],
    Tools: ["Git", "GitHub"],
  };
  const group = page.getByRole("group", { name: "Choose a layer" });
  await expect(group.locator("[aria-pressed=true]")).toContainText("Screen");
  for (const [name, skills] of Object.entries(layers)) {
    const button = group.getByRole("button", { name });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(group.locator("[aria-pressed=true]")).toHaveCount(1);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const list = page.getByRole("list").filter({ has: page.getByText(skills[0], { exact: true }) }).last();
    await expect(list.getByRole("listitem")).toHaveText(skills);
    // Raised means nothing covers it: a logo is what you point at in its own place.
    const uncovered = await list.evaluate((element) => {
      element.scrollIntoView({ block: "center" });
      return [...element.children].every((item) => {
        const box = item.querySelector("b").getBoundingClientRect();
        return item.contains(
          document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2),
        );
      });
    });
    expect(uncovered, name).toBe(true);
  }
});

test("every skill has its logo", async ({ page }) => {
  const logos = page.locator("li svg use");
  await expect(logos).toHaveCount(21);
  // A logo that is missing from the file of drawings has no size.
  await expect
    .poll(() => logos.evaluateAll((all) => Math.min(...all.map((logo) => logo.getBBox().width))))
    .toBeGreaterThan(5);
});

test.describe("contact", () => {
  test.beforeEach(async ({ page }) => {
    await page.evaluate(() => {
      window.opened = [];
      HTMLAnchorElement.prototype.click = function () {
        window.opened.push(this.href);
      };
    });
  });
  const send = (page) => page.getByRole("button", { name: "Put it on top" }).click();
  const field = (page) => page.getByLabel("One line is enough.");
  const opened = (page) => page.evaluate(() => window.opened);

  test("opens the email app with the visitor's words, and sends nothing itself", async ({ page }) => {
    const requests = [];
    page.on("request", (request) => {
      // Pictures further up the page may still be loading.
      if (request.resourceType() !== "image") requests.push(request.url());
    });
    await field(page).fill("  A shop & a café?\nTwo lines, 100% mine. مرحبا  ");
    await send(page);
    await expect.poll(() => opened(page)).toHaveLength(1);

    const link = new URL((await opened(page))[0]);
    expect(link.protocol).toBe("mailto:");
    expect(link.pathname).toBe("mahmoudnasermhmd@gmail.com");
    const values = Object.fromEntries(
      link.search
        .slice(1)
        .split("&")
        .map((part) => part.split("=").map(decodeURIComponent)),
    );
    expect(values).toEqual({
      subject: "An idea",
      body: "A shop & a café?\r\nTwo lines, 100% mine. مرحبا",
    });
    expect(requests).toEqual([]);
    await expect(page).toHaveURL("/");
    await expect(field(page)).toHaveValue(/A shop & a café/);
  });

  test("an empty sheet asks for words instead", async ({ page }) => {
    await field(page).fill("   ");
    await send(page);
    await expect(field(page)).toBeFocused();
    await page.waitForTimeout(600);
    expect(await opened(page)).toEqual([]);
  });

  test("the address and links are there without an email app", async ({ page }) => {
    const contact = page.locator("#contact");
    for (const [name, href] of [
      ["mahmoudnasermhmd@gmail.com", "mailto:mahmoudnasermhmd@gmail.com"],
      ["LinkedIn", "https://www.linkedin.com/in/mahmood-mohamad/"],
      ["GitHub", "https://github.com/Mahmood2004"],
      ["Download CV", "/Mahmood-Mohamad_CV.pdf"],
    ]) {
      await expect(contact.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});

test("the home page passes axe", async ({ page }) => {
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("text and pictures keep clear of each other at every width", async ({ page }) => {
  test.skip(isPhone(), "The sizes between phone and desktop are checked once.");
  for (const width of [768, 999, 1000, 1024, 1239, 1240, 1253, 1254, 1379, 1380, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    const clashes = await page.evaluate(() => {
      const box = (element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect();
      };
      const overlap = (a, b) =>
        a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      const found = [];
      const photo = document.querySelector("#about img").getBoundingClientRect();
      for (const text of document.querySelectorAll("#about p")) {
        if (overlap(box(text), photo)) found.push(`photo and "${text.textContent.slice(0, 20)}"`);
      }
      const choices = document.querySelector("[aria-label='Choose a layer']");
      const sheet = document.querySelector("[style*='--order']").getBoundingClientRect();
      for (const element of [choices, choices.previousElementSibling]) {
        if (overlap(box(element), sheet)) found.push("skills and their layer");
      }
      if (sheet.right > document.documentElement.clientWidth) found.push("layer off screen");
      return found;
    });
    expect(clashes, `at ${width}px`).toEqual([]);
  }
});
