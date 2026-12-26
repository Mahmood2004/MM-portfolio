import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const sides = {
  front: { button: "Front UI", caption: "From the front it’s an interface" },
  side: { button: "Side API", caption: "Same object from the side" },
  top: { button: "Above DB", caption: "Look down on the cut" },
  below: { button: "Below AI", caption: "Go underneath and there is the AI" },
};
const names = Object.keys(sides);

const isPhone = () => test.info().project.name === "phone";
const button = (page, side) => page.getByRole("button", { name: sides[side].button });
const object = (page) => page.getByRole("img", { name: /^A solid object/ });
const caption = (page) => page.locator("main section").first().locator("[aria-live]");

async function expectView(page, view) {
  for (const side of names) {
    await expect(button(page, side)).toHaveAttribute("aria-pressed", String(side === view));
  }
  await expect(caption(page)).toContainText(
    sides[view]?.caption ?? { open: "One application", free: "Keep turning" }[view],
  );
}

/** Opens the home page and waits until the object is drawn, which is when it can be used. */
async function openHome(page) {
  await page.goto("/");
  await expect
    .poll(() => object(page).evaluate((canvas) => canvas.width >= canvas.clientWidth))
    .toBe(true);
}

async function turnOffWebgl(page) {
  await page.addInitScript(() => {
    const { getContext } = HTMLCanvasElement.prototype;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return type === "webgl" ? null : getContext.call(this, type, ...rest);
    };
  });
}

/** Counts the pictures drawn, and keeps the angles of the last one. */
async function watchDrawing(page) {
  await page.addInitScript(() => {
    window.drawn = 0;
    const { uniform4f } = WebGLRenderingContext.prototype;
    WebGLRenderingContext.prototype.uniform4f = function (location, cosYaw, sinYaw, cosPitch, sinPitch) {
      window.drawn++;
      window.angle = [Math.atan2(sinYaw, cosYaw), Math.atan2(sinPitch, cosPitch)];
      return uniform4f.call(this, location, cosYaw, sinYaw, cosPitch, sinPitch);
    };
  });
}
const drawn = (page) => page.evaluate(() => window.drawn);
const angle = (page) => page.evaluate(() => window.angle);

async function expectAngle(page, [yaw, pitch]) {
  await expect
    .poll(async () => {
      const [currentYaw, currentPitch] = await angle(page);
      return Math.abs(currentYaw - yaw) + Math.abs(currentPitch - pitch);
    })
    .toBeLessThan(0.01);
}
const angles = {
  front: [0, 0],
  side: [-Math.PI / 2, 0],
  top: [0, Math.PI / 2],
  below: [0, -Math.PI / 2],
};

/** Sends real touches, so the browser itself decides between a swipe and a scroll. */
async function touch(page, from, to) {
  const client = await page.context().newCDPSession(page);
  const send = (type, point) =>
    client.send("Input.dispatchTouchEvent", { type, touchPoints: point ? [point] : [] });
  await send("touchStart", from);
  for (let i = 1; i <= 8; i++) {
    await send("touchMove", {
      x: from.x + ((to.x - from.x) * i) / 8,
      y: from.y + ((to.y - from.y) * i) / 8,
    });
  }
  await send("touchEnd");
}

test("the page's text and links are in the HTML", async ({ page, request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain("Mahmood Mohamad</h1>");
  await openHome(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mahmood Mohamad");
  const hero = page.locator("main section").first();
  await expect(hero.getByRole("link", { name: "See the work" })).toHaveAttribute("href", "#work");
  await expect(hero.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "href",
    "/Mahmood-Mohamad_CV.pdf",
  );
});

test("each button turns the object to its side, and back when pressed again", async ({ page }) => {
  await watchDrawing(page);
  await openHome(page);
  await expectView(page, "open");
  for (const side of names) {
    await button(page, side).click();
    await expectView(page, side);
    await expectAngle(page, angles[side]);
  }
  await button(page, "below").click();
  await expectView(page, "open");
  await expectAngle(page, [-0.66, 0.4]);
});

test("the buttons work by keyboard", async ({ page }) => {
  await openHome(page);
  await button(page, "front").focus();
  await page.keyboard.press("Tab");
  await expect(button(page, "side")).toBeFocused();
  await page.keyboard.press("Space");
  await expectView(page, "side");
});

test("the object sways at rest, and turns on from there without a jump", async ({ page }) => {
  await watchDrawing(page);
  await openHome(page);
  const start = await angle(page);
  await expect.poll(async () => Math.abs((await angle(page))[0] - start[0])).toBeGreaterThan(0.05);
  const [before, after] = await page.evaluate(async () => {
    const last = window.angle;
    const count = window.drawn;
    document.querySelector("[aria-pressed]").click();
    while (window.drawn === count) await new Promise(requestAnimationFrame);
    return [last, window.angle];
  });
  expect(Math.hypot(after[0] - before[0], after[1] - before[1])).toBeLessThan(0.1);
});

test("turn it for me visits every side and returns", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHome(page);
  await caption(page).evaluate((element) => {
    window.captions = [];
    new MutationObserver(() => window.captions.push(element.textContent)).observe(element, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
  await page.getByRole("button", { name: "Turn it for me" }).click();
  await expectView(page, "front");
  await expect(caption(page)).toContainText("One application", { timeout: 12_000 });
  await page.waitForTimeout(2500);
  await expectView(page, "open");
  const seen = await page.evaluate(() => window.captions);
  const order = [...names.map((side) => sides[side].caption), "One application"];
  expect(seen.map((text) => order.findIndex((start) => text.startsWith(start)))).toEqual([
    0, 1, 2, 3, 4,
  ]);
});

test("choosing a side stops turn it for me", async ({ page }) => {
  await openHome(page);
  await page.getByRole("button", { name: "Turn it for me" }).click();
  await button(page, "top").click();
  await page.waitForTimeout(2500);
  await expectView(page, "top");
});

test("nothing is drawn off screen or at rest", async ({ page }) => {
  await watchDrawing(page);
  await openHome(page);
  const drawsWithin = async (ms) => {
    const before = await drawn(page);
    await page.waitForTimeout(ms);
    return (await drawn(page)) - before;
  };
  expect(await drawsWithin(500)).toBeGreaterThan(3);

  await page.evaluate(() => document.getElementById("contact").scrollIntoView({ behavior: "instant" }));
  await page.waitForTimeout(200);
  expect(await drawsWithin(500)).toBe(0);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(200);
  expect(await drawsWithin(500)).toBeGreaterThan(3);

  await button(page, "front").click();
  await expectAngle(page, angles.front);
  await page.waitForTimeout(1000);
  expect(await drawsWithin(500)).toBe(0);
});

test("with reduced motion the object stands still and jumps between sides", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await watchDrawing(page);
  await openHome(page);
  await page.waitForTimeout(500);
  const before = await drawn(page);
  await page.waitForTimeout(500);
  expect(await drawn(page)).toBe(before);
  await button(page, "side").click();
  await expectAngle(page, angles.side);
  expect((await drawn(page)) - before).toBeLessThanOrEqual(2);
});

test("the object is also drawn where WebGL is turned off", async ({ page }) => {
  await turnOffWebgl(page);
  await openHome(page);
  await button(page, "front").click();
  await expectView(page, "front");
  // The ink of the letters UI, somewhere in the picture.
  await expect
    .poll(() =>
      object(page).evaluate((canvas) => {
        const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
        let ink = 0;
        for (let i = 0; i < data.length; i += 4) if (data[i + 3] === 255 && data[i] < 45) ink++;
        return ink / (canvas.width * canvas.height);
      }),
    )
    .toBeGreaterThan(0.03);
});

test("without WebGL, which is slow, the object is drawn once and then rests", async ({ page }) => {
  await turnOffWebgl(page);
  await page.addInitScript(() => {
    window.drawn = 0;
    const { clearRect } = CanvasRenderingContext2D.prototype;
    CanvasRenderingContext2D.prototype.clearRect = function (...rest) {
      window.drawn++;
      return clearRect.apply(this, rest);
    };
  });
  await openHome(page);
  await page.waitForTimeout(500);
  expect(await drawn(page)).toBe(1);
});

test("the hero passes axe", async ({ page }) => {
  await openHome(page);
  const results = await new AxeBuilder({ page }).include("main > section").analyze();
  expect(results.violations).toEqual([]);
});

test.describe("with a mouse", () => {
  test.beforeEach(() => {
    test.skip(isPhone());
  });

  async function drag(page, dx, dy) {
    await page.mouse.move(1000, 450);
    await page.mouse.down();
    await page.mouse.move(1000 + dx, 450 + dy, { steps: 6 });
    await page.mouse.up();
  }

  test("dragging turns the object, and it lines up when a side is near", async ({ page }) => {
    await watchDrawing(page);
    await openHome(page);
    await drag(page, 75, -45);
    await expectView(page, "front");
    await expectAngle(page, angles.front);
    await drag(page, -190, 0);
    await expectView(page, "side");
    await drag(page, 120, 60);
    await expectView(page, "free");
    await drag(page, 0, 400);
    await expectView(page, "top");
    await expectAngle(page, angles.top);
  });

  test("the object keeps clear of the text at every width", async ({ page }) => {
    // Only the picture drawn without WebGL can be read back. It is the same one.
    await turnOffWebgl(page);
    for (const width of [768, 999, 1000, 1024, 1240, 1241, 1366, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await openHome(page);
      await page.evaluate(() => document.fonts.ready);
      const gap = await page.evaluate(() => {
        const canvas = document.querySelector("main canvas");
        const range = document.createRange();
        range.selectNodeContents(document.querySelector("main h1"));
        const text = range.getBoundingClientRect();
        const area = canvas.getBoundingClientRect();
        if (area.top >= text.bottom) return 1;
        const { width, height } = canvas;
        const { data } = canvas.getContext("2d").getImageData(0, 0, width, height);
        for (let x = 0; x < width; x++) {
          for (let y = 0; y < height; y++) {
            if (data[(y * width + x) * 4 + 3]) {
              return area.left + (x * area.width) / width - text.right;
            }
          }
        }
        return Number.NaN;
      });
      expect(gap, `at ${width}px`).toBeGreaterThan(0);
    }
  });
});

test.describe("by touch", () => {
  test.beforeEach(() => {
    test.skip(!isPhone());
  });

  test("swiping sideways goes from side to side", async ({ page }) => {
    await openHome(page);
    await object(page).scrollIntoViewIfNeeded();
    const box = await object(page).boundingBox();
    const y = box.y + box.height / 2;
    const [left, right] = [
      { x: 90, y },
      { x: 300, y },
    ];
    for (const side of names) {
      await touch(page, right, left);
      await expectView(page, side);
    }
    await touch(page, left, right);
    await expectView(page, "top");
    await touch(page, { x: 200, y }, { x: 185, y });
    await expectView(page, "top");
  });

  test("swiping up over the object scrolls the page and leaves the object alone", async ({ page }) => {
    await openHome(page);
    const box = await object(page).boundingBox();
    await touch(page, { x: 200, y: box.y + 250 }, { x: 212, y: box.y - 100 });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
    await expectView(page, "open");
  });
});
