import * as THREE from "three";
import { createCadTextureSet, type CadTextureSet } from "@/lib/cutaway/textures";
import type { CadLayerId, PcmPhase } from "@/lib/cutaway/types";

export const srgbColor = (hex: number): THREE.Color =>
  new THREE.Color().setHex(hex, THREE.SRGBColorSpace);

export const PCM_PHASE_PRESETS: Record<
  PcmPhase,
  { readonly color: number; readonly opacity: number }
> = {
  solid: { color: 0xead8a9, opacity: 0.27 },
  liquid: { color: 0xf0c27a, opacity: 0.13 },
};

export const POLYGON_OFFSET_DEFAULTS = {
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1,
} as const;

export interface CadMaterialLibrary {
  textures: CadTextureSet;
  skin: THREE.MeshStandardMaterial;
  foam: THREE.MeshStandardMaterial;
  aero: THREE.MeshStandardMaterial;
  gyroid: THREE.MeshStandardMaterial;
  plate: THREE.MeshStandardMaterial;
  al: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  nickel: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  cellWrap: THREE.MeshPhysicalMaterial;
  cellPlain: THREE.MeshPhysicalMaterial;
  insul: THREE.MeshStandardMaterial;
  ultem: THREE.MeshStandardMaterial;
  pcbEdge: THREE.MeshStandardMaterial;
  pcbBottom: THREE.MeshStandardMaterial;
  chip: THREE.MeshStandardMaterial;
  lid: THREE.MeshStandardMaterial;
  inductor: THREE.MeshStandardMaterial;
  tant: THREE.MeshStandardMaterial;
  tantBand: THREE.MeshStandardMaterial;
  beige: THREE.MeshStandardMaterial;
  white: THREE.MeshStandardMaterial;
  black: THREE.MeshStandardMaterial;
  passive: THREE.MeshStandardMaterial;
  resistor: THREE.MeshStandardMaterial;
  led: THREE.MeshStandardMaterial;
  shield: THREE.MeshStandardMaterial;
  shieldSide: THREE.MeshStandardMaterial;
  anodBody: THREE.MeshStandardMaterial;
  anodBlack: THREE.MeshStandardMaterial;
  knurl: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  kapton: THREE.MeshStandardMaterial;
  wRed: THREE.MeshStandardMaterial;
  wBlack: THREE.MeshStandardMaterial;
  wYellow: THREE.MeshStandardMaterial;
  wWhite: THREE.MeshStandardMaterial;
  wBlue: THREE.MeshStandardMaterial;
  pcm: THREE.MeshStandardMaterial;
  pcmDepth: THREE.MeshBasicMaterial;
  edge: THREE.LineBasicMaterial;
  edgeLight: THREE.LineBasicMaterial;
  layerMats: Record<CadLayerId, THREE.MeshStandardMaterial[]>;
  pcbTopMaterials: THREE.MeshPhysicalMaterial[];
  setPcmPhase: (phase: PcmPhase) => void;
  dispose: () => void;
}

const std = (params: THREE.MeshStandardMaterialParameters) =>
  new THREE.MeshStandardMaterial({ ...POLYGON_OFFSET_DEFAULTS, ...params });

const phys = (params: THREE.MeshPhysicalMaterialParameters) =>
  new THREE.MeshPhysicalMaterial({ ...POLYGON_OFFSET_DEFAULTS, ...params });

export function createCadMaterialLibrary(maxAniso: number): CadMaterialLibrary {
  const textures = createCadTextureSet(maxAniso);

  const skin = std({
    color: srgbColor(0xe6e5df),
    roughness: 0.8,
    map: textures.twillMap,
    bumpMap: textures.twillBump,
    bumpScale: 0.9,
  });
  const foam = std({
    color: srgbColor(0xe1e5e8),
    roughness: 0.95,
    map: textures.foamMap,
    bumpMap: textures.foamBump,
    bumpScale: 1.6,
  });
  const aero = std({
    color: srgbColor(0xb5c9df),
    roughness: 0.88,
    map: textures.aeroMap,
  });
  const gyroid = std({
    color: srgbColor(0xb3bdc9),
    metalness: 0.85,
    roughness: 0.25,
    vertexColors: true,
    envMapIntensity: 1.35,
  });
  const plate = std({
    color: srgbColor(0xc9cfd6),
    metalness: 1.0,
    roughness: 0.55,
    roughnessMap: textures.brushRough,
    bumpMap: textures.brushBump,
    bumpScale: 0.35,
    envMapIntensity: 1.1,
  });
  const al = std({ color: srgbColor(0xb9c1ca), metalness: 1.0, roughness: 0.34 });
  const copper = std({ color: srgbColor(0xd0784a), metalness: 1.0, roughness: 0.3 });
  const steel = std({ color: srgbColor(0xa9afb6), metalness: 1.0, roughness: 0.3 });
  const nickel = std({ color: srgbColor(0xd2d5d8), metalness: 1.0, roughness: 0.24 });
  const gold = std({ color: srgbColor(0xdcae4c), metalness: 1.0, roughness: 0.22 });
  const cellWrap = phys({
    color: 0xffffff,
    map: textures.cell,
    roughness: 0.32,
    clearcoat: 0.8,
    clearcoatRoughness: 0.18,
  });
  const cellPlain = phys({
    color: srgbColor(0x1a4878),
    roughness: 0.32,
    clearcoat: 0.8,
    clearcoatRoughness: 0.18,
    side: THREE.DoubleSide,
  });
  const insul = std({
    color: srgbColor(0xefe9dc),
    roughness: 0.65,
    side: THREE.DoubleSide,
  });
  const ultem = std({ color: srgbColor(0xb87418), roughness: 0.4 });
  const pcbEdge = std({ color: srgbColor(0x2b4b33), roughness: 0.7 });
  const pcbBottom = std({ color: srgbColor(0x1b4a31), roughness: 0.5 });
  const chip = std({ color: srgbColor(0x18191c), roughness: 0.42, metalness: 0.1 });
  const lid = std({ color: srgbColor(0xbfc4ca), metalness: 1.0, roughness: 0.28 });
  const inductor = std({ color: srgbColor(0x2e3135), roughness: 0.62 });
  const tant = std({ color: srgbColor(0xd9a218), roughness: 0.45 });
  const tantBand = std({ color: srgbColor(0x6b3b12), roughness: 0.5 });
  const beige = std({ color: srgbColor(0xdfd6c0), roughness: 0.55 });
  const white = std({ color: srgbColor(0xf0eee8), roughness: 0.5 });
  const black = std({ color: srgbColor(0x141518), roughness: 0.48 });
  const passive = std({ color: srgbColor(0xb39a6e), roughness: 0.5 });
  const resistor = std({ color: srgbColor(0x1d1e21), roughness: 0.5 });
  const led = std({
    color: srgbColor(0x3c9a4f),
    emissive: srgbColor(0x44ff7a),
    emissiveIntensity: 1.6,
    roughness: 0.3,
  });
  const shield = std({
    color: 0xffffff,
    map: textures.shield,
    metalness: 0.85,
    roughness: 0.3,
  });
  const shieldSide = std({
    color: srgbColor(0xc7cbd0),
    metalness: 0.9,
    roughness: 0.3,
  });
  const anodBody = std({
    color: srgbColor(0x2a3038),
    metalness: 0.65,
    roughness: 0.38,
  });
  const anodBlack = std({
    color: srgbColor(0x17191e),
    metalness: 0.55,
    roughness: 0.34,
  });
  const knurl = std({
    color: srgbColor(0x1b1e23),
    metalness: 0.55,
    roughness: 0.4,
    bumpMap: textures.knurl,
    bumpScale: 2.5,
  });
  const accent = std({
    color: srgbColor(0xd9642a),
    roughness: 0.42,
    metalness: 0.25,
  });
  const glass = phys({
    color: srgbColor(0x0e2c4a),
    metalness: 0.25,
    roughness: 0.03,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.8,
  });
  const kapton = std({
    color: srgbColor(0xc8801f),
    roughness: 0.3,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const wRed = std({ color: srgbColor(0xb3261e), roughness: 0.42 });
  const wBlack = std({ color: srgbColor(0x1c1d20), roughness: 0.42 });
  const wYellow = std({ color: srgbColor(0xd8b11d), roughness: 0.42 });
  const wWhite = std({ color: srgbColor(0xe8e8e2), roughness: 0.42 });
  const wBlue = std({ color: srgbColor(0x2c62b6), roughness: 0.42 });

  const pcm = new THREE.MeshStandardMaterial({
    color: srgbColor(PCM_PHASE_PRESETS.solid.color),
    roughness: 0.38,
    metalness: 0,
    transparent: true,
    opacity: PCM_PHASE_PRESETS.solid.opacity,
    depthWrite: false,
    depthFunc: THREE.EqualDepth,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 4,
  });

  const pcmDepth = new THREE.MeshBasicMaterial({
    colorWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 4,
  });

  const edge = new THREE.LineBasicMaterial({
    color: 0x06080b,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
  });
  const edgeLight = new THREE.LineBasicMaterial({
    color: 0x05070a,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });

  const pcbTopMaterials: THREE.MeshPhysicalMaterial[] = [];

  const allMaterials: THREE.Material[] = [
    skin,
    foam,
    aero,
    gyroid,
    plate,
    al,
    copper,
    steel,
    nickel,
    gold,
    cellWrap,
    cellPlain,
    insul,
    ultem,
    pcbEdge,
    pcbBottom,
    chip,
    lid,
    inductor,
    tant,
    tantBand,
    beige,
    white,
    black,
    passive,
    resistor,
    led,
    shield,
    shieldSide,
    anodBody,
    anodBlack,
    knurl,
    accent,
    glass,
    kapton,
    wRed,
    wBlack,
    wYellow,
    wWhite,
    wBlue,
    pcm,
    pcmDepth,
    edge,
    edgeLight,
  ];

  return {
    textures,
    skin,
    foam,
    aero,
    gyroid,
    plate,
    al,
    copper,
    steel,
    nickel,
    gold,
    cellWrap,
    cellPlain,
    insul,
    ultem,
    pcbEdge,
    pcbBottom,
    chip,
    lid,
    inductor,
    tant,
    tantBand,
    beige,
    white,
    black,
    passive,
    resistor,
    led,
    shield,
    shieldSide,
    anodBody,
    anodBlack,
    knurl,
    accent,
    glass,
    kapton,
    wRed,
    wBlack,
    wYellow,
    wWhite,
    wBlue,
    pcm,
    pcmDepth,
    edge,
    edgeLight,
    layerMats: {
      ins: [skin, foam, aero],
      core: [gyroid],
      pcm: [],
      plate: [plate],
      bay: [cellWrap, ultem, anodBody, anodBlack, knurl],
    },
    pcbTopMaterials,
    setPcmPhase: (phase: PcmPhase) => {
      const preset = PCM_PHASE_PRESETS[phase];
      pcm.color.copy(srgbColor(preset.color));
      pcm.opacity = preset.opacity;
    },
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
      pcbTopMaterials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      textures.dispose();
    },
  };
}
