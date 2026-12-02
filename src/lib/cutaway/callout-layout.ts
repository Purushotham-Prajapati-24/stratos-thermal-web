import type { CalloutSpec } from "@/lib/cutaway/types";

export const C_INS = -14;
export const C_GYR = -6;
export const C_PLT = 0;
export const PORT_R = 13.5;

export interface LayerDimensions {
  O: number;
  OY: number;
  I: number;
  IY: number;
  c: number;
  portR: number;
  k?: number;
}

export const L_GYR: LayerDimensions = {
  O: 38,
  OY: 63,
  I: 26,
  IY: 51,
  c: C_GYR,
  portR: PORT_R,
};

export const L_PLT: LayerDimensions = {
  O: 26,
  OY: 51,
  I: 24,
  IY: 49,
  c: C_PLT,
  portR: PORT_R,
};

export const CAD_CALLOUTS: readonly CalloutSpec[] = [
  {
    id: 1,
    title: "Outer EPE Thermal Insulation Barrier",
    subtitle: "Composite skin 0.8 · EPE foam 8.2 · aerogel 3.0 mm",
    anchor: [43.5, 44, C_INS],
    normal: [0, 0, 1],
    side: "r",
    layer: "ins",
  },
  {
    id: 2,
    title: "Al 3003 TPMS Gyroid Core + Macro-PCM (220 kJ/kg)",
    subtitle: "Sheet gyroid · 12 mm cell · paraffin in open pores",
    anchor: [C_GYR, -4, 31.5],
    normal: [1, 0, 0],
    side: "l",
    layer: "core",
    altLayer: "pcm",
  },
  {
    id: 3,
    title: "Directional Inner Al Heat Distribution Plate",
    subtitle: "2.0 mm Al wall · Cu thermal grounding pads",
    anchor: [26, -34, -3],
    normal: [1, 0, 0],
    side: "r",
    layer: "plate",
  },
  {
    id: 4,
    title: "Protected Avionics Bay (Li-Ion Battery & Optics Stack)",
    subtitle: "48 x 48 x 98 mm · 2S2P pack · OBC stack · nadir optics",
    anchor: [16.45, 30, 16.45],
    normal: [0.7071, 0, 0.7071],
    side: "l",
    layer: "bay",
  },
] as const;

export interface ViewportRect {
  l: number;
  t: number;
  r: number;
  b: number;
  vis: boolean;
}

export interface ProjectedCalloutItem {
  id: number;
  side: "l" | "r";
  ax: number;
  ay: number;
  w: number;
  h: number;
  facing: boolean;
  visible: boolean;
}

export interface ComputedCalloutPlacement {
  id: number;
  x: number;
  y: number;
  ax: number;
  ay: number;
  pathD: string;
  facing: boolean;
}

export interface CalloutLayoutOutput {
  compact: boolean;
  items: ComputedCalloutPlacement[];
}

/**
 * Computes responsive callout coordinates and SVG orthogonal elbow paths
 * without colliding with the view toolbar, HUD panel, or compact legend.
 */
export function computeCalloutPlacements(params: {
  vw: number;
  vh: number;
  minScreenX: number;
  maxScreenX: number;
  hudRect: ViewportRect;
  toolbarRect: ViewportRect;
  legendRect: ViewportRect | null;
  items: readonly ProjectedCalloutItem[];
}): CalloutLayoutOutput {
  const { vw, vh, minScreenX, maxScreenX, hudRect, toolbarRect, legendRect, items } =
    params;
  if (items.length === 0) {
    return { compact: false, items: [] };
  }

  const maxW = Math.max(...items.map((item) => item.w), 180);
  const compact =
    vw < 640 || minScreenX - 52 - maxW < 12 || vw - maxScreenX - 52 - maxW < 12;

  const top0 = toolbarRect.b + 12;
  const bot0 = (compact && legendRect && legendRect.vis ? legendRect.t : vh) - 14;
  const placed: ComputedCalloutPlacement[] = [];

  if (compact) {
    for (const c of items) {
      if (!c.visible) continue;
      const dx = c.side === "l" ? -46 : 46;
      const bx = Math.max(16, Math.min(vw - 16, c.ax + dx));
      const by = Math.max(top0 + 13, Math.min(bot0 - 13, c.ay - 34));
      const ex = bx + (c.side === "l" ? 13 : -13);
      const pathD = `M${c.ax.toFixed(1)},${c.ay.toFixed(1)} L${ex.toFixed(1)},${by.toFixed(1)}`;
      placed.push({
        id: c.id,
        x: bx - 13,
        y: by - 13,
        ax: c.ax,
        ay: c.ay,
        pathD,
        facing: c.facing,
      });
    }
    return { compact: true, items: placed };
  }

  for (const side of ["l", "r"] as const) {
    const arr = items
      .filter((c) => c.visible && c.side === side)
      .sort((a, b) => a.ay - b.ay);
    if (arr.length === 0) continue;

    const getX =
      side === "l"
        ? (c: ProjectedCalloutItem) => Math.max(14, minScreenX - 54 - c.w)
        : () => Math.min(vw - 14 - maxW, maxScreenX + 54);

    const minYFor = (c: ProjectedCalloutItem) => {
      const x0 = getX(c);
      const x1 = x0 + c.w;
      let m = top0;
      if (hudRect.vis && x1 > hudRect.l - 10 && x0 < hudRect.r + 10) {
        m = Math.max(m, hudRect.b + 14);
      }
      return m;
    };

    const ys = arr.map((c) => Math.max(minYFor(c), c.ay - 13));
    for (let i = 1; i < arr.length; i++) {
      const prev = arr[i - 1]!;
      ys[i] = Math.max(ys[i] ?? 0, (ys[i - 1] ?? 0) + prev.h + 16);
    }

    const lastIdx = arr.length - 1;
    const last = arr[lastIdx]!;
    const over = (ys[lastIdx] ?? 0) + last.h - bot0;
    if (over > 0) {
      for (let i = lastIdx; i >= 0; i--) {
        ys[i] = (ys[i] ?? 0) - over;
        if (i > 0) {
          const prev = arr[i - 1]!;
          ys[i - 1] = Math.min(ys[i - 1] ?? 0, (ys[i] ?? 0) - prev.h - 16);
        }
      }
    }

    arr.forEach((c, i) => {
      const x = getX(c);
      const y = Math.max(minYFor(c), ys[i] ?? 0);
      const ly = y + 13;
      const edge = side === "l" ? x + c.w + 5 : x - 5;
      const elbow = side === "l" ? edge + 22 : edge - 22;
      const pathD = `M${c.ax.toFixed(1)},${c.ay.toFixed(1)} L${elbow.toFixed(1)},${ly.toFixed(1)} L${edge.toFixed(1)},${ly.toFixed(1)}`;
      placed.push({
        id: c.id,
        x,
        y,
        ax: c.ax,
        ay: c.ay,
        pathD,
        facing: c.facing,
      });
    });
  }

  return { compact: false, items: placed };
}
