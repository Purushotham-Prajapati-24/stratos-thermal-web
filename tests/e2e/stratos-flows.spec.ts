import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/technology",
  "/defense",
  "/balloon-scope",
  "/validation",
  "/contact",
];

test.describe("Stratos Thermal Web Platform Flows", () => {
  for (const route of ROUTES) {
    test(`renders ${route} cleanly without horizontal overflow or console errors`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const failedResponses: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("response", (res) => {
        if (res.status() >= 400) {
          failedResponses.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.goto(route);
      await expect(page.locator("h1").first()).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
        );
      });
      expect(hasHorizontalOverflow).toBe(false);
      expect(failedResponses).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }

  test("interactive cutaway mode, heater sandbox, charts table, engineer attribution, and inquiry receipt work end-to-end", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByText("Pranay Rao", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Mechanical Engineer", { exact: true }).first()).toBeVisible();

    // Cutaway mode toggle
    await page.getByRole("tab", { name: /Mode 1: Ascent Charging/i }).click();
    await expect(page.getByText("+15C to +30C Endothermic Melt")).toBeVisible();

    // Heater sandbox interaction
    const wattsSlider = page.locator("#legacy-heater-watts");
    await wattsSlider.fill("50");
    await wattsSlider.dispatchEvent("change");
    await expect(page.getByTestId("energy-saved-wh")).toContainText("Wh");

    // Validation telemetry charts & data table check
    await page.goto("/validation");
    await expect(page.locator("svg.recharts-surface").first()).toBeVisible();
    await page.getByRole("button", { name: "Data Table" }).click();
    await expect(page.getByRole("cell", { name: "58.0 s" })).toBeVisible();

    // Dossier form & engineer origin attribution
    await page.goto("/contact");
    await expect(page.getByText("Pranay Rao").first()).toBeVisible();
    await expect(page.getByText("Mechanical Engineer").first()).toBeVisible();
    await page.fill("#inquiry-name", "Vikramaditya Nair");
    await page.fill("#inquiry-org", "Hyderabad Aero Systems");
    await page.fill("#inquiry-email", "vikram@hyderabadaero.example");
    await page.fill(
      "#inquiry-envelope",
      "Need 1.5U containment for 35 km stratospheric telemetry payload at -60C.",
    );
    await page
      .locator("#dossier-console button[type='submit']")
      .click();

    await expect(page.getByTestId("dossier-receipt")).toBeVisible();
    await expect(page.getByTestId("dossier-receipt")).toContainText("STT-");
  });

  test("Light/Dark theme toggler switches palettes cleanly and passes WCAG contrast checks across routes", async ({
    page,
  }) => {
    test.setTimeout(60000);
    await page.goto("/");

    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");

    // Toggle to Light Mode and wait for CSS color transition to complete
    await page.getByTestId("theme-toggle").click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(242, 241, 236)",
    );

    const checkContrastOnPage = async () => {
      const lowContrastElements = await page.evaluate(() => {
        const parseRgb = (str: string) => {
          const m = str.match(
            /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/,
          );
          if (!m) return null;
          return {
            r: Number(m[1]),
            g: Number(m[2]),
            b: Number(m[3]),
            a: m[4] !== undefined ? Number(m[4]) : 1,
          };
        };

        const relLum = (c: { r: number; g: number; b: number }) => {
          const lin = [c.r, c.g, c.b].map((ch) => {
            const s = ch / 255;
            return s <= 0.03928
              ? s / 12.92
              : Math.pow((s + 0.055) / 1.055, 2.4);
          });
          return 0.2126 * lin[0]! + 0.7152 * lin[1]! + 0.0722 * lin[2]!;
        };

        const contrast = (
          a: { r: number; g: number; b: number },
          b: { r: number; g: number; b: number },
        ) => {
          const l1 = relLum(a);
          const l2 = relLum(b);
          return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        };

        const getEffectiveBg = (el: Element) => {
          const layers: { r: number; g: number; b: number; a: number }[] = [];
          let cur: Element | null = el;
          while (cur) {
            const parsed = parseRgb(getComputedStyle(cur).backgroundColor);
            if (parsed && parsed.a > 0) {
              layers.unshift(parsed);
              if (parsed.a >= 0.99) break;
            }
            cur = cur.parentElement;
          }
          const isLightTheme =
            document.documentElement.getAttribute("data-theme") === "light";
          let out = isLightTheme
            ? { r: 242, g: 241, b: 236 }
            : { r: 11, g: 12, b: 14 };
          for (const layer of layers) {
            const a = layer.a;
            out = {
              r: Math.round(layer.r * a + out.r * (1 - a)),
              g: Math.round(layer.g * a + out.g * (1 - a)),
              b: Math.round(layer.b * a + out.b * (1 - a)),
            };
          }
          return out;
        };

        const failures: string[] = [];
        const nodes = document.querySelectorAll(
          "h1, h2, h3, p, a, button, label, span, th, td, dt, dd",
        );

        for (const el of nodes) {
          const style = getComputedStyle(el);
          if (
            style.display === "none" ||
            style.visibility === "hidden" ||
            Number(style.opacity) < 0.5
          ) {
            continue;
          }
          const rect = el.getBoundingClientRect();
          // Skip sr-only visually hidden skip links (1px x 1px clip)
          if (rect.width <= 2 || rect.height <= 2) continue;
          const text = (el.textContent || "").trim();
          if (!text) continue;

          const fg = parseRgb(style.color);
          const bg = getEffectiveBg(el);
          if (!fg || !bg) continue;

          const ratio = contrast(fg, bg);
          const fontSize = parseFloat(style.fontSize);
          const minRequired = fontSize >= 18 ? 3.0 : 4.5;
          if (ratio < minRequired) {
            failures.push(
              `${el.tagName}("${text.slice(0, 30)}") contrast=${ratio.toFixed(2)} fg=${style.color} bg=rgb(${bg.r},${bg.g},${bg.b})`,
            );
          }
        }
        return failures;
      });

      expect(lowContrastElements).toEqual([]);
    };

    // Verify Light Mode stays active across all 6 routes and passes WCAG contrast checks
    for (const route of [
      "/",
      "/technology",
      "/defense",
      "/balloon-scope",
      "/validation",
      "/contact",
    ]) {
      await page.goto(route);
      await expect(html).toHaveAttribute("data-theme", "light");
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        "rgb(242, 241, 236)",
      );
      await checkContrastOnPage();
    }

    // Toggle back to Dark Mode and verify contrast parity
    await page.getByTestId("theme-toggle").click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(11, 12, 14)",
    );
    await checkContrastOnPage();
  });
});
