import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  CAD_CALLOUTS,
  C_GYR,
  computeCalloutPlacements,
  type ProjectedCalloutItem,
  type ViewportRect,
} from "@/lib/cutaway/callout-layout";
import {
  buildEnclosureAssembly,
  createAxisTriadScene,
  createGroundAndShadow,
  createStudioEnvironment,
  L_GYR,
  PORT_R,
} from "@/lib/cutaway/geometry-builders";
import {
  buildGyroid,
  type GyroidBuildResult,
  type GyroidParams,
} from "@/lib/cutaway/gyroid-builder";
import { createCadMaterialLibrary, srgbColor } from "@/lib/cutaway/materials";
import type {
  CadLayerId,
  CadLiveStats,
  CadProjection,
  CadViewName,
  DisplayOptionsState,
  HoverPartInfo,
  LayerVisibilityState,
  PcmPhase,
} from "@/lib/cutaway/types";

const H0 = 260;
const ORTHO_DIST = 900;
const HOME_TARGET = new THREE.Vector3(0, 0, 0);

const VIEW_DIRECTIONS: Record<CadViewName, THREE.Vector3> = {
  iso: new THREE.Vector3(1, 1, 1).normalize(),
  front: new THREE.Vector3(0, 0, 1),
  top: new THREE.Vector3(0, 1, 0.0015).normalize(),
  right: new THREE.Vector3(1, 0, 0),
};

const ENCLOSURE_CORNERS: THREE.Vector3[] = [];
for (const x of [-50, 50]) {
  for (const y of [-75, 75]) {
    for (const z of [-50, 50]) {
      ENCLOSURE_CORNERS.push(new THREE.Vector3(x, y, z));
    }
  }
}

export interface CalloutDomRefs {
  viewport: HTMLElement | null;
  leadersSvg: SVGSVGElement | null;
  calloutBox: HTMLElement | null;
  hud: HTMLElement | null;
  toolbar: HTMLElement | null;
  legend: HTMLElement | null;
  calloutEls: Map<number, HTMLElement>;
  haloEls: Map<number, SVGPathElement>;
  lineEls: Map<number, SVGPathElement>;
  ringEls: Map<number, SVGCircleElement>;
  dotEls: Map<number, SVGCircleElement>;
}

export interface SceneCallbacks {
  onStatsChange: (stats: CadLiveStats) => void;
  onProjectionChange: (proj: CadProjection) => void;
  onCompactLegendChange: (compact: boolean) => void;
  onHoverChange: (info: HoverPartInfo | null) => void;
  createGyroidWorker?: () => Worker;
}

interface CameraTween {
  t0: number;
  dur: number;
  fromDir: THREE.Vector3;
  q: THREE.Quaternion;
  fromT: THREE.Vector3;
  toT: THREE.Vector3;
  fromH: number;
  toH: number;
}

export class CutawaySceneController {
  private readonly canvas: HTMLCanvasElement;
  private readonly refs: CalloutDomRefs;
  private readonly callbacks: SceneCallbacks;
  private readonly reduceMotion: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene = new THREE.Scene();
  private envTex: THREE.Texture | null = null;
  private mats: ReturnType<typeof createCadMaterialLibrary> | null = null;
  private ground: ReturnType<typeof createGroundAndShadow> | null = null;
  private triad: ReturnType<typeof createAxisTriadScene> | null = null;
  private controls: OrbitControls | null = null;
  private worker: Worker | null = null;
  private meshTimer: ReturnType<typeof setTimeout> | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private rafId: number | null = null;
  private disposed = false;

  private readonly ortho = new THREE.OrthographicCamera(
    -H0 / 2,
    H0 / 2,
    H0 / 2,
    -H0 / 2,
    1,
    3000,
  );
  private readonly persp = new THREE.PerspectiveCamera(26, 1, 5, 6000);
  private cam: THREE.OrthographicCamera | THREE.PerspectiveCamera;
  private vw = 1;
  private vh = 1;

  private readonly root = new THREE.Group();
  private readonly groups: Record<CadLayerId, THREE.Group> = {
    ins: new THREE.Group(),
    core: new THREE.Group(),
    pcm: new THREE.Group(),
    plate: new THREE.Group(),
    bay: new THREE.Group(),
  };

  private readonly edgeLines: THREE.LineSegments[] = [];
  private readonly pickables: THREE.Object3D[] = [];
  private readonly geometriesToDispose: THREE.BufferGeometry[] = [];
  private readonly calloutVectors = CAD_CALLOUTS.map((c) => ({
    spec: c,
    v: new THREE.Vector3(c.anchor[0], c.anchor[1], c.anchor[2]),
    nv: new THREE.Vector3(c.normal[0], c.normal[1], c.normal[2]),
  }));

  private keyLight = new THREE.DirectionalLight(srgbColor(0xfff2e2), 2.15);
  private headLight = new THREE.DirectionalLight(0xffffff, 0.32);

  private dirty = true;
  private tween: CameraTween | null = null;
  private showCallouts = true;
  private hoverMats: THREE.Material[] | null = null;
  private pointer: { x: number; y: number } | null = null;
  private pointerDown = false;
  private pickQueued = false;
  private compactLegend = false;
  private measuredSizes = new Map<number, { w: number; h: number }>();

  private readonly ray = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly tmpVec = new THREE.Vector3();

  private stats: CadLiveStats = {
    solidFracPct: "--",
    porosityPct: "--",
    trisLabel: "meshing...",
    latticeNote: "sheet gyroid · Al 3003",
    statusTitle: "Model",
    statusMessage: "Building assembly...",
    meshing: true,
    webglUnavailable: false,
  };

  constructor(
    canvas: HTMLCanvasElement,
    refs: CalloutDomRefs,
    callbacks: SceneCallbacks,
  ) {
    this.canvas = canvas;
    this.refs = refs;
    this.callbacks = callbacks;
    this.reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.cam = this.ortho;
  }

  public init() {
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      this.updateStats({
        webglUnavailable: true,
        meshing: false,
        statusTitle: "Offline",
        statusMessage: "WebGL unavailable",
      });
      return;
    }

    this.renderer = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    this.envTex = createStudioEnvironment(renderer);
    this.scene.environment = this.envTex;

    this.scene.add(
      new THREE.HemisphereLight(srgbColor(0xaabdd6), srgbColor(0x141920), 0.32),
    );
    this.keyLight.position.set(230, 330, 175);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    Object.assign(this.keyLight.shadow.camera, {
      left: -150,
      right: 150,
      top: 150,
      bottom: -150,
      near: 100,
      far: 900,
    });
    this.keyLight.shadow.bias = -0.0004;
    this.keyLight.shadow.normalBias = 0.35;
    this.scene.add(this.keyLight);

    const fill = new THREE.DirectionalLight(srgbColor(0xd4e3ff), 0.5);
    fill.position.set(-260, 110, 230);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(srgbColor(0x86b4ff), 1.35);
    rim.position.set(-170, 170, -330);
    this.scene.add(rim);

    this.scene.add(this.headLight);
    this.scene.add(this.headLight.target);

    this.mats = createCadMaterialLibrary(maxAniso);

    this.scene.add(this.root);
    (Object.values(this.groups) as THREE.Group[]).forEach((g) => this.root.add(g));

    buildEnclosureAssembly({
      groups: this.groups,
      materials: this.mats,
      edgeLines: this.edgeLines,
      pickables: this.pickables,
      geometriesToDispose: this.geometriesToDispose,
      maxAniso,
    });

    this.ground = createGroundAndShadow(this.scene);
    this.triad = createAxisTriadScene();

    this.ortho.position
      .copy(VIEW_DIRECTIONS.iso)
      .multiplyScalar(ORTHO_DIST);
    this.ortho.lookAt(HOME_TARGET);

    const controls = new OrbitControls(this.cam, this.canvas);
    Object.assign(controls, {
      enableDamping: true,
      dampingFactor: 0.085,
      rotateSpeed: 0.75,
      panSpeed: 0.9,
      zoomSpeed: 1.0,
      screenSpacePanning: true,
      minZoom: 0.35,
      maxZoom: 14,
      minDistance: 60,
      maxDistance: 3200,
    });
    controls.target.copy(HOME_TARGET);
    controls.addEventListener("start", this.handleControlStart);
    controls.addEventListener("change", this.handleControlChange);
    this.controls = controls;

    this.bindCanvasEvents();
    this.measureCallouts();
    this.resize();
    this.setVisHeight(this.fitHeight(), VIEW_DIRECTIONS.iso, HOME_TARGET);
    controls.update();
    this.renderFrame();

    this.updateStats({
      statusTitle: "Model",
      statusMessage: "Assembly loaded · meshing TPMS gyroid core...",
      meshing: true,
    });

    this.rafId = window.requestAnimationFrame(this.tick);
    this.meshTimer = setTimeout(() => this.meshGyroid(), 30);
  }

  public setLayerVisibility(visibility: LayerVisibilityState) {
    (Object.keys(this.groups) as CadLayerId[]).forEach((layer) => {
      this.groups[layer].visible = visibility[layer];
    });
    this.hideTip();
    this.dirty = true;
  }

  public setPcmPhase(phase: PcmPhase) {
    this.mats?.setPcmPhase(phase);
    this.dirty = true;
  }

  public setDisplayOptions(options: DisplayOptionsState) {
    this.edgeLines.forEach((line) => {
      line.visible = options.edges;
    });
    this.showCallouts = options.callouts;
    this.keyLight.castShadow = options.shadows;
    if (this.ground) {
      this.ground.shadowCatcher.visible = options.shadows;
      this.ground.grid.visible = options.grid;
    }
    this.dirty = true;
  }

  public highlightLayer(layer: CadLayerId, on: boolean) {
    if (!this.mats) return;
    this.setGlow(this.mats.layerMats[layer], on);
  }

  public flyTo(name: CadViewName) {
    if (!this.controls) return;
    const dir = VIEW_DIRECTIONS[name];
    const fromDir = this.cam.position
      .clone()
      .sub(this.controls.target)
      .normalize();
    this.tween = {
      t0: performance.now(),
      dur: this.reduceMotion ? 0 : 720,
      fromDir,
      q: new THREE.Quaternion().setFromUnitVectors(fromDir, dir),
      fromT: this.controls.target.clone(),
      toT: HOME_TARGET.clone(),
      fromH: this.visHeight(),
      toH: this.fitHeight(),
    };
    this.dirty = true;
  }

  public setProjection(next: CadProjection) {
    if (!this.controls) return;
    const h = this.visHeight();
    const dir = this.cam.position
      .clone()
      .sub(this.controls.target)
      .normalize();
    this.cam = next === "persp" ? this.persp : this.ortho;
    this.cam.up.set(0, 1, 0);
    this.setVisHeight(h, dir, this.controls.target);
    this.controls.object = this.cam;
    this.controls.update();
    this.callbacks.onProjectionChange(next);
    this.dirty = true;
  }

  public measureCallouts() {
    this.refs.calloutEls.forEach((el, id) => {
      const wasCompact = el.classList.contains("compact");
      if (wasCompact) el.classList.remove("compact");
      const w = el.offsetWidth || 200;
      const h = el.offsetHeight || 42;
      if (wasCompact) el.classList.add("compact");
      this.measuredSizes.set(id, { w, h });
    });
    this.dirty = true;
  }

  public requestRender() {
    this.dirty = true;
  }

  public resize = () => {
    const vp = this.refs.viewport;
    if (!vp || !this.renderer) return;
    const r = vp.getBoundingClientRect();
    this.vw = Math.max(1, r.width);
    this.vh = Math.max(1, r.height);
    this.renderer.setSize(this.vw, this.vh, false);

    const aspect = this.vw / this.vh;
    Object.assign(this.ortho, {
      left: (-H0 * aspect) / 2,
      right: (H0 * aspect) / 2,
      top: H0 / 2,
      bottom: -H0 / 2,
    });
    this.ortho.updateProjectionMatrix();
    this.persp.aspect = aspect;
    this.persp.updateProjectionMatrix();
    this.measureCallouts();
    this.dirty = true;
  };

  public dispose() {
    this.disposed = true;
    if (this.rafId !== null) window.cancelAnimationFrame(this.rafId);
    if (this.meshTimer !== null) clearTimeout(this.meshTimer);
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.resizeObserver?.disconnect();
    this.unbindCanvasEvents();

    if (this.controls) {
      this.controls.removeEventListener("start", this.handleControlStart);
      this.controls.removeEventListener("change", this.handleControlChange);
      this.controls.dispose();
      this.controls = null;
    }

    this.geometriesToDispose.forEach((g) => g.dispose());
    this.geometriesToDispose.length = 0;
    this.mats?.dispose();
    this.ground?.dispose();
    this.triad?.dispose();
    this.envTex?.dispose();
    this.renderer?.dispose();
    this.renderer = null;
  }

  private updateStats(patch: Partial<CadLiveStats>) {
    this.stats = { ...this.stats, ...patch };
    this.callbacks.onStatsChange(this.stats);
  }

  private handleControlStart = () => {
    this.tween = null;
    this.hideTip();
  };

  private handleControlChange = () => {
    this.dirty = true;
  };

  private handlePointerMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = this.canvas.getBoundingClientRect();
    this.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (!this.pickQueued) {
      this.pickQueued = true;
      window.requestAnimationFrame(() => {
        this.pickQueued = false;
        this.pick();
      });
    }
  };

  private handlePointerDown = () => {
    this.pointerDown = true;
    this.hideTip();
  };

  private handlePointerUp = () => {
    this.pointerDown = false;
  };

  private handlePointerLeave = () => {
    this.pointer = null;
    this.hideTip();
  };

  private handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
  };

  private bindCanvasEvents() {
    const vp = this.refs.viewport;
    if (vp && typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(this.resize);
      this.resizeObserver.observe(vp);
    }
    this.canvas.addEventListener("pointermove", this.handlePointerMove);
    this.canvas.addEventListener("pointerdown", this.handlePointerDown);
    window.addEventListener("pointerup", this.handlePointerUp);
    this.canvas.addEventListener("pointerleave", this.handlePointerLeave);
    this.canvas.addEventListener("contextmenu", this.handleContextMenu);
  }

  private unbindCanvasEvents() {
    this.canvas.removeEventListener("pointermove", this.handlePointerMove);
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
    window.removeEventListener("pointerup", this.handlePointerUp);
    this.canvas.removeEventListener("pointerleave", this.handlePointerLeave);
    this.canvas.removeEventListener("contextmenu", this.handleContextMenu);
  }

  private visHeight(): number {
    if (this.cam instanceof THREE.OrthographicCamera) {
      return (this.cam.top - this.cam.bottom) / this.cam.zoom;
    }
    const dist = this.controls
      ? this.cam.position.distanceTo(this.controls.target)
      : ORTHO_DIST;
    return 2 * dist * Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2));
  }

  private setVisHeight(h: number, dir: THREE.Vector3, target: THREE.Vector3) {
    if (this.cam instanceof THREE.OrthographicCamera) {
      this.cam.zoom = H0 / h;
      this.cam.position.copy(target).addScaledVector(dir, ORTHO_DIST);
    } else {
      const d =
        h / (2 * Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2)));
      this.cam.position.copy(target).addScaledVector(dir, d);
    }
    this.cam.lookAt(target);
    this.cam.updateProjectionMatrix();
  }

  private fitHeight(): number {
    const wide = this.vw >= 980;
    const sH = (this.vh - (this.vw < 860 ? 210 : 120)) / 212;
    const sW = wide ? (this.vw - 2 * 290) / 152 : (this.vw - 36) / 165;
    const s = Math.max(0.8, Math.min(sH, sW));
    return this.vh / s;
  }

  private stepTween(now: number) {
    if (!this.tween || !this.controls) return;
    const k = this.tween.dur
      ? Math.min(1, (now - this.tween.t0) / this.tween.dur)
      : 1;
    const e =
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const d = this.tween.fromDir
      .clone()
      .applyQuaternion(new THREE.Quaternion().slerp(this.tween.q, e));
    const tg = this.tween.fromT.clone().lerp(this.tween.toT, e);
    this.controls.target.copy(tg);
    this.setVisHeight(
      this.tween.fromH + (this.tween.toH - this.tween.fromH) * e,
      d,
      tg,
    );
    if (k >= 1) {
      this.tween = null;
      this.controls.update();
    }
  }

  private meshGyroid() {
    if (this.disposed) return;
    const lowPower =
      Math.min(window.screen.width, window.screen.height) < 700 ||
      (navigator.hardwareConcurrency || 8) <= 4;

    const params: GyroidParams = {
      h: lowPower ? 1.0 : 0.78,
      L: 12,
      t: lowPower ? 0.42 : 0.37,
      Xo: L_GYR.O + 0.02,
      Yo: L_GYR.OY + 0.02,
      Xi: L_GYR.I - 0.02,
      Yi: L_GYR.IY - 0.02,
      c: C_GYR + 0.02,
      Rp: PORT_R - 0.02,
      portY: -40,
      flip: false,
    };

    const runDirectFallback = () => {
      if (this.disposed) return;
      try {
        this.onGyroidResult(buildGyroid(params));
      } catch (err) {
        const message = err instanceof Error ? err.message : "unknown error";
        this.updateStats({
          meshing: false,
          statusTitle: "Error",
          statusMessage: `Lattice meshing failed: ${message}`,
        });
      }
    };

    this.updateStats({
      statusMessage: "Meshing TPMS gyroid core...",
      meshing: true,
    });

    if (typeof Worker !== "undefined" && this.callbacks.createGyroidWorker) {
      try {
        const worker = this.callbacks.createGyroidWorker();
        this.worker = worker;
        worker.onmessage = (event: MessageEvent<GyroidBuildResult>) => {
          worker.terminate();
          this.worker = null;
          if (!this.disposed) {
            this.onGyroidResult(event.data);
          }
        };
        worker.onerror = () => {
          worker.terminate();
          this.worker = null;
          setTimeout(runDirectFallback, 30);
        };
        worker.postMessage(params);
        return;
      } catch {
        setTimeout(runDirectFallback, 30);
        return;
      }
    }

    setTimeout(runDirectFallback, 30);
  }

  private onGyroidResult(result: GyroidBuildResult) {
    if (!this.mats || this.disposed) return;

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(result.position, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(result.normal, 3));
    g.setAttribute("color", new THREE.BufferAttribute(result.color, 3, true));
    g.setIndex(new THREE.BufferAttribute(result.index, 1));
    g.computeBoundingSphere();
    this.geometriesToDispose.push(g);

    const mesh = new THREE.Mesh(g, this.mats.gyroid);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.groups.core.add(mesh);

    const st = result.stats;
    const solid = st.solidFrac * 100;
    const porosity = 100 - solid;

    this.updateStats({
      solidFracPct: `${solid.toFixed(1)} %`,
      porosityPct: `${porosity.toFixed(1)} %`,
      trisLabel: `${(st.tris / 1000).toFixed(0)}k tris`,
      latticeNote: `sheet gyroid · ${porosity.toFixed(0)} % porous`,
      statusTitle: "Ready",
      statusMessage: `Gyroid core meshed: ${st.tris.toLocaleString()} triangles · ${st.grid.join("x")} grid · ${st.ms} ms`,
      meshing: false,
    });
    this.dirty = true;
  }

  private setGlow(
    materials: readonly THREE.Material[],
    on: boolean,
    intensity = 0.35,
  ) {
    if (!this.mats) return;
    const highlightColor = srgbColor(0x3a7fb5);

    for (const m of materials) {
      if (m === this.mats.led) continue;
      const stdMat = m as THREE.MeshStandardMaterial;
      if (!stdMat.emissive) continue;
      if (on) {
        if (!stdMat.userData.e0) {
          stdMat.userData.e0 = stdMat.emissive.clone();
        }
        stdMat.emissive.copy(highlightColor).multiplyScalar(intensity);
      } else if (stdMat.userData.e0 instanceof THREE.Color) {
        stdMat.emissive.copy(stdMat.userData.e0);
      }
    }
    this.dirty = true;
  }

  private visibleChain(obj: THREE.Object3D): boolean {
    let p: THREE.Object3D | null = obj;
    while (p) {
      if (!p.visible) return false;
      p = p.parent;
    }
    return true;
  }

  private hideTip() {
    this.callbacks.onHoverChange(null);
    if (this.hoverMats) {
      this.setGlow(this.hoverMats, false);
      this.hoverMats = null;
    }
  }

  private pick() {
    if (!this.pointer || this.pointerDown || this.tween || !this.mats) return;
    this.ndc.set(
      (this.pointer.x / this.vw) * 2 - 1,
      -(this.pointer.y / this.vh) * 2 + 1,
    );
    this.ray.setFromCamera(this.ndc, this.cam);

    const hit = this.ray.intersectObjects(
      this.pickables.filter((o) => this.visibleChain(o)),
      false,
    )[0];
    if (!hit) {
      this.hideTip();
      return;
    }

    const info = hit.object.userData.info as
      | readonly [string, string]
      | undefined;
    if (!info) {
      this.hideTip();
      return;
    }

    if (!(hit.object instanceof THREE.Mesh)) {
      this.hideTip();
      return;
    }

    const hitMats = Array.isArray(hit.object.material)
      ? []
      : [hit.object.material].filter((m) => m !== this.mats?.pcm);
    if (this.hoverMats && this.hoverMats[0] !== hitMats[0]) {
      this.setGlow(this.hoverMats, false);
    }
    this.hoverMats = hitMats;
    this.setGlow(hitMats, true, 0.22);

    this.callbacks.onHoverChange({
      title: info[0],
      subtitle: info[1],
      x: Math.min(this.vw - 270, this.pointer.x + 16),
      y: Math.min(this.vh - 64, this.pointer.y + 18),
    });
  }

  private toScreen(v: THREE.Vector3): { x: number; y: number } {
    this.tmpVec.copy(v).project(this.cam);
    return {
      x: (this.tmpVec.x * 0.5 + 0.5) * this.vw,
      y: (-this.tmpVec.y * 0.5 + 0.5) * this.vh,
    };
  }

  private rectOf(el: HTMLElement | null): ViewportRect {
    const vp = this.refs.viewport;
    if (!el || !vp) return { l: 0, t: 0, r: 0, b: 0, vis: false };
    const a = el.getBoundingClientRect();
    const b = vp.getBoundingClientRect();
    return {
      l: a.left - b.left,
      t: a.top - b.top,
      r: a.right - b.left,
      b: a.bottom - b.top,
      vis: a.width > 0 && a.height > 0,
    };
  }

  private layoutCallouts() {
    const { leadersSvg, calloutBox } = this.refs;
    if (!leadersSvg || !calloutBox) return;

    leadersSvg.style.display = this.showCallouts ? "" : "none";
    calloutBox.style.display = this.showCallouts ? "" : "none";
    if (!this.showCallouts) {
      if (this.compactLegend) {
        this.compactLegend = false;
        this.callbacks.onCompactLegendChange(false);
      }
      return;
    }

    let minScreenX = Infinity;
    let maxScreenX = -Infinity;
    for (const v of ENCLOSURE_CORNERS) {
      const s = this.toScreen(v);
      minScreenX = Math.min(minScreenX, s.x);
      maxScreenX = Math.max(maxScreenX, s.x);
    }

    const viewDir =
      this.cam instanceof THREE.OrthographicCamera && this.controls
        ? this.cam.position.clone().sub(this.controls.target).normalize()
        : null;

    const projectedItems: ProjectedCalloutItem[] = [];

    for (const item of this.calloutVectors) {
      const { spec, v, nv } = item;
      const visible =
        this.groups[spec.layer].visible ||
        Boolean(spec.altLayer && this.groups[spec.altLayer].visible);
      const el = this.refs.calloutEls.get(spec.id);
      const lineEl = this.refs.lineEls.get(spec.id);
      const haloEl = this.refs.haloEls.get(spec.id);
      const dotEl = this.refs.dotEls.get(spec.id);
      const ringEl = this.refs.ringEls.get(spec.id);

      if (el) el.style.display = visible ? "" : "none";
      const leaderVisible = visible ? "" : "none";
      if (lineEl) lineEl.style.display = leaderVisible;
      if (haloEl) haloEl.style.display = leaderVisible;
      if (dotEl) dotEl.style.display = leaderVisible;
      if (ringEl) ringEl.style.display = leaderVisible;

      if (!visible) continue;

      const pt = this.toScreen(v);
      const to = viewDir ?? this.cam.position.clone().sub(v).normalize();
      const facing = nv.dot(to) > 0.04;
      const dims = this.measuredSizes.get(spec.id) ?? { w: 200, h: 42 };

      if (el) {
        el.classList.toggle("dim", !facing);
      }
      const opacityStr = facing ? "1" : "0.35";
      if (lineEl) lineEl.style.opacity = opacityStr;
      if (haloEl) haloEl.style.opacity = opacityStr;
      if (dotEl) dotEl.style.opacity = opacityStr;
      if (ringEl) ringEl.style.opacity = opacityStr;

      projectedItems.push({
        id: spec.id,
        side: spec.side,
        ax: pt.x,
        ay: pt.y,
        w: dims.w,
        h: dims.h,
        facing,
        visible,
      });
    }

    const result = computeCalloutPlacements({
      vw: this.vw,
      vh: this.vh,
      minScreenX,
      maxScreenX,
      hudRect: this.rectOf(this.refs.hud),
      toolbarRect: this.rectOf(this.refs.toolbar),
      legendRect: this.rectOf(this.refs.legend),
      items: projectedItems,
    });

    if (result.compact !== this.compactLegend) {
      this.compactLegend = result.compact;
      this.callbacks.onCompactLegendChange(result.compact);
    }

    this.refs.calloutEls.forEach((el) => {
      el.classList.toggle("compact", result.compact);
    });

    for (const placed of result.items) {
      const el = this.refs.calloutEls.get(placed.id);
      const haloEl = this.refs.haloEls.get(placed.id);
      const lineEl = this.refs.lineEls.get(placed.id);
      const dotEl = this.refs.dotEls.get(placed.id);
      const ringEl = this.refs.ringEls.get(placed.id);

      if (el) {
        el.style.transform = `translate(${placed.x.toFixed(1)}px,${placed.y.toFixed(1)}px)`;
      }
      if (haloEl) haloEl.setAttribute("d", placed.pathD);
      if (lineEl) lineEl.setAttribute("d", placed.pathD);
      if (dotEl) {
        dotEl.setAttribute("cx", placed.ax.toFixed(1));
        dotEl.setAttribute("cy", placed.ay.toFixed(1));
      }
      if (ringEl) {
        ringEl.setAttribute("cx", placed.ax.toFixed(1));
        ringEl.setAttribute("cy", placed.ay.toFixed(1));
      }
    }
  }

  private renderFrame() {
    if (!this.renderer || !this.controls || !this.triad) return;
    this.headLight.position.copy(this.cam.position);
    this.headLight.target.position.copy(this.controls.target);

    this.renderer.setViewport(0, 0, this.vw, this.vh);
    this.renderer.setScissorTest(false);
    this.renderer.render(this.scene, this.cam);

    const sz = this.vw < 640 ? 78 : 96;
    this.triad.gCam.position
      .copy(this.cam.position)
      .sub(this.controls.target)
      .normalize()
      .multiplyScalar(6);
    this.triad.gCam.up.copy(this.cam.up);
    this.triad.gCam.lookAt(0, 0, 0);

    this.renderer.autoClear = false;
    this.renderer.clearDepth();
    this.renderer.setScissorTest(true);
    this.renderer.setScissor(10, 10, sz, sz);
    this.renderer.setViewport(10, 10, sz, sz);
    this.renderer.render(this.triad.gScene, this.triad.gCam);
    this.renderer.setScissorTest(false);
    this.renderer.setViewport(0, 0, this.vw, this.vh);
    this.renderer.autoClear = true;

    this.layoutCallouts();
  }

  private tick = (now: number) => {
    if (this.disposed) return;
    this.rafId = window.requestAnimationFrame(this.tick);
    if (this.tween) {
      this.stepTween(now);
      this.dirty = true;
    } else if (this.controls?.update()) {
      this.dirty = true;
    }
    if (this.dirty) {
      this.dirty = false;
      this.renderFrame();
    }
  };
}
