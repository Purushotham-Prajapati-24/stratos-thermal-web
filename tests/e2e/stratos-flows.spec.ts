import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/technology",
  "/cutaway",
  "/defense",
  "/balloon-scope",
  "/validation",
  "/compare",
  "/glossary",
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

  test("shows the homepage 3D fallback, preserves technical content, and loads the viewer on request", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByText("Interactive 3D model · STRATOS-1.5U"),
    ).toBeVisible();
    await expect(page.getByTestId("stratos-3d-workbench")).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Open full CAD workstation" }),
    ).toHaveAttribute("href", "/cutaway");
    await expect(
      page.getByRole("button", { name: /Mode 2: Stratospheric Cold-Soak/i }),
    ).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "Load interactive 3D model" }).click();
    await expect(page.getByTestId("stratos-3d-workbench")).toBeVisible({
      timeout: 15000,
    });
  });

  test("interactive cutaway mode, heater sandbox, charts table, engineer attribution, and inquiry receipt work end-to-end", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByText("Pranay Rao", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Mechanical Engineer", { exact: true }).first()).toBeVisible();

    // Cutaway mode toggle & interactive 3D workbench controls
    await page.getByRole("button", { name: /Mode 1: Ascent Charging/i }).click();
    await expect(page.getByText("+15C to +30C Endothermic Melt")).toBeVisible();
    const workbench = page.getByTestId("stratos-3d-workbench");
    await expect(workbench).toBeVisible();
    await expect(workbench.locator("canvas")).toBeVisible();

    const treeBtnHome = workbench.locator(".cad-drawer-btn");
    if (await treeBtnHome.isVisible()) await treeBtnHome.click();
    await expect(
      workbench.locator('button[data-phase="liquid"]'),
    ).toHaveAttribute("aria-pressed", "true");

    // Verify dedicated /cutaway workstation controls
    await page.goto("/cutaway");
    const fullWorkbench = page.getByTestId("stratos-3d-workbench");
    await expect(fullWorkbench).toBeVisible();
    await expect(fullWorkbench.locator("canvas")).toBeVisible();

    const treeBtnFull = fullWorkbench.locator(".cad-drawer-btn");
    if (await treeBtnFull.isVisible()) await treeBtnFull.click();

    const insEye = fullWorkbench.getByRole("button", {
      name: /Hide outer insulation shell/i,
    });
    await insEye.click();
    await expect(
      fullWorkbench.getByRole("button", {
        name: /Show outer insulation shell/i,
      }),
    ).toHaveAttribute("aria-pressed", "false");

    const solidBtn = fullWorkbench.locator('button[data-phase="solid"]');
    const liquidBtn = fullWorkbench.locator('button[data-phase="liquid"]');
    await liquidBtn.click();
    await expect(liquidBtn).toHaveAttribute("aria-pressed", "true");
    await expect(solidBtn).toHaveAttribute("aria-pressed", "false");

    await fullWorkbench.getByLabel("Edges").uncheck();
    await expect(fullWorkbench.getByLabel("Edges")).not.toBeChecked();

    if (await treeBtnFull.isVisible()) await treeBtnFull.click();

    await fullWorkbench.locator('button[data-view="front"]').click();
    const perspBtn = fullWorkbench.locator('button[title="Toggle perspective (P)"]');
    await perspBtn.click();
    await expect(perspBtn).toHaveAttribute("aria-pressed", "true");

    await page.goto("/");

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
          "h1, h2, h3, p, a, button, label, span, th, td, dt, dd, summary, dfn, time",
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

    // Verify Light Mode stays active across all 9 routes and passes WCAG contrast checks
    for (const route of ROUTES) {
      await page.goto(route);
      await expect(html).toHaveAttribute("data-theme", "light");
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        "rgb(242, 241, 236)",
        { timeout: 12000 },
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
    await page.goto("/cutaway");
    await checkContrastOnPage();
  });

  test("delivers valid SEO metadata, OpenGraph cards, AEO/GEO DOM structures, JSON-LD, robots, sitemap, and llms.txt", async ({
    page,
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Disallow: /api/");
    expect(robotsBody).toContain("User-Agent: GPTBot");
    expect(robotsBody).toContain(
      "Sitemap: https://stratos.thermal.purush.dev/sitemap.xml",
    );
    expect(robotsBody).not.toContain("stratos-thermal-web.vercel.app");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapBody = await sitemapRes.text();
    expect(sitemapBody).toContain("https://stratos.thermal.purush.dev/technology");
    expect(sitemapBody).toContain("https://stratos.thermal.purush.dev/cutaway");
    expect(sitemapBody).toContain("https://stratos.thermal.purush.dev/validation");
    expect(sitemapBody).toContain("https://stratos.thermal.purush.dev/compare");
    expect(sitemapBody).toContain("https://stratos.thermal.purush.dev/glossary");
    expect(sitemapBody).not.toContain("stratos-thermal-web.vercel.app");

    const feedRes = await request.get("/feed.xml");
    expect(feedRes.status()).toBe(200);
    expect(feedRes.headers()["content-type"]).toContain("rss+xml");
    expect(await feedRes.text()).toContain("Stratos Thermal Technologies");

    const indexNowRes = await request.get("/7c4e9b2a1f8d4e60a3c5b9e2d1f7a408.txt");
    expect(indexNowRes.status()).toBe(200);
    expect((await indexNowRes.text()).trim()).toBe(
      "7c4e9b2a1f8d4e60a3c5b9e2d1f7a408",
    );

    const homeHeadersRes = await request.get("/");
    expect(homeHeadersRes.headers()["x-indexnow-key"]).toBe(
      "7c4e9b2a1f8d4e60a3c5b9e2d1f7a408",
    );

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    const llmsBody = await llmsRes.text();
    expect(llmsBody).toContain(
      "https://stratos.thermal.purush.dev/llms-full.txt",
    );
    expect(llmsBody).not.toContain("stratos-thermal-web.vercel.app");

    const llmsFullRes = await request.get("/llms-full.txt");
    expect(llmsFullRes.status()).toBe(200);
    const llmsFullBody = await llmsFullRes.text();
    expect(llmsFullBody).toContain("MATLAB");
    expect(llmsFullBody).not.toContain("stratos-thermal-web.vercel.app");

    const readmeHeaderRes = await request.get("/images/README.txt");
    expect(readmeHeaderRes.headers()["x-robots-tag"]).toContain("noindex");

    const seenTitles = new Set<string>();

    for (const route of ROUTES) {
      await page.goto(route);

      const title = await page.title();
      expect(title.length).toBeGreaterThanOrEqual(40);
      expect(title.length).toBeLessThanOrEqual(65);
      expect(seenTitles.has(title)).toBe(false);
      seenTitles.add(title);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      expect(canonical).toBe(
        route === "/"
          ? "https://stratos.thermal.purush.dev"
          : `https://stratos.thermal.purush.dev${route}`,
      );

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThanOrEqual(120);

      const ogImageHref = await page
        .locator('meta[property="og:image"]')
        .getAttribute("content");
      expect(ogImageHref).toBeTruthy();

      const ogUrl = new URL(ogImageHref!);
      const ogImgRes = await request.get(ogUrl.pathname);
      expect(ogImgRes.status()).toBe(200);
      expect(ogImgRes.headers()["content-type"]).toContain("image/png");

      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.locator("h2").count()).toBeGreaterThanOrEqual(2);
      expect(await page.locator("[data-aeo-summary='true']").count()).toBe(1);
      expect(await page.locator("dfn").count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[rel="author"]').count()).toBeGreaterThanOrEqual(
        1,
      );
      expect(await page.locator("time[datetime]").count()).toBeGreaterThanOrEqual(
        2,
      );
      expect(await page.locator("details summary").count()).toBeGreaterThanOrEqual(
        3,
      );

      if (route !== "/") {
        await expect(
          page.locator('nav[aria-label="Breadcrumb"]'),
        ).toBeVisible();
      }

      const jsonLdBlocks = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      expect(jsonLdBlocks.length).toBeGreaterThanOrEqual(2);
      const parsedTypes = new Set<string>();
      for (const raw of jsonLdBlocks) {
        const parsed = JSON.parse(raw) as {
          "@graph"?: Array<{ "@type"?: string }>;
        };
        for (const node of parsed["@graph"] ?? []) {
          if (node["@type"]) parsedTypes.add(node["@type"]);
        }
      }
      expect(parsedTypes.has("Organization")).toBe(true);
      expect(parsedTypes.has("BreadcrumbList")).toBe(route !== "/");
      expect(parsedTypes.has("FAQPage")).toBe(true);
    }
  });
});
