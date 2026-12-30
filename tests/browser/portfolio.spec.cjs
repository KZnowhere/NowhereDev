const { test, expect } = require("@playwright/test");

test.use({ contextOptions: { reducedMotion: "reduce" } });

async function checkLayout(page, width, height) {
  await page.setViewportSize({ width, height });
  // WebKit may report the previous breakpoint until it has applied the resize.
  await expect.poll(() => page.evaluate(() => [
    window.innerWidth, document.documentElement.scrollWidth,
  ])).toEqual([width, width]);
}

test("filter, switch views and read a case study without losing the selection", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View work" }).click();
  const work = page.locator("#projects");
  await expect(work.locator("article")).toHaveCount(5);
  await expect(work.locator("article h3")).toHaveText([
    "Isan Air Intelligence", "NowTuneUp", "NowInfo", "NowInsideStock", "FastFiles",
  ]);
  await expect(page.locator("#about a", { hasText: "NowIDK" })).toHaveAttribute("href", "https://nowidk.vercel.app/");
  await work.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(work.locator("article")).toHaveCount(1);
  await work.getByRole("button", { name: "List view" }).click();
  const trigger = work.getByRole("button", { name: /case study for NowTuneUp/ });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "NowTuneUp" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Source code" })).toHaveAttribute("href", /^https:\/\/github.com\/KZnowhere\//);
  await expect(dialog.getByRole("link", { name: "Visit site" })).toHaveAttribute("href", "https://nowtuneup.vercel.app/");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(work.getByRole("button", { name: "List view" })).toHaveAttribute("aria-pressed", "true");
  await work.getByRole("button", { name: "All", exact: true }).click();
  await work.getByRole("button", { name: "Grid view" }).click();
  await work.getByRole("button", { name: /case study for NowInsideStock/ }).click();
  const stock = page.getByRole("dialog", { name: "NowInsideStock" });
  await expect(stock.getByRole("link", { name: "Visit site" })).toHaveAttribute("href", "https://nowinsidestock.vercel.app/");
  await expect(stock.getByRole("link", { name: "Source code" })).toHaveAttribute("href", "https://github.com/KZnowhere/Nowhereinsidestock");
  await page.getByRole("button", { name: "Close case study" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("language and theme persist across navigation and narrow viewports", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation");
  await nav.getByRole("button", { name: "Switch to light mode" }).click();
  await nav.getByRole("button", { name: "TH", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  const menu = nav.getByRole("button", { name: "เปิดเมนู" });
  if (await menu.isVisible()) {
    await menu.click();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
  }
  const playground = nav.getByRole("link", { name: "Playground" });
  await expect(playground).toHaveAttribute("href", "https://nowidk.vercel.app/");
  await expect(playground).toHaveAttribute("target", "_blank");
  await expect(page.locator("#about a", { hasText: "NowIDK" })).toHaveAttribute("href", "https://nowidk.vercel.app/");
  // Existing bookmarks should still load the local experiments.
  await page.goto("/playground");
  await expect(page.getByTestId("experiment-gallery").locator("article")).toHaveCount(8);
  await checkLayout(page, 320, 700);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  if (await menu.isVisible()) await menu.click();
  await nav.getByRole("link", { name: "ผลงาน" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.getByRole("heading", { name: /ผลงานที่คัดสรร/ })).toBeInViewport();
  for (const width of [320, 390, 768, 1024, 1440]) {
    await checkLayout(page, width, 880);
  }
});

test("the reduced-motion sculpture starts paused and supports manual navigation", async ({ page }) => {
  await page.goto("/");
  const bar = page.getByRole("group", { name: "Sculpture controls" });
  expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true);
  await bar.getByRole("button", { name: "Previous shape" }).click();
  await expect(bar).toContainText("Infinity Loop");
  await bar.getByRole("button", { name: "Next shape" }).click();
  await expect(bar).toContainText("Particle Knot");
  await expect(bar.getByRole("button", { name: "Pause animation" })).toHaveCount(0);
});

test("local artwork remains visible and selectable without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith("webgl") ? null : getContext.call(this, type, ...args);
    };
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Next shape" }).click();
  await expect(page.locator(".sculpture-art")).toHaveCSS("background-image", /particles\/1\.webp/);
  await expect(page.getByRole("button", { name: /animation/ })).toHaveCount(0);
});
