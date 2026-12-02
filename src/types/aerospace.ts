export type VerificationLevel =
  | "PROVISIONAL_SPEC"
  | "CAD_ARCHITECTURE"
  | "MATLAB_HEAT_SPREAD_MODEL"
  | "DESIGN_TARGET"
  | "CONCEPTUAL_UNVALIDATED"
  | "PARAMETRIC_ENGINEERING_MODEL"
  | "ILLUSTRATIVE_TARGET_PROFILE";

export interface VerifiedMetric {
  readonly id: string;
  readonly code: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
  readonly verification: VerificationLevel;
}

export type SystemPillarId =
  | "STRATOS-1.5U"
  | "TPMS-GYROID"
  | "STRATOS-DUAL"
  | "STRATOS-BREATHE";

export interface SystemPillar {
  readonly id: SystemPillarId;
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly specs: readonly string[];
  readonly verification: VerificationLevel;
  readonly secondaryVerification?: VerificationLevel;
}

export type ThermalLayerId = "A" | "B" | "C" | "D";

export type CutawayModeId = "ascent" | "cold-soak" | "breathe";

export interface ThermalLayer {
  readonly id: ThermalLayerId;
  readonly code: string;
  readonly name: string;
  readonly provisionalSpec: string;
  readonly cadSpec: string;
  readonly role: string;
  readonly telemetryHighlight: string;
  readonly verification: VerificationLevel;
}

export interface CutawayMode {
  readonly id: CutawayModeId;
  readonly label: string;
  readonly thermalWindow: string;
  readonly description: string;
  readonly activePowerDraw: string;
  readonly verification: VerificationLevel;
  readonly heatDirection: "inward-charge" | "inward-release" | "radial-vent";
}

export interface DualSpecRow {
  readonly subsystem: string;
  readonly provisionalHoneycomb: string;
  readonly additiveTpmsCad: string;
  readonly engineeringRole: string;
  readonly verification: VerificationLevel;
}

export interface DefenseUseCase {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly operationalContext: string;
  readonly passiveAdvantage: string;
  readonly keyConstraint: string;
  readonly verification: VerificationLevel;
}

export type MissionProfileId = "cubesat-1.5u" | "tactical-uav" | "solar-haps";

export interface MissionProfilePreset {
  readonly id: MissionProfileId;
  readonly label: string;
  readonly altitudeBand: string;
  readonly defaultDurationHours: number;
  readonly defaultHeaterWatts: number;
  readonly operationalNote: string;
}

export interface PlatformComparisonRow {
  readonly platform: string;
  readonly altitude: string;
  readonly duration: string;
  readonly payloadClass: string;
  readonly costBenchmark: string;
  readonly recovery: string;
  readonly highlight?: boolean;
}

export interface BalloonRoadmapStage {
  readonly stageCode: string;
  readonly title: string;
  readonly altitude: string;
  readonly summary: string;
  readonly benchmarkNote: string;
  readonly verification: VerificationLevel;
}

export interface MatlabSimulationPoint {
  readonly timeSec: number;
  readonly meltFractionPct: number;
  readonly peakTempC: number;
  readonly midPlaneTempC: number;
}

export interface FlightProfilePoint {
  readonly timeMin: number;
  readonly stratosCoreC: number;
  readonly uninsulatedBoomC: number;
  readonly ambientC: number;
}

export interface CompetitiveRow {
  readonly architecture: string;
  readonly activePower: string;
  readonly bulkConductivity: string;
  readonly enthalpyBuffer: string;
  readonly vacuumResilience: string;
  readonly singlePointRisk: string;
  readonly isStratos?: boolean;
}

export interface IpMilestone {
  readonly horizon: string;
  readonly title: string;
  readonly details: readonly string[];
  readonly statusLabel: string;
  readonly verification: VerificationLevel;
}

export interface GrantPathway {
  readonly step: string;
  readonly program: string;
  readonly agency: string;
  readonly ceiling: string;
  readonly focus: string;
}

export type AssetSlotId =
  | "fig1_isometric"
  | "fig2_front"
  | "fig3_top"
  | "fig4_side"
  | "fig5_matlab";

export interface EngineeringAssetSpec {
  readonly id: AssetSlotId;
  readonly title: string;
  readonly publicPath: string;
  readonly aspectLabel: string;
  readonly caption: string;
  readonly verification: VerificationLevel;
}

export type InquiryTrackId =
  | "defense-haps"
  | "cubesat-newspace"
  | "balloon-rideshare"
  | "incubator-investor";
