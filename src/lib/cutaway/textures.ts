import * as THREE from "three";

export interface PcbComponentFootprint {
  x: number;
  z: number;
  w: number;
  d: number;
  pads: "quad" | "two" | "side" | "small" | "none";
  ref?: string;
}

export interface CadTextureSet {
  twillMap: THREE.CanvasTexture;
  twillBump: THREE.CanvasTexture;
  foamMap: THREE.CanvasTexture;
  foamBump: THREE.CanvasTexture;
  aeroMap: THREE.CanvasTexture;
  brushRough: THREE.CanvasTexture;
  brushBump: THREE.CanvasTexture;
  knurl: THREE.CanvasTexture;
  shield: THREE.CanvasTexture;
  cell: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Deterministic mulberry32-variant PRNG for repeatable procedural Canvas2D grain.
 */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) draw(ctx, w, h);
  return c;
}

function wrapArc(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  x: number,
  y: number,
  r: number,
  fn: (px: number, py: number) => void,
) {
  for (const dx of [-w, 0, w]) {
    for (const dy of [-h, 0, h]) {
      if (x + dx + r < 0 || x + dx - r > w || y + dy + r < 0 || y + dy - r > h) {
        continue;
      }
      fn(x + dx, y + dy);
    }
  }
}

export function createCadTextureSet(maxAniso: number): CadTextureSet {
  const createdTextures: THREE.CanvasTexture[] = [];

  const toTexture = (
    canvas: HTMLCanvasElement,
    options: { srgb?: boolean; rep?: [number, number] } = {},
  ) => {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    if (options.srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (options.rep) t.repeat.set(options.rep[0], options.rep[1]);
    createdTextures.push(t);
    return t;
  };

  const cTwill = makeCanvas(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    const d = img.data;
    const R = seededRng(7);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const cx = x >> 3;
        const cy = y >> 3;
        const warp = ((cx - cy) & 3) < 2;
        const s = warp
          ? Math.sin((Math.PI * ((y % 8) + 0.5)) / 8)
          : Math.sin((Math.PI * ((x % 8) + 0.5)) / 8);
        const v = Math.max(
          0,
          Math.min(255, 208 + 34 * s * (warp ? 1 : 0.85) + (R() - 0.5) * 12),
        );
        const i = (y * w + x) * 4;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  });

  const cFoam = makeCanvas(512, 512, (g, w, h) => {
    g.fillStyle = "rgb(227, 230, 233)";
    g.fillRect(0, 0, w, h);
    const R = seededRng(11);
    for (let i = 0; i < 2300; i++) {
      const x = R() * w;
      const y = R() * h;
      const r = 4 + R() * 10;
      wrapArc(g, w, h, x, y, r, (px, py) => {
        const gr = g.createRadialGradient(
          px - r * 0.25,
          py - r * 0.25,
          r * 0.15,
          px,
          py,
          r,
        );
        gr.addColorStop(0, "rgba(255,255,255,0.55)");
        gr.addColorStop(0.72, "rgba(226,230,234,0.18)");
        gr.addColorStop(1, "rgba(116,124,136,0.38)");
        g.fillStyle = gr;
        g.beginPath();
        g.arc(px, py, r, 0, 7);
        g.fill();
      });
    }
  });

  const cAero = makeCanvas(512, 512, (g, w, h) => {
    g.fillStyle = "rgb(203, 215, 227)";
    g.fillRect(0, 0, w, h);
    const R = seededRng(23);
    g.lineCap = "round";
    for (let i = 0; i < 5200; i++) {
      const x = R() * w;
      const y = R() * h;
      const a = (R() - 0.5) * 0.9;
      const l = 8 + R() * 30;
      g.strokeStyle =
        R() < 0.55
          ? `rgba(255,255,255,${0.12 + R() * 0.22})`
          : `rgba(96,118,146,${0.08 + R() * 0.16})`;
      g.lineWidth = 0.6 + R() * 1.3;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
  });

  const cBrushed = makeCanvas(512, 512, (g, w, h) => {
    const img = g.createImageData(w, h);
    const d = img.data;
    const R = seededRng(5);
    const row = new Float32Array(h);
    for (let y = 0; y < h; y++) row[y] = (R() - 0.5) * 34;
    for (let y = 0; y < h; y++) {
      const r0 = row[y] ?? 0;
      const r1 = row[(y + 1) % h] ?? 0;
      for (let x = 0; x < w; x++) {
        const v = Math.max(
          0,
          Math.min(
            255,
            150 +
              r0 * 0.6 +
              r1 * 0.4 +
              (R() - 0.5) * 8 +
              9 * Math.sin((x / w) * Math.PI * 6 + y * 0.07),
          ),
        );
        const i = (y * w + x) * 4;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  });

  const cKnurl = makeCanvas(64, 8, (g, w, h) => {
    for (let x = 0; x < w; x++) {
      const v = Math.round(128 + 120 * Math.sin((x / 4) * Math.PI * 2));
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, 0, 1, h);
    }
  });

  const cShield = makeCanvas(256, 256, (g, w, h) => {
    g.fillStyle = "rgb(199, 203, 208)";
    g.fillRect(0, 0, w, h);
    for (let y = 8; y < h; y += 16) {
      for (let x = 8; x < w; x += 16) {
        g.fillStyle = "rgb(34, 38, 43)";
        g.beginPath();
        g.arc(x + (((y / 16) & 1) * 8), y, 3.2, 0, 7);
        g.fill();
      }
    }
  });

  const cCell = makeCanvas(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "rgb(29, 85, 144)");
    gr.addColorStop(1, "rgb(22, 63, 108)");
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,0.85)";
    g.fillRect(0, 34, w, 5);
    g.fillRect(0, h - 40, w, 5);
    g.font = "600 34px monospace";
    g.fillStyle = "rgba(236,243,250,0.95)";
    g.fillText("Li-ion  3.6V nom", 20, 120);
    g.fillText("Li-ion  3.6V nom", 276, 120);
    g.font = "500 22px monospace";
    g.fillStyle = "rgba(190,214,240,0.9)";
    g.fillText("STRATOS PACK  2S2P  (+)", 20, 168);
    g.fillText("STRATOS PACK  2S2P  (+)", 276, 168);
  });

  return {
    twillMap: toTexture(cTwill, { srgb: true, rep: [1 / 48, 1 / 48] }),
    twillBump: toTexture(cTwill, { rep: [1 / 48, 1 / 48] }),
    foamMap: toTexture(cFoam, { srgb: true, rep: [1 / 28, 1 / 28] }),
    foamBump: toTexture(cFoam, { rep: [1 / 28, 1 / 28] }),
    aeroMap: toTexture(cAero, { srgb: true, rep: [1 / 26, 1 / 26] }),
    brushRough: toTexture(cBrushed, { rep: [1 / 42, 1 / 42] }),
    brushBump: toTexture(cBrushed, { rep: [1 / 42, 1 / 42] }),
    knurl: toTexture(cKnurl, { rep: [3, 1] }),
    shield: toTexture(cShield, { srgb: true, rep: [1.15, 0.9] }),
    cell: toTexture(cCell, { srgb: true }),
    dispose: () => {
      createdTextures.forEach((t) => t.dispose());
    },
  };
}

export function createPcbTexture(
  seed: number,
  title: string,
  parts: readonly PcbComponentFootprint[],
  holes: readonly (readonly [number, number])[],
  size: number,
  maxAniso: number,
): THREE.CanvasTexture {
  const N = 1024;
  const S = N / size;
  const half = size / 2;
  const X = (v: number) => (v + half) * S;

  const canvas = makeCanvas(N, N, (g) => {
    const R = seededRng(seed);
    g.fillStyle = "rgb(28, 90, 59)";
    g.fillRect(0, 0, N, N);

    for (let i = 0; i < 420; i++) {
      g.fillStyle =
        R() < 0.5
          ? `rgba(0,0,0,${0.03 + R() * 0.04})`
          : `rgba(70,150,100,${0.03 + R() * 0.04})`;
      g.beginPath();
      g.arc(R() * N, R() * N, 20 + R() * 70, 0, 7);
      g.fill();
    }

    g.fillStyle = "rgba(78,160,110,0.16)";
    g.fillRect(X(-20), X(-12), S * 14, S * 30);
    g.lineCap = "round";
    g.lineJoin = "round";

    for (let i = 0; i < 80; i++) {
      g.strokeStyle = `rgba(86,170,116,${0.55 + R() * 0.35})`;
      g.lineWidth = 2 + R() * 5;
      let x = R() * N;
      let y = R() * N;
      g.beginPath();
      g.moveTo(x, y);
      const segs = 2 + Math.floor(R() * 4);
      for (let s = 0; s < segs; s++) {
        const a = (Math.floor(R() * 8) * Math.PI) / 4;
        const l = 40 + R() * 230;
        x += Math.cos(a) * l;
        y += Math.sin(a) * l;
        g.lineTo(x, y);
      }
      g.stroke();
    }

    for (let b = 0; b < 3; b++) {
      const y0 = 140 + R() * 700;
      const x0 = 60 + R() * 300;
      for (let l = 0; l < 7; l++) {
        g.strokeStyle = "rgba(92,176,122,0.8)";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(x0, y0 + l * 10);
        g.lineTo(x0 + 200, y0 + l * 10);
        g.lineTo(x0 + 250, y0 + l * 10 + 50);
        g.lineTo(x0 + 520, y0 + l * 10 + 50);
        g.stroke();
      }
    }

    for (let i = 0; i < 170; i++) {
      const x = R() * N;
      const y = R() * N;
      g.fillStyle = "rgb(201, 162, 74)";
      g.beginPath();
      g.arc(x, y, 4.2, 0, 7);
      g.fill();
      g.fillStyle = "rgb(14, 42, 28)";
      g.beginPath();
      g.arc(x, y, 1.9, 0, 7);
      g.fill();
    }

    for (const [hx, hz] of holes) {
      g.fillStyle = "rgb(213, 174, 86)";
      g.beginPath();
      g.arc(X(hx), X(hz), 3.7 * S, 0, 7);
      g.fill();
      g.fillStyle = "rgb(13, 17, 22)";
      g.beginPath();
      g.arc(X(hx), X(hz), 1.7 * S, 0, 7);
      g.fill();
    }

    if (size > 40) {
      for (let r = 0; r < 2; r++) {
        for (let i = 0; i < 26; i++) {
          g.fillStyle = "rgb(213, 174, 86)";
          g.beginPath();
          g.arc(X(-15.8 + i * 1.27), X(-18.3 + r * 1.6), 0.5 * S, 0, 7);
          g.fill();
        }
      }
    }

    g.font = "600 17px monospace";
    for (const p of parts) {
      const x = X(p.x - p.w / 2);
      const y = X(p.z - p.d / 2);
      const w = p.w * S;
      const h = p.d * S;
      g.fillStyle = "rgb(217, 180, 90)";
      if (p.pads === "quad") {
        const n = Math.max(3, Math.round(p.w * 1.6));
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n;
          g.fillRect(x + t * w - 3, y - 9, 6, 9);
          g.fillRect(x + t * w - 3, y + h, 6, 9);
          g.fillRect(x - 9, y + t * h - 3, 9, 6);
          g.fillRect(x + w, y + t * h - 3, 9, 6);
        }
      } else if (p.pads === "two") {
        const pw = Math.min(w * 0.3, 40);
        g.fillRect(x - 6, y - 2, pw + 6, h + 4);
        g.fillRect(x + w - pw, y - 2, pw + 6, h + 4);
      } else if (p.pads === "side") {
        const n = Math.max(4, Math.round(p.d * 1.3));
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n;
          g.fillRect(x - 10, y + t * h - 2.5, 10, 5);
          g.fillRect(x + w, y + t * h - 2.5, 10, 5);
        }
      } else if (p.pads === "small") {
        g.fillRect(x - 3, y, 7, h);
        g.fillRect(x + w - 4, y, 7, h);
      }

      if (p.ref) {
        g.strokeStyle = "rgba(238,238,230,0.85)";
        g.lineWidth = 2;
        g.strokeRect(x - 12, y - 12, w + 24, h + 24);
        g.fillStyle = "rgba(238,238,230,0.92)";
        g.fillText(p.ref, x - 12, y - 18);
      }
    }

    g.fillStyle = "rgba(242,242,236,0.95)";
    g.font = "700 30px monospace";
    g.fillText(title, X(-20), X(20.6));
    g.font = "500 18px monospace";
    g.fillText("REV C · IPC-6012 CL3", X(-20), X(-20.4) + 14);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAniso;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
