import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CAD_CALLOUTS,
  C_GYR,
  computeCalloutPlacements,
  L_GYR,
  PORT_R,
} from "@/lib/cutaway/callout-layout";
import { buildGyroid } from "@/lib/cutaway/gyroid-builder";

describe("TPMS Sheet Gyroid Builder & Callout Projector", () => {
  it("generates an indexed stepped cutaway sheet gyroid mesh with ~24% solid fraction", () => {
    const result = buildGyroid({
      h: 2.0,
      L: 12,
      t: 0.42,
      Xo: L_GYR.O + 0.02,
      Yo: L_GYR.OY + 0.02,
      Xi: L_GYR.I - 0.02,
      Yi: L_GYR.IY - 0.02,
      c: C_GYR + 0.02,
      Rp: PORT_R - 0.02,
      portY: -40,
      flip: false,
    });

    assert.ok(result.stats.verts > 5000);
    assert.ok(result.stats.tris > 5000);
    assert.equal(result.position.length, result.stats.verts * 3);
    assert.equal(result.normal.length, result.stats.verts * 3);
    assert.equal(result.color.length, result.stats.verts * 3);
    assert.equal(result.index.length, result.stats.tris * 3);

    assert.ok(
      result.stats.solidFrac > 0.15 && result.stats.solidFrac < 0.35,
      `Expected solidFrac around 0.24, received ${result.stats.solidFrac}`,
    );

    const nx = result.normal[0] ?? 0;
    const ny = result.normal[1] ?? 0;
    const nz = result.normal[2] ?? 0;
    const normLen = Math.hypot(nx, ny, nz);
    assert.ok(Math.abs(normLen - 1) < 0.02);
  });

  it("switches callouts to compact mode on narrow viewports and avoids HUD overlap on desktop", () => {
    const compactOut = computeCalloutPlacements({
      vw: 375,
      vh: 560,
      minScreenX: 90,
      maxScreenX: 285,
      hudRect: { l: 150, t: 52, r: 365, b: 120, vis: true },
      toolbarRect: { l: 10, t: 10, r: 365, b: 48, vis: true },
      legendRect: { l: 12, t: 430, r: 363, b: 548, vis: true },
      items: CAD_CALLOUTS.map((c, idx) => ({
        id: c.id,
        side: c.side,
        ax: idx % 2 === 0 ? 220 : 140,
        ay: 140 + idx * 45,
        w: 220,
        h: 48,
        facing: true,
        visible: true,
      })),
    });

    assert.equal(compactOut.compact, true);
    assert.equal(compactOut.items.length, 4);

    const desktopOut = computeCalloutPlacements({
      vw: 1120,
      vh: 640,
      minScreenX: 400,
      maxScreenX: 720,
      hudRect: { l: 838, t: 12, r: 1106, b: 360, vis: true },
      toolbarRect: { l: 260, t: 12, r: 780, b: 50, vis: true },
      legendRect: null,
      items: CAD_CALLOUTS.map((c, idx) => ({
        id: c.id,
        side: c.side,
        ax: c.side === "l" ? 430 : 690,
        ay: 160 + idx * 30,
        w: 220,
        h: 44,
        facing: true,
        visible: true,
      })),
    });

    assert.equal(desktopOut.compact, false);
    const rightItems = desktopOut.items.filter(
      (item) => item.id === 1 || item.id === 3,
    );
    assert.equal(rightItems.length, 2);
    assert.ok(rightItems[0]!.y >= 360 + 14);
    assert.ok(rightItems[1]!.y - rightItems[0]!.y >= 44 + 16);
  });
});
