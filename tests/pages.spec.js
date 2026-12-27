import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const caseStudies = [
  { path: "/work/atizan-ledger", heading: "Atizan Ledger" },
  { path: "/work/nexpay", heading: "NexPay" },
  { path: "/work/digitalhub-lms", heading: "DigitalHub LMS" },
  { path: "/work/beyond-the-sky", heading: "Beyond the Sky" },
  { path: "/work/3d-wardrobe", heading: "3D-wARdrobe" },
];
const notFound = { path: "/404.html", heading: "There is no page on this layer" };

/** Collects script errors. Blocked downloads, such as an offline web font, don't count. */
function collectErrors(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
      errors.push(message.text());
    }
  });
  return errors;
}

test.describe("HTML made at build time", () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, heading } of [...caseStudies, notFound]) {
    test(`${path} has its own title, description and heading`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(page).toHaveTitle(/, Mahmood Mohamad$/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
    });
  }

  test("every page has a different title and description", async ({ page }) => {
    const seen = new Set();
    const paths = ["/", ...caseStudies.map(({ path }) => path), notFound.path];
    for (const path of paths) {
      await page.goto(path);
      seen.add(await page.title());
      seen.add(await page.locator('meta[name="description"]').getAttribute("content"));
    }
    expect(seen.size).toBe(paths.length * 2);
  });
});

for (const { path, heading } of [...caseStudies, notFound]) {
  test(`${path} starts without errors and passes axe`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    expect(errors).toEqual([]);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test("addresses also work with a trailing slash", async ({ page }) => {
  await page.goto("/work/nexpay/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("NexPay");
});

test("unknown addresses show the page-not-found page with a 404 status", async ({ page }) => {
  const response = await page.goto("/work/does-not-exist");
  expect(response.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(notFound.heading);
});

test("fonts and everything else come from the site itself", async ({ page }) => {
  const elsewhere = [];
  page.on("request", (request) => {
    if (!request.url().startsWith("http://localhost:4173/")) elsewhere.push(request.url());
  });
  for (const path of ["/", "/work/nexpay", "/404.html"]) {
    await page.goto(path);
    const loaded = await page.evaluate(async () => {
      const fonts = ["700 16px 'Schibsted Grotesk'", "400 16px 'IBM Plex Sans Condensed'"];
      return (await Promise.all(fonts.map((font) => document.fonts.load(font)))).flat().length;
    });
    expect(loaded).toBe(2);
  }
  expect(elsewhere).toEqual([]);
});

test("every CV link opens the supplied file", async ({ page, request }) => {
  await page.goto("/");
  const links = await page
    .locator("a", { hasText: "CV" })
    .evaluateAll((all) => all.map((link) => link.getAttribute("href")));
  // The header, the phone menu, the hero, the contact section and the footer.
  expect(links).toEqual(Array(5).fill("/Mahmood-Mohamad_CV.pdf"));

  const response = await request.get(links[0]);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect(createHash("md5").update(await response.body()).digest("hex")).toBe(
    "be79863c19970a72cd703084331397eb",
  );
});

test("the favicon is the original file", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.ico");
  const file = await (await request.get("/favicon.ico")).body();
  expect(createHash("md5").update(file).digest("hex")).toBe("235bdd6049f953602089f124b25abfe6");
});

test("the home page has every section the menu points to", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mahmood Mohamad");
  for (const id of ["work", "experience", "about", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});
