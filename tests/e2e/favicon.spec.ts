import { expect, test } from "@playwright/test";

const STATIC_ICONS = [
  "/favicon.ico",
  "/icon-48.png",
  "/icon-96.png",
  "/icon-192.png",
  "/apple-touch-icon.png",
  "/icon.svg",
] as const;

test("serves static favicon.ico and multi-size PNG icons cleanly without query hashes", async ({
  page,
  request,
}) => {
  for (const iconPath of STATIC_ICONS) {
    const res = await request.get(iconPath);
    expect(res.status(), `Expected 200 OK for ${iconPath}`).toBe(200);
  }

  await page.goto("/");

  const iconHrefs = await page
    .locator('head link[rel="icon"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));

  expect(iconHrefs.length).toBeGreaterThanOrEqual(4);
  for (const href of iconHrefs) {
    expect(href).not.toContain("?");
  }
  expect(iconHrefs).toContain("/favicon.ico");
  expect(iconHrefs).toContain("/icon-48.png");
  expect(iconHrefs).toContain("/icon-192.png");
});
