export type CadLayerId = "ins" | "core" | "pcm" | "plate" | "bay";

export type PcmPhase = "solid" | "liquid";

export type CadViewName = "iso" | "front" | "top" | "right";

export type CadProjection = "ortho" | "persp";

export interface DisplayOptionsState {
  edges: boolean;
  callouts: boolean;
  shadows: boolean;
  grid: boolean;
}

export interface HoverPartInfo {
  title: string;
  subtitle: string;
  x: number;
  y: number;
}

export interface CalloutSpec {
  id: number;
  title: string;
  subtitle: string;
  anchor: readonly [number, number, number];
  normal: readonly [number, number, number];
  side: "l" | "r";
  layer: CadLayerId;
  altLayer?: CadLayerId;
}

export interface CadLiveStats {
  solidFracPct: string;
  porosityPct: string;
  trisLabel: string;
  latticeNote: string;
  statusTitle: string;
  statusMessage: string;
  meshing: boolean;
  webglUnavailable: boolean;
}

export interface LayerVisibilityState {
  ins: boolean;
  core: boolean;
  pcm: boolean;
  plate: boolean;
  bay: boolean;
}
