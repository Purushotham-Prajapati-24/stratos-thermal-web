import * as THREE from "three";
import {
  C_INS,
  L_GYR,
  L_PLT,
  type LayerDimensions,
  PORT_R,
} from "@/lib/cutaway/callout-layout";
import {
  type CadMaterialLibrary,
  POLYGON_OFFSET_DEFAULTS,
  srgbColor,
} from "@/lib/cutaway/materials";
import {
  createPcbTexture,
  type PcbComponentFootprint,
  seededRng,
} from "@/lib/cutaway/textures";
import type { CadLayerId } from "@/lib/cutaway/types";

export { L_GYR, L_PLT, PORT_R, type LayerDimensions };
export const CHAMFER = 3;
export const K_CH = C_INS + 50 - CHAMFER;
export const FLOOR_Y = -75.4;

export interface PickInfoTuple {
  title: string;
  subtitle: string;
}

type Pt2 = [number, number];

function clipHalf(poly: readonly Pt2[], k: number): Pt2[] {
  const out: Pt2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]!;
    const b = poly[(i + 1) % poly.length]!;
    const da = a[0] + a[1] - k;
    const db = b[0] + b[1] - k;
    if (da <= 0) out.push([a[0], a[1]]);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

const ringPoly = (O: number, I: number, c: number): Pt2[] => [
  [c, O],
  [-O, O],
  [-O, -O],
  [O, -O],
  [O, c],
  [I, c],
  [I, -I],
  [-I, -I],
  [-I, I],
  [c, I],
];

function slabPoly(I: number, c: number, portR: number): Pt2[] {
  const pts: Pt2[] = [
    [c, I],
    [-I, I],
    [-I, -I],
    [I, -I],
    [I, c],
  ];
  if (portR && portR > -c) {
    const s = Math.sqrt(portR * portR - c * c);
    const a0 = Math.atan2(c, s);
    let a1 = Math.atan2(s, c);
    if (a1 > a0) a1 -= Math.PI * 2;
    for (let i = 0; i <= 72; i++) {
      const a = a0 + ((a1 - a0) * i) / 72;
      pts.push([portR * Math.cos(a), portR * Math.sin(a)]);
    }
  } else {
    pts.push([c, c]);
  }
  return pts;
}

function extrudePlan(pts: readonly Pt2[], y0: number, y1: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], -p[1])));
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: y1 - y0,
    bevelEnabled: false,
    steps: 1,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0, 0);
  return g;
}

export function shellGeoms(layer: LayerDimensions): THREE.ExtrudeGeometry[] {
  const k = layer.k;
  let ring = ringPoly(layer.O, layer.I, layer.c);
  let top = slabPoly(layer.I, layer.c, 0);
  let bot = slabPoly(layer.I, layer.c, layer.portR);
  if (k !== undefined) {
    ring = clipHalf(ring, k);
    top = clipHalf(top, k);
    bot = clipHalf(bot, k);
  }
  return [
    extrudePlan(ring, -layer.OY, layer.OY),
    extrudePlan(top, layer.IY, layer.OY),
    extrudePlan(bot, -layer.OY, -layer.IY),
  ];
}

function inLayer(layer: LayerDimensions, x: number, y: number, z: number): boolean {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  const az = Math.abs(z);
  if (ax > layer.O || az > layer.O || ay > layer.OY) return false;
  if (ax < layer.I && az < layer.I && ay < layer.IY) return false;
  if (x > layer.c && z > layer.c) return false;
  if (layer.k !== undefined && x + z > layer.k) return false;
  if (layer.portR && y < 0 && x * x + z * z < layer.portR * layer.portR) return false;
  return true;
}

function layerEdges(
  geoms: readonly THREE.BufferGeometry[],
  layer: LayerDimensions,
  mat: THREE.LineBasicMaterial,
  edgeLines: THREE.LineSegments[],
  geometriesToDispose: THREE.BufferGeometry[],
): THREE.LineSegments {
  const keep: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const m = new THREE.Vector3();
  const d = new THREE.Vector3();
  const u = new THREE.Vector3();
  const v = new THREE.Vector3();
  const q = new THREE.Vector3();

  for (const g of geoms) {
    const edges = new THREE.EdgesGeometry(g, 12);
    const posAttr = edges.attributes.position;
    if (!posAttr) {
      edges.dispose();
      continue;
    }
    const p = posAttr.array as Float32Array;
    for (let i = 0; i < p.length; i += 6) {
      a.set(p[i] ?? 0, p[i + 1] ?? 0, p[i + 2] ?? 0);
      b.set(p[i + 3] ?? 0, p[i + 4] ?? 0, p[i + 5] ?? 0);
      m.addVectors(a, b).multiplyScalar(0.5);
      d.subVectors(b, a).normalize();
      u.crossVectors(
        d,
        Math.abs(d.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0),
      ).normalize();
      v.crossVectors(d, u);
      let n = 0;
      for (let s = 0; s < 8; s++) {
        const ph = ((s + 0.5) * Math.PI) / 4;
        q.copy(m)
          .addScaledVector(u, 0.05 * Math.cos(ph))
          .addScaledVector(v, 0.05 * Math.sin(ph));
        if (inLayer(layer, q.x, q.y, q.z)) n++;
      }
      if (n !== 0 && n !== 4 && n !== 8) {
        keep.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    edges.dispose();
  }

  const eg = new THREE.BufferGeometry();
  eg.setAttribute("position", new THREE.Float32BufferAttribute(keep, 3));
  geometriesToDispose.push(eg);
  const ls = new THREE.LineSegments(eg, mat);
  ls.renderOrder = 3;
  edgeLines.push(ls);
  return ls;
}

export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
): THREE.Texture {
  const env = new THREE.Scene();
  const roomGeo = new THREE.BoxGeometry(24, 14, 24);
  const roomMat = new THREE.MeshBasicMaterial({
    color: srgbColor(0x161c25),
    side: THREE.BackSide,
  });
  env.add(new THREE.Mesh(roomGeo, roomMat));

  const floorGeo = new THREE.PlaneGeometry(24, 24);
  const floorMat = new THREE.MeshBasicMaterial({ color: srgbColor(0x262d37) });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -6.9;
  env.add(floor);

  const disposableGeos: THREE.BufferGeometry[] = [roomGeo, floorGeo];
  const disposableMats: THREE.Material[] = [roomMat, floorMat];

  const panel = (
    w: number,
    h: number,
    hex: number,
    k: number,
    p: readonly [number, number, number],
  ) => {
    const pg = new THREE.PlaneGeometry(w, h);
    const pm = new THREE.MeshBasicMaterial({
      color: srgbColor(hex).multiplyScalar(k),
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(pg, pm);
    m.position.set(p[0], p[1], p[2]);
    m.lookAt(0, 0, 0);
    env.add(m);
    disposableGeos.push(pg);
    disposableMats.push(pm);
  };

  panel(12, 7, 0xffffff, 3.6, [0, 6.8, 0]);
  panel(3.2, 9, 0xfff0dd, 4.2, [11.5, 1.5, 4]);
  panel(2.4, 10, 0xa9c8ff, 3.0, [-11.5, 1, -5]);
  panel(9, 2.2, 0xffffff, 1.3, [2, -1.5, 11.5]);
  panel(4, 1.2, 0xd9e6ff, 2.0, [-6, 4, 10]);
  panel(9, 5, 0xe6eef8, 1.35, [8, -5, -8]);
  panel(9, 5, 0xf2f5fa, 1.5, [-8, -5, 8]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(env, 0.03).texture;
  pmrem.dispose();
  disposableGeos.forEach((g) => g.dispose());
  disposableMats.forEach((m) => m.dispose());
  return envTex;
}

export function createGroundAndShadow(scene: THREE.Scene) {
  const gridGeo = new THREE.PlaneGeometry(1600, 1600);
  const gridMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMinor: { value: new THREE.Color(0x3c4a5c) },
      uMajor: { value: new THREE.Color(0x5d7591) },
      uAxX: { value: new THREE.Color(0xa0504a) },
      uAxZ: { value: new THREE.Color(0x4a6aa8) },
    },
    vertexShader:
      "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `varying vec3 vW; uniform vec3 uMinor, uMajor, uAxX, uAxZ;
      float ln(vec2 p, float s, float w){ vec2 c = p / s; vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c); return 1.0 - min(min(g.x, g.y) / w, 1.0); }
      void main(){
        float minor = ln(vW.xz, 10.0, 1.0), major = ln(vW.xz, 50.0, 1.2);
        vec2 fw = fwidth(vW.xz); float ax = 1.0 - min(abs(vW.z) / (fw.y * 1.4), 1.0), az = 1.0 - min(abs(vW.x) / (fw.x * 1.4), 1.0);
        float r = length(vW.xz), fade = 1.0 - smoothstep(110.0, 520.0, r);
        vec3 col = mix(uMinor, uMajor, major); float a = max(minor * 0.32, major * 0.6);
        col = mix(col, uAxX, ax); col = mix(col, uAxZ, az); a = max(a, max(ax, az) * 0.7);
        gl_FragColor = vec4(col, a * fade);
      }`,
  });

  const grid = new THREE.Mesh(gridGeo, gridMat);
  grid.rotation.x = -Math.PI / 2;
  grid.position.y = FLOOR_Y;
  grid.renderOrder = -1;
  scene.add(grid);

  const shadowGeo = new THREE.PlaneGeometry(600, 600);
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.42 });
  const shadowCatcher = new THREE.Mesh(shadowGeo, shadowMat);
  shadowCatcher.rotation.x = -Math.PI / 2;
  shadowCatcher.position.y = FLOOR_Y + 0.05;
  shadowCatcher.receiveShadow = true;
  scene.add(shadowCatcher);

  return {
    grid,
    shadowCatcher,
    dispose: () => {
      gridGeo.dispose();
      gridMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
    },
  };
}

export function createAxisTriadScene() {
  const gScene = new THREE.Scene();
  const gCam = new THREE.OrthographicCamera(-1.7, 1.7, 1.7, -1.7, 0.1, 20);
  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];
  const disposableTex: THREE.Texture[] = [];

  const axisLabel = (text: string, cssColor: string) => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const g = c.getContext("2d");
    if (g) {
      g.font = "600 40px monospace";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = cssColor;
      g.fillText(text, 32, 34);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.SpriteMaterial({
      map: t,
      depthTest: false,
      toneMapped: false,
    });
    disposableTex.push(t);
    disposableMats.push(m);
    const s = new THREE.Sprite(m);
    s.scale.set(0.62, 0.62, 1);
    return s;
  };

  const axes: readonly [string, number, string][] = [
    ["x", 0xef6b62, "rgb(239, 107, 98)"],
    ["y", 0x7fd38c, "rgb(127, 211, 140)"],
    ["z", 0x6fa3ff, "rgb(111, 163, 255)"],
  ];

  for (const [axis, hexNum, cssColor] of axes) {
    const mat = new THREE.MeshBasicMaterial({ color: hexNum, toneMapped: false });
    const shaftGeo = new THREE.CylinderGeometry(0.045, 0.045, 1, 10);
    const tipGeo = new THREE.ConeGeometry(0.12, 0.32, 14);
    disposableMats.push(mat);
    disposableGeos.push(shaftGeo, tipGeo);

    const shaft = new THREE.Mesh(shaftGeo, mat);
    const tip = new THREE.Mesh(tipGeo, mat);
    shaft.position.y = 0.5;
    tip.position.y = 1.12;

    const grp = new THREE.Group();
    grp.add(shaft, tip);
    const lab = axisLabel(axis.toUpperCase(), cssColor);
    lab.position.y = 1.55;
    grp.add(lab);

    if (axis === "x") grp.rotation.z = -Math.PI / 2;
    if (axis === "z") grp.rotation.x = Math.PI / 2;
    gScene.add(grp);
  }

  const originGeo = new THREE.SphereGeometry(0.1, 16, 12);
  const originMat = new THREE.MeshBasicMaterial({
    color: 0xd8dee6,
    toneMapped: false,
  });
  disposableGeos.push(originGeo);
  disposableMats.push(originMat);
  gScene.add(new THREE.Mesh(originGeo, originMat));

  return {
    gScene,
    gCam,
    dispose: () => {
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTex.forEach((t) => t.dispose());
    },
  };
}

interface AddMeshOptions {
  pos?: readonly [number, number, number];
  rot?: readonly [number, number, number];
  cast?: boolean;
  recv?: boolean;
  edges?: boolean;
  edgeAngle?: number;
  lightEdge?: boolean;
}

export function buildEnclosureAssembly(params: {
  groups: Record<CadLayerId, THREE.Group>;
  materials: CadMaterialLibrary;
  edgeLines: THREE.LineSegments[];
  pickables: THREE.Object3D[];
  geometriesToDispose: THREE.BufferGeometry[];
  maxAniso: number;
}) {
  const {
    groups,
    materials: M,
    edgeLines,
    pickables,
    geometriesToDispose,
    maxAniso,
  } = params;

  const box = (w: number, h: number, d: number) => {
    const g = new THREE.BoxGeometry(w, h, d);
    geometriesToDispose.push(g);
    return g;
  };

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometriesToDispose.push(g);
    return g;
  };

  const addMesh = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material | THREE.Material[],
    parent: THREE.Group,
    info: readonly [string, string] | null,
    o: AddMeshOptions = {},
  ) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = o.cast !== false;
    m.receiveShadow = o.recv !== false;
    if (o.pos) m.position.set(o.pos[0], o.pos[1], o.pos[2]);
    if (o.rot) m.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
    parent.add(m);
    if (o.edges !== false) {
      const eg = trackGeo(new THREE.EdgesGeometry(geo, o.edgeAngle ?? 28));
      const e = new THREE.LineSegments(eg, o.lightEdge ? M.edgeLight : M.edge);
      e.renderOrder = 3;
      m.add(e);
      edgeLines.push(e);
    }
    if (info) {
      m.userData.info = info;
      pickables.push(m);
    }
    return m;
  };

  // Layer 1 - Insulation sub-layers
  const insSubs = [
    {
      O: 50,
      OY: 75,
      t: 0.8,
      mat: M.skin,
      info: ["Composite skin", "Outer shell · 0.8 mm · matte twill"] as const,
    },
    {
      O: 49.2,
      OY: 74.2,
      t: 8.2,
      mat: M.foam,
      info: ["EPE closed-cell foam", "Insulation core · 8.2 mm"] as const,
    },
    {
      O: 41,
      OY: 66,
      t: 3.0,
      mat: M.aero,
      info: ["Aerogel blanket", "Inner barrier · 3.0 mm"] as const,
    },
  ].map((s) => ({
    ...s,
    I: s.O - s.t,
    IY: s.OY - s.t,
    c: C_INS,
    k: K_CH,
    portR: 0,
  }));

  for (const s of insSubs) {
    const gs = shellGeoms(s);
    gs.forEach((g) => {
      trackGeo(g);
      addMesh(g, s.mat, groups.ins, s.info, { edges: false });
    });
    groups.ins.add(layerEdges(gs, s, M.edge, edgeLines, geometriesToDispose));
  }

  // Layer 2b - Macro-PCM fill (depth pre-pass + translucent phase)
  {
    const gs = shellGeoms(L_GYR);
    for (const g of gs) {
      trackGeo(g);
      const dm = new THREE.Mesh(g, M.pcmDepth);
      dm.renderOrder = 1;
      groups.pcm.add(dm);

      const cm = new THREE.Mesh(g, M.pcm);
      cm.renderOrder = 2;
      cm.userData.info = [
        "Macro-PCM in gyroid pores",
        "Paraffin · 220 kJ/kg latent heat",
      ] as const;
      groups.pcm.add(cm);
      pickables.push(cm);
    }
    groups.core.add(layerEdges(gs, L_GYR, M.edge, edgeLines, geometriesToDispose));
  }

  // Layer 3 - Inner directional distribution plate
  {
    const gs = shellGeoms(L_PLT);
    gs.forEach((g) => {
      trackGeo(g);
      addMesh(
        g,
        M.plate,
        groups.plate,
        [
          "Inner distribution plate",
          "Al · 2.0 mm wall · brushed for directional spread",
        ],
        { edges: false },
      );
    });
    groups.plate.add(layerEdges(gs, L_PLT, M.edge, edgeLines, geometriesToDispose));
  }

  // Layer 4 - Protected Avionics Bay (Li-ion pack + PC/104 + Nadir optics + Harness)
  buildBay({
    B: groups.bay,
    M,
    box,
    trackGeo,
    addMesh,
    maxAniso,
  });
}

function buildBay(ctx: {
  B: THREE.Group;
  M: CadMaterialLibrary;
  box: (w: number, h: number, d: number) => THREE.BoxGeometry;
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T;
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material | THREE.Material[],
    parent: THREE.Group,
    info: readonly [string, string] | null,
    o?: AddMeshOptions,
  ) => THREE.Mesh;
  maxAniso: number;
}) {
  const { B, M, box, trackGeo, addMesh, maxAniso } = ctx;

  const roundRect = (w: number, d: number, r: number) => {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -d / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + d - r);
    s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
    s.lineTo(x + r, y + d);
    s.quadraticCurveTo(x, y + d, x, y + d - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };

  const holePath = (x: number, z: number, r: number) => {
    const p = new THREE.Path();
    p.absarc(x, -z, r, 0, Math.PI * 2, true);
    return p;
  };

  const extrudeShape = (
    shape: THREE.Shape,
    y0: number,
    y1: number,
    bevel = 0,
  ) => {
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: y1 - y0 - 2 * bevel,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelSegments: 2,
      curveSegments: 24,
    });
    g.rotateX(-Math.PI / 2);
    g.translate(0, y0 + bevel, 0);
    return trackGeo(g);
  };

  const wire = (
    points: readonly (readonly [number, number, number])[],
    radius: number,
    mat: THREE.Material,
    info: readonly [string, string],
    segs = 120,
  ) => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
      false,
      "centripetal",
    );
    return addMesh(
      trackGeo(new THREE.TubeGeometry(curve, segs, radius, 8, false)),
      mat,
      B,
      info,
      { edges: false },
    );
  };

  const twisted = (
    points: readonly (readonly [number, number, number])[],
    mats: readonly [THREE.Material, THREE.Material],
    info: readonly [string, string],
  ) => {
    const c = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
      false,
      "centripetal",
    );
    const N = 320;
    const len = c.getLength();
    const turns = len / 7;
    const A: [number, number, number][] = [];
    const Bpts: [number, number, number][] = [];
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3(1, 0, 0);

    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = c.getPointAt(t);
      const tg = c.getTangentAt(t);
      const n = new THREE.Vector3()
        .crossVectors(tg, Math.abs(tg.y) > 0.8 ? side : up)
        .normalize();
      const b = new THREE.Vector3().crossVectors(tg, n);
      const th = t * turns * Math.PI * 2;
      const o = n
        .clone()
        .multiplyScalar(Math.cos(th) * 0.5)
        .addScaledVector(b, Math.sin(th) * 0.5);
      A.push([p.x + o.x, p.y + o.y, p.z + o.z]);
      Bpts.push([p.x - o.x, p.y - o.y, p.z - o.z]);
    }
    wire(A, 0.42, mats[0], info, 480);
    wire(Bpts, 0.42, mats[1], info, 480);
    return c;
  };

  const ribbon = (
    points: readonly (readonly [number, number, number])[],
    width: number,
    mat: THREE.Material,
    info: readonly [string, string],
  ) => {
    const c = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    );
    const N = 60;
    const pos: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= N; i++) {
      const p = c.getPointAt(i / N);
      pos.push(
        p.x - width / 2,
        p.y,
        p.z,
        p.x + width / 2,
        p.y,
        p.z,
      );
      if (i < N) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const g = trackGeo(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return addMesh(g, mat, B, info, { edges: false });
  };

  // ---------- Li-ion pack (2S2P) ----------
  const CELLS: readonly (readonly [number, number])[] = [
    [-10.5, -10.5],
    [10.5, -10.5],
    [-10.5, 10.5],
    [10.5, 10.5],
  ];
  const CR = 8.4;
  const cellInfo = ["Li-ion cell x4", "Cylindrical, 2S2P · shrink-wrapped"] as const;
  const shoulderTop = trackGeo(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(8.4, 45.4),
        new THREE.Vector2(8.32, 45.78),
        new THREE.Vector2(7.7, 46.0),
        new THREE.Vector2(5.4, 46.0),
      ],
      48,
    ),
  );
  const shoulderBot = trackGeo(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(6.2, 4.0),
        new THREE.Vector2(7.7, 4.0),
        new THREE.Vector2(8.32, 4.22),
        new THREE.Vector2(8.4, 4.6),
      ],
      48,
    ),
  );
  const cellCylGeo = trackGeo(
    new THREE.CylinderGeometry(CR, CR, 40.8, 56, 1, true),
  );
  const insRingGeo = trackGeo(
    new THREE.RingGeometry(3.9, 5.4, 40).rotateX(-Math.PI / 2),
  );
  const nickCapGeo = trackGeo(new THREE.CylinderGeometry(3.7, 3.7, 0.7, 32));
  const botDiscGeo = trackGeo(new THREE.CylinderGeometry(6.2, 6.2, 0.2, 32));

  for (const [x, z] of CELLS) {
    addMesh(cellCylGeo, M.cellWrap, B, cellInfo, {
      pos: [x, 25.0, z],
      rot: [0, (x + z) * 0.07, 0],
    });
    addMesh(shoulderTop, M.cellPlain, B, cellInfo, { pos: [x, 0, z] });
    addMesh(shoulderBot, M.cellPlain, B, cellInfo, { pos: [x, 0, z] });
    addMesh(insRingGeo, M.insul, B, null, { pos: [x, 46.02, z], edges: false });
    addMesh(nickCapGeo, M.nickel, B, null, { pos: [x, 46.35, z] });
    addMesh(botDiscGeo, M.steel, B, null, { pos: [x, 3.95, z], edges: false });
  }

  const busInfo = ["Nickel busbar", "0.3 mm Ni strip, spot-welded"] as const;
  addMesh(box(29, 0.3, 6.5), M.nickel, B, busInfo, { pos: [0, 46.85, 10.5] });
  addMesh(box(29, 0.3, 6.5), M.nickel, B, busInfo, { pos: [0, 46.85, -10.5] });
  addMesh(box(6.5, 0.3, 29), M.nickel, B, busInfo, { pos: [10.5, 3.7, 0] });
  addMesh(box(6.5, 0.3, 29), M.nickel, B, busInfo, { pos: [-10.5, 3.7, 0] });

  {
    const geo = trackGeo(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 10));
    const im = new THREE.InstancedMesh(geo, M.steel, 16);
    const mm = new THREE.Matrix4();
    let n = 0;
    for (const [x, z] of CELLS) {
      for (const [dx, dz] of [
        [-1.6, -1.4],
        [1.6, -1.4],
        [-1.6, 1.4],
        [1.6, 1.4],
      ] as const) {
        mm.makeTranslation(x + dx, 47.03, z + dz);
        im.setMatrixAt(n++, mm);
      }
    }
    B.add(im);
  }

  const holderShape = () => {
    const s = roundRect(44, 44, 3);
    CELLS.forEach(([x, z]) => s.holes.push(holePath(x, z, 8.65)));
    return s;
  };
  const holderInfo = [
    "Cell holder plate",
    "Ultem 1000 · bolted L-brackets to plate wall",
  ] as const;
  const boltGeo = trackGeo(new THREE.CylinderGeometry(1.45, 1.45, 1.1, 6));

  for (const [y0, y1] of [
    [6.5, 9.5],
    [40.5, 43.5],
  ] as const) {
    addMesh(extrudeShape(holderShape(), y0, y1, 0.4), M.ultem, B, holderInfo);
    for (const [ax, sgn, t] of [
      ["z", -1, 8],
      ["x", -1, 8],
      ["x", 1, -8],
      ["z", 1, -8],
    ] as const) {
      const tag = [
        "Thermal grounding bracket",
        "Al L-bracket · Cu interface pad to plate wall",
      ] as const;
      const top: [number, number, number] =
        ax === "z" ? [t, y1 + 0.75, sgn * 21.6] : [sgn * 21.6, y1 + 0.75, t];
      const topS: [number, number, number] =
        ax === "z" ? [9, 1.5, 3.8] : [3.8, 1.5, 9];
      const legY = (y0 - 3 + y1 + 1.5) / 2;
      const leg: [number, number, number] =
        ax === "z" ? [t, legY, sgn * 22.8] : [sgn * 22.8, legY, t];
      const legS: [number, number, number] =
        ax === "z" ? [9, y1 - y0 + 4.5, 1.5] : [1.5, y1 - y0 + 4.5, 9];
      const pad: [number, number, number] =
        ax === "z" ? [t, leg[1], sgn * 23.78] : [sgn * 23.78, leg[1], t];
      const padS: [number, number, number] =
        ax === "z" ? [8, y1 - y0 + 3.5, 0.44] : [0.44, y1 - y0 + 3.5, 8];

      addMesh(box(...topS), M.al, B, tag, { pos: top });
      addMesh(box(...legS), M.al, B, tag, { pos: leg });
      addMesh(
        box(...padS),
        M.copper,
        B,
        ["Copper thermal pad", "Grounding point on inner plate"],
        { pos: pad },
      );
      const bh: [number, number, number] =
        ax === "z" ? [t, y1 + 2.05, sgn * 21.2] : [sgn * 21.2, y1 + 2.05, t];
      addMesh(boltGeo, M.steel, B, null, { pos: bh });
    }
  }

  // ---------- PCB stack (EPS / OBC / TT&C) ----------
  interface BoardPartSpec extends PcbComponentFootprint {
    h: number;
    mat: THREE.Material | THREE.Material[];
    lid?: boolean;
    band?: boolean;
    pins?: readonly [number, number, number];
    info?: readonly [string, string];
  }

  interface BoardSpec {
    y: number;
    title: string;
    seed: number;
    info: readonly [string, string];
    parts: readonly BoardPartSpec[];
  }

  const HOLES: readonly (readonly [number, number])[] = [
    [-19, -19],
    [19, -19],
    [-19, 19],
    [19, 19],
  ];

  const BOARDS: readonly BoardSpec[] = [
    {
      y: -23,
      title: "EPS-2  POWER",
      seed: 31,
      info: ["EPS board", "Power conditioning · DC-DC regulators"],
      parts: [
        {
          x: 8,
          z: 17.5,
          w: 10.5,
          d: 5.5,
          h: 6,
          mat: M.beige,
          ref: "J1",
          pads: "side",
          info: ["Battery bus connector", "4-pin Micro-Fit"],
        },
        { x: -12, z: 10, w: 7, d: 7, h: 4.5, mat: M.inductor, ref: "L1", pads: "two" },
        { x: -12, z: -2, w: 7, d: 7, h: 4.5, mat: M.inductor, ref: "L2", pads: "two" },
        { x: 0, z: 8, w: 7, d: 7, h: 4.5, mat: M.inductor, ref: "L3", pads: "two" },
        { x: -1, z: -6, w: 5, d: 5, h: 0.9, mat: M.chip, ref: "U1", pads: "quad" },
        { x: 9, z: -6, w: 5, d: 5, h: 0.9, mat: M.chip, ref: "U2", pads: "quad" },
        {
          x: 10,
          z: 6.5,
          w: 3.5,
          d: 2.8,
          h: 2,
          mat: M.tant,
          ref: "C1",
          pads: "two",
          band: true,
        },
        {
          x: 15.5,
          z: 6.5,
          w: 3.5,
          d: 2.8,
          h: 2,
          mat: M.tant,
          ref: "C2",
          pads: "two",
          band: true,
        },
        {
          x: 10,
          z: 1.5,
          w: 3.5,
          d: 2.8,
          h: 2,
          mat: M.tant,
          ref: "C3",
          pads: "two",
          band: true,
        },
        {
          x: 15.5,
          z: 1.5,
          w: 3.5,
          d: 2.8,
          h: 2,
          mat: M.tant,
          ref: "C4",
          pads: "two",
          band: true,
        },
        {
          x: -4,
          z: -13,
          w: 3.5,
          d: 2.8,
          h: 2,
          mat: M.tant,
          ref: "C5",
          pads: "two",
          band: true,
        },
      ],
    },
    {
      y: -14,
      title: "OBC-3  FLIGHT CPU",
      seed: 47,
      info: ["Flight computer (OBC)", "Processor · rad-tolerant memory · watchdog"],
      parts: [
        {
          x: 3,
          z: 3,
          w: 15,
          d: 15,
          h: 1.2,
          mat: M.chip,
          ref: "U1",
          pads: "quad",
          lid: true,
          info: ["Flight processor", "Lidded BGA package"],
        },
        { x: -13, z: 6, w: 7, d: 11, h: 1, mat: M.chip, ref: "U2", pads: "side" },
        { x: -13, z: -8, w: 7, d: 11, h: 1, mat: M.chip, ref: "U3", pads: "side" },
        { x: 15.5, z: -5, w: 3.2, d: 2.5, h: 1, mat: M.lid, ref: "Y1", pads: "small" },
        {
          x: 12,
          z: 13,
          w: 12.7,
          d: 5,
          h: 2.5,
          mat: M.black,
          ref: "J2",
          pads: "none",
          pins: [5, 2, 5],
          info: ["JTAG / debug header", "2 x 5 · 2.54 mm"],
        },
        {
          x: 17,
          z: 8,
          w: 1.6,
          d: 0.8,
          h: 0.6,
          mat: M.led,
          ref: "D1",
          pads: "small",
          info: ["Heartbeat LED", "OBC alive indicator"],
        },
        { x: -2, z: -10, w: 4, d: 4, h: 0.9, mat: M.chip, ref: "U4", pads: "quad" },
      ],
    },
    {
      y: -5,
      title: "TT&C  TELEMETRY",
      seed: 59,
      info: ["Telemetry board (TT&C)", "RF transceiver · housekeeping ADCs"],
      parts: [
        {
          x: 2,
          z: 4,
          w: 18,
          d: 14,
          h: 3.2,
          mat: [
            M.shieldSide,
            M.shieldSide,
            M.shield,
            M.shieldSide,
            M.shieldSide,
            M.shieldSide,
          ],
          ref: "SH1",
          pads: "none",
          info: ["RF shield can", "Transceiver under perforated lid"],
        },
        {
          x: -4,
          z: -12,
          w: 25.4,
          d: 5,
          h: 2.5,
          mat: M.black,
          ref: "J3",
          pads: "none",
          pins: [10, 2, 3.5],
          info: ["Payload header", "2 x 10 · 2.54 mm"],
        },
        {
          x: 16,
          z: -3,
          w: 4.5,
          d: 6,
          h: 4,
          mat: M.white,
          ref: "J4",
          pads: "side",
          info: ["Housekeeping connector", "JST-GH · imager link"],
        },
        { x: -14, z: 4, w: 6, d: 6, h: 1, mat: M.chip, ref: "U5", pads: "quad" },
        { x: -14, z: 13, w: 4, d: 4, h: 0.9, mat: M.chip, ref: "U6", pads: "quad" },
      ],
    },
  ];

  const pinGeo = box(0.64, 1, 0.64);
  const passGeo = box(1.6, 0.5, 0.8);

  for (const bd of BOARDS) {
    const top = bd.y + 0.8;
    const R = seededRng(bd.seed * 3);
    const pass: (PcbComponentFootprint & { rot: boolean; res: boolean })[] = [];

    for (let tries = 0; pass.length < 28 && tries < 600; tries++) {
      const x = -20 + R() * 40;
      const z = -20 + R() * 40;
      const rot = R() < 0.5;
      const w = rot ? 0.8 : 1.6;
      const d = rot ? 1.6 : 0.8;
      if (HOLES.some(([hx, hz]) => Math.hypot(hx - x, hz - z) < 4.6)) continue;
      if (
        bd.parts.some(
          (p) => Math.abs(p.x - x) < p.w / 2 + 1.6 && Math.abs(p.z - z) < p.d / 2 + 1.6,
        )
      ) {
        continue;
      }
      if (pass.some((p) => Math.abs(p.x - x) < 2.2 && Math.abs(p.z - z) < 2.2)) {
        continue;
      }
      if (bd.y === -5 && Math.hypot(x - 14, z - 13) < 5) continue;
      pass.push({ x, z, w, d, pads: "small", rot, res: R() < 0.35 });
    }

    const t = createPcbTexture(
      bd.seed,
      bd.title,
      [...bd.parts, ...pass],
      HOLES,
      44,
      maxAniso,
    );
    const topMat = new THREE.MeshPhysicalMaterial({
      ...POLYGON_OFFSET_DEFAULTS,
      map: t,
      roughness: 0.42,
      clearcoat: 0.55,
      clearcoatRoughness: 0.25,
    });
    M.pcbTopMaterials.push(topMat);

    addMesh(
      box(44, 1.6, 44),
      [M.pcbEdge, M.pcbEdge, topMat, M.pcbBottom, M.pcbEdge, M.pcbEdge],
      B,
      bd.info,
      { pos: [0, bd.y, 0] },
    );

    for (const p of bd.parts) {
      addMesh(box(p.w, p.h, p.d), p.mat, B, p.info ?? bd.info, {
        pos: [p.x, top + p.h / 2, p.z],
        lightEdge: true,
      });
      if (p.lid) {
        addMesh(box(p.w - 4, 0.5, p.d - 4), M.lid, B, p.info ?? bd.info, {
          pos: [p.x, top + p.h + 0.25, p.z],
        });
      }
      if (p.band) {
        addMesh(box(0.55, p.h + 0.02, p.d + 0.02), M.tantBand, B, null, {
          pos: [p.x + p.w / 2 - 0.5, top + p.h / 2, p.z],
          edges: false,
        });
      }
      if (p.pins) {
        const [nx, nz, len] = p.pins;
        const im = new THREE.InstancedMesh(pinGeo, M.gold, nx * nz);
        const mm = new THREE.Matrix4();
        let n = 0;
        for (let i = 0; i < nx; i++) {
          for (let k = 0; k < nz; k++) {
            mm.makeScale(1, len, 1).setPosition(
              p.x + (i - (nx - 1) / 2) * 2.54,
              top + p.h + len / 2,
              p.z + (k - (nz - 1) / 2) * 2.54,
            );
            im.setMatrixAt(n++, mm);
          }
        }
        im.castShadow = true;
        B.add(im);
      }
    }

    const caps = pass.filter((p) => !p.res);
    const ress = pass.filter((p) => p.res);
    for (const [arr, mat] of [
      [caps, M.passive],
      [ress, M.resistor],
    ] as const) {
      const im = new THREE.InstancedMesh(passGeo, mat, Math.max(1, arr.length));
      const mm = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const upVec = new THREE.Vector3(0, 1, 0);
      const unitScale = new THREE.Vector3(1, 1, 1);
      arr.forEach((p, idx) => {
        q.setFromAxisAngle(upVec, p.rot ? Math.PI / 2 : 0);
        mm.compose(new THREE.Vector3(p.x, top + 0.25, p.z), q, unitScale);
        im.setMatrixAt(idx, mm);
      });
      im.count = arr.length;
      im.castShadow = true;
      B.add(im);
    }
  }

  addMesh(
    box(32, 7.4, 3.2),
    M.black,
    B,
    ["Stack-through connector", "PC/104-style, 52-pin"],
    { pos: [0, -18.5, -17.5] },
  );
  addMesh(
    box(32, 7.4, 3.2),
    M.black,
    B,
    ["Stack-through connector", "PC/104-style, 52-pin"],
    { pos: [0, -9.5, -17.5] },
  );

  const sInfo = ["Hex standoff M3", "Stainless · 9 mm stack pitch"] as const;
  const washerGeo = trackGeo(new THREE.CylinderGeometry(4, 4, 0.35, 28));
  const nutGeo = trackGeo(new THREE.CylinderGeometry(3.2, 3.2, 1.6, 6));
  for (const [x, z] of HOLES) {
    addMesh(
      washerGeo,
      M.copper,
      B,
      ["Copper thermal washer", "Grounds the stack to the floor plate"],
      { pos: [x, -48.8, z] },
    );
    for (const [y0, y1] of [
      [-48.62, -23.8],
      [-22.2, -14.8],
      [-13.2, -5.8],
    ] as const) {
      addMesh(
        trackGeo(new THREE.CylinderGeometry(2.9, 2.9, y1 - y0, 6)),
        M.steel,
        B,
        sInfo,
        { pos: [x, (y0 + y1) / 2, z] },
      );
    }
    addMesh(nutGeo, M.steel, B, sInfo, { pos: [x, -3.4, z] });
  }

  const smaInfo = ["SMA RF port", "Vertical PCB-mount · 50 ohm"] as const;
  addMesh(
    trackGeo(new THREE.CylinderGeometry(3.6, 3.6, 1.6, 6)),
    M.gold,
    B,
    smaInfo,
    { pos: [14, -3.4, 13] },
  );
  addMesh(
    trackGeo(new THREE.CylinderGeometry(3.1, 3.1, 4.4, 28)),
    M.gold,
    B,
    smaInfo,
    { pos: [14, -0.4, 13] },
  );
  addMesh(
    trackGeo(new THREE.CylinderGeometry(2.0, 2.0, 0.25, 24)),
    M.white,
    B,
    null,
    { pos: [14, 1.9, 13], edges: false },
  );
  addMesh(
    trackGeo(new THREE.CylinderGeometry(0.45, 0.45, 0.8, 10)),
    M.gold,
    B,
    null,
    { pos: [14, 2.0, 13], edges: false },
  );

  // ---------- nadir optics stack ----------
  const camInfo = ["Imager body", "Anodized Al housing · finned"] as const;
  const lensInfo = [
    "Nadir optics barrel",
    "Anodized Al · sealed through-port",
  ] as const;

  {
    const s = new THREE.Shape();
    s.absarc(0, 0, 17.5, 0, Math.PI * 2, false);
    s.holes.push(holePath(0, 0, 13.6));
    addMesh(extrudeShape(s, -49, -47.6), M.anodBlack, B, [
      "Optics port mount ring",
      "Seals the barrel to the floor plate",
    ]);
  }

  const camStandoffGeo = trackGeo(new THREE.CylinderGeometry(2.3, 2.3, 1.4, 20));
  const camScrewGeo = trackGeo(new THREE.CylinderGeometry(1.7, 1.7, 1.2, 6));
  for (const [x, z] of [
    [-14, -14],
    [14, -14],
    [-14, 14],
    [14, 14],
  ] as const) {
    addMesh(
      camStandoffGeo,
      M.copper,
      B,
      ["Copper thermal standoff", "Imager grounding point"],
      { pos: [x, -48.3, z] },
    );
    addMesh(camScrewGeo, M.steel, B, null, { pos: [x, -44.6, z] });
  }

  {
    const s = roundRect(34, 34, 2.5);
    s.holes.push(holePath(0, 0, 11.3));
    addMesh(extrudeShape(s, -47.6, -45.2, 0.3), M.al, B, [
      "Imager bracket",
      "Al · M2.5 to copper standoffs",
    ]);
  }

  addMesh(extrudeShape(roundRect(28, 28, 3.5), -45.2, -31.6, 0.6), M.anodBody, B, camInfo);
  for (let i = -2; i <= 2; i++) {
    addMesh(box(2.0, 9, 0.8), M.anodBody, B, camInfo, {
      pos: [15.0, -38.4, i * 4.5],
    });
    addMesh(box(0.8, 9, 2.0), M.anodBody, B, camInfo, {
      pos: [i * 4.5, -38.4, 15.0],
    });
  }

  const sensorParts: readonly PcbComponentFootprint[] = [
    { x: 0, z: 0, w: 9, d: 9, ref: "IMG1", pads: "quad" },
    { x: 0, z: 11.5, w: 10, d: 3, ref: "J1", pads: "side" },
    { x: -9, z: -8, w: 4, d: 4, ref: "U2", pads: "quad" },
  ];
  const sTex = createPcbTexture(
    71,
    "IMG-SNS",
    sensorParts,
    [
      [-12.5, -12.5],
      [12.5, -12.5],
      [-12.5, 12.5],
      [12.5, 12.5],
    ],
    30,
    maxAniso,
  );
  const sTop = new THREE.MeshPhysicalMaterial({
    ...POLYGON_OFFSET_DEFAULTS,
    map: sTex,
    roughness: 0.42,
    clearcoat: 0.55,
  });
  M.pcbTopMaterials.push(sTop);

  addMesh(
    box(30, 1.6, 30),
    [M.pcbEdge, M.pcbEdge, sTop, M.pcbBottom, M.pcbEdge, M.pcbEdge],
    B,
    ["Imager sensor board", "Readout + MIPI bridge"],
    { pos: [0, -30.8, 0] },
  );
  addMesh(box(9, 1, 9), M.chip, B, ["Imager sensor board", "Readout + MIPI bridge"], {
    pos: [0, -29.5, 0],
    lightEdge: true,
  });
  addMesh(box(10, 1.8, 3), M.white, B, ["Flex connector", "FPC, 24-way"], {
    pos: [0, -29.1, 11.5],
  });
  addMesh(box(10, 1.6, 3.2), M.white, B, ["Flex connector", "FPC, 24-way"], {
    pos: [0, -24.6, 17],
  });
  ribbon(
    [
      [0, -28.2, 13.0],
      [0, -27.6, 18.5],
      [0, -26.6, 21.2],
      [0, -25.6, 19.6],
      [0, -25.4, 17.6],
    ],
    8,
    M.kapton,
    ["Polyimide flex cable", "Imager <-> EPS/OBC data + power"],
  );

  const prof: readonly (readonly [number, number])[] = [
    [0, -44],
    [10.6, -44],
    [10.6, -50],
    [11.6, -50.5],
    [11.6, -52],
    [10.9, -52.4],
    [10.9, -66.4],
    [11.8, -66.9],
    [11.8, -73.9],
    [11.25, -74.6],
    [9.7, -74.6],
    [9.7, -74.0],
    [0.5, -74.0],
  ];
  addMesh(
    trackGeo(
      new THREE.LatheGeometry(
        prof.map(([r, y]) => new THREE.Vector2(r, y)),
        72,
      ),
    ),
    M.anodBlack,
    B,
    lensInfo,
    { edgeAngle: 20 },
  );
  addMesh(
    trackGeo(new THREE.CylinderGeometry(12.25, 12.25, 6.6, 96)),
    M.knurl,
    B,
    lensInfo,
    { pos: [0, -59.2, 0], edgeAngle: 40 },
  );
  addMesh(
    trackGeo(new THREE.CylinderGeometry(10.95, 10.95, 0.8, 72, 1, true)),
    M.accent,
    B,
    null,
    { pos: [0, -64.2, 0], edges: false },
  );
  addMesh(
    trackGeo(new THREE.CylinderGeometry(9.7, 9.7, 0.4, 72)),
    M.glass,
    B,
    ["Front optical element", "AR-coated, nadir-facing"],
    { pos: [0, -74.15, 0], edges: false },
  );

  // ---------- harness ----------
  const leadInfo = ["Battery leads", "Twisted pair, 22 AWG PTFE"] as const;
  wire(
    [
      [14.6, 47.0, 10.5],
      [17.5, 47.3, 11.5],
      [20.5, 46.6, 13.6],
    ],
    0.42,
    M.wRed,
    leadInfo,
    40,
  );
  wire(
    [
      [14.6, 47.0, -10.5],
      [19.6, 47.4, -9.5],
      [20.4, 47.5, 4],
      [20.6, 46.8, 13.2],
    ],
    0.42,
    M.wBlack,
    leadInfo,
    60,
  );
  const tp = twisted(
    [
      [20.6, 46.4, 13.6],
      [22.8, 44, 15.2],
      [22.95, 30, 15.4],
      [22.95, 0, 15.4],
      [22.9, -12, 15.2],
      [22.4, -17.0, 13.8],
      [18.5, -19.0, 13.3],
      [15.4, -19.0, 15.4],
      [13.9, -19.0, 17.0],
    ],
    [M.wRed, M.wBlack],
    leadInfo,
  );
  const tieGeo = trackGeo(
    new THREE.TorusGeometry(1.25, 0.32, 8, 24).rotateX(Math.PI / 2),
  );
  for (const t of [0.22, 0.58]) {
    const p = tp.getPointAt(t);
    addMesh(tieGeo, M.black, B, ["Cable tie", "PTFE lacing point"], {
      pos: [p.x, p.y, p.z],
      edges: false,
    });
  }

  const hk = ["Housekeeping harness", "Imager telemetry · 3-wire"] as const;
  for (const [mat, o] of [
    [M.wYellow, -0.9],
    [M.wWhite, 0],
    [M.wBlue, 0.9],
  ] as const) {
    wire(
      [
        [18.3, -2.2, -3 + o],
        [21.6, -2.6, -3 + o],
        [22.9, -6, -3.5 + o],
        [22.9, -24.5, -4.5 + o],
        [20.2, -28.4, -5.6 + o],
        [14.6, -29.0, -6 + o],
      ],
      0.36,
      mat,
      hk,
      80,
    );
  }
  addMesh(box(3, 2, 5), M.white, B, hk, { pos: [13.0, -29.0, -6] });
}
