import { expect, test } from "@playwright/test";

const address = "https://mm-portfolio-black.vercel.app";
const titles = {
  "/": "Mahmood Mohamad, Full Stack Developer",
  "/work/atizan-ledger": "Atizan Ledger, Mahmood Mohamad",
  "/work/nexpay": "NexPay, Mahmood Mohamad",
  "/work/digitalhub-lms": "DigitalHub LMS, Mahmood Mohamad",
  "/work/beyond-the-sky": "Beyond the Sky, Mahmood Mohamad",
  "/work/3d-wardrobe": "3D-wARdrobe, Mahmood Mohamad",
};
const paths = Object.keys(titles);

// Search engines and link previews read the HTML as it was built, and the screen size is the same to them.
test.use({ javaScriptEnabled: false });
test.beforeEach(() => test.skip(test.info().project.name === "phone"));

/** Every <meta> of the page by its name or property. Fails if one is there twice. */
async function readMeta(page) {
  const entries = await page
    .locator("meta[name], meta[property]")
    .evaluateAll((tags) =>
      tags.map((tag) => [tag.getAttribute("name") ?? tag.getAttribute("property"), tag.content]),
    );
  const meta = Object.fromEntries(entries);
  expect(Object.keys(meta)).toHaveLength(entries.length);
  return meta;
}

for (const path of paths) {
  test(`${path} describes itself to search engines and link previews`, async ({ page }) => {
    await page.goto(path);
    const url = address + path;
    await expect(page).toHaveTitle(titles[path]);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);

    const meta = await readMeta(page);
    expect(meta.description.length).toBeGreaterThan(50);
    expect(meta.description.length).toBeLessThan(160);
    expect(meta).toMatchObject({
      "og:type": "website",
      "og:site_name": "Mahmood Mohamad",
      "og:title": titles[path],
      "og:description": meta.description,
      "og:url": url,
      "og:image": `${address}/link-preview.png`,
      "twitter:card": "summary_large_image",
    });
    expect(meta["og:image:alt"]).toBeTruthy();
    expect(meta.robots).toBeUndefined();
  });
}

test("the preview picture has the size the pages promise", async ({ page, request }) => {
  await page.goto("/");
  const meta = await readMeta(page);
  const response = await request.get("/link-preview.png");
  expect(response.headers()["content-type"]).toBe(meta["og:image:type"]);
  const file = await response.body();
  // A PNG file starts with its width and height.
  expect(String(file.readUInt32BE(16))).toBe(meta["og:image:width"]);
  expect(String(file.readUInt32BE(20))).toBe(meta["og:image:height"]);
  expect(file.length).toBeLessThan(300_000);
});

test("the page-not-found page stays out of search results", async ({ page }) => {
  await page.goto("/work/does-not-exist");
  expect((await readMeta(page)).robots).toBe("noindex");
  await expect(page.locator('link[rel="canonical"], meta[property^="og:"]')).toHaveCount(0);
});

test("the sitemap lists every page, and robots.txt points to it", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.headers()["content-type"]).toContain("xml");
  const listed = [...(await sitemap.text()).matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => url);
  expect(listed).toEqual(paths.map((path) => address + path));

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${address}/sitemap.xml`);
  expect(robots).not.toContain("Disallow");
});

test("the home page says who it is about, in facts the page also shows", async ({ page }) => {
  await page.goto("/");
  const data = JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent(),
  );
  const [site, profile] = data["@graph"];
  expect(site).toEqual({ "@type": "WebSite", name: "Mahmood Mohamad", url: `${address}/` });
  expect(profile["@type"]).toBe("ProfilePage");
  const { name, jobTitle, alumniOf, sameAs } = profile.mainEntity;
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(name);
  await expect(main.getByText(jobTitle, { exact: true })).toBeVisible();
  await expect(main).toContainText(alumniOf.name);
  for (const url of sameAs) await expect(main.locator(`a[href="${url}"]`)).toHaveCount(1);
});
